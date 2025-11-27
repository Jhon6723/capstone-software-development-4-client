// src/lib/websocket.js
import { io } from 'socket.io-client';
import { writable, get } from 'svelte/store';
import { conversations, unreadMessages } from './stores.js';
import { browser } from '$app/environment';

// Stores para el estado de WebSocket
export const socket = writable(null);
export const isConnected = writable(false);
export const connectionError = writable(null);

// Configuración de WebSocket
class WebSocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000;
  }

  connect(token) {
    try {
      if (!browser) return;

      // Desconectar si ya existe una conexión
      if (this.socket) {
        this.disconnect();
      }

      console.log('🔌 Conectando WebSocket...');
      
      // Configurar conexión con autenticación
      this.socket = io(import.meta.env.VITE_WS_URL || 'http://localhost:3000', {
        auth: {
          token: token
        },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: this.maxReconnectAttempts,
        reconnectionDelay: this.reconnectInterval
      });

      // Manejar eventos de conexión
      this.socket.on('connect', () => {
        console.log('✅ WebSocket conectado');
        this.isConnected = true;
        this.reconnectAttempts = 0;
        isConnected.set(true);
        connectionError.set(null);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('❌ WebSocket desconectado:', reason);
        this.isConnected = false;
        isConnected.set(false);
      });

      this.socket.on('connect_error', (error) => {
        console.error('❌ Error de conexión WebSocket:', error);
        this.reconnectAttempts++;
        connectionError.set(error.message);
        isConnected.set(false);
      });

      // Escuchar mensajes entrantes
      this.socket.on('receive_message', this.handleIncomingMessage.bind(this));
      
      // Escuchar notificaciones de conversaciones
      this.socket.on('conversation_updated', this.handleConversationUpdate.bind(this));

      // Actualizar el store
      socket.set(this.socket);

    } catch (error) {
      console.error('❌ Error al conectar WebSocket:', error);
      connectionError.set(error.message);
    }
  }

  disconnect() {
    if (!browser) return;
    if (this.socket) {
      console.log('🔌 Desconectando WebSocket...');
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
      socket.set(null);
      isConnected.set(false);
      connectionError.set(null);
    }
  }

  // Manejar mensaje entrante
  handleIncomingMessage(message) {
    console.log('📩 Mensaje recibido:', message);
    
    // Actualizar store de conversaciones
    conversations.update(convos => {
      const existingConvIndex = convos.findIndex(c => c._id === message.conversationId);
      
      if (existingConvIndex >= 0) {
        // Actualizar conversación existente
        const updatedConvos = [...convos];
        updatedConvos[existingConvIndex] = {
          ...updatedConvos[existingConvIndex],
          lastMessage: { 
            content: message.content, 
            createdAt: message.timestamp 
          },
          updatedAt: message.timestamp,
          unreadCount: (updatedConvos[existingConvIndex].unreadCount || 0) + 1
        };
        return updatedConvos;
      }
      return convos;
    });

    // Actualizar contador de mensajes no leídos
    unreadMessages.update(count => count + 1);

    // Disparar evento global para notificar a otros componentes
    window.dispatchEvent(new CustomEvent('newMessage', { 
      detail: message 
    }));
  }

  // Manejar actualización de conversación
  handleConversationUpdate(conversation) {
    console.log('🔄 Conversación actualizada:', conversation);
    
    conversations.update(convos => {
      const existingConvIndex = convos.findIndex(c => c._id === conversation._id);
      
      if (existingConvIndex >= 0) {
        const updatedConvos = [...convos];
        updatedConvos[existingConvIndex] = conversation;
        return updatedConvos;
      } else {
        return [...convos, conversation];
      }
    });
  }

  // Enviar mensaje
  sendMessage(messageData) {
    if (this.socket && this.isConnected) {
      console.log('📤 Enviando mensaje:', messageData);
      this.socket.emit('send_message', messageData);
      return true;
    } else {
      console.error('WebSocket no conectado');
      throw new Error('WebSocket no conectado. No se puede enviar el mensaje.');
    }
  }

  // Unirse a una sala de conversación
  joinConversation(conversationId) {
    if (this.socket && this.isConnected) {
      console.log(`🔗 Uniéndose a conversación: ${conversationId}`);
      this.socket.emit('join_conversation', conversationId);
    }
  }

  // Salir de una sala de conversación
  leaveConversation(conversationId) {
    if (this.socket && this.isConnected) {
      console.log(`🔗 Saliendo de conversación: ${conversationId}`);
      this.socket.emit('leave_conversation', conversationId);
    }
  }

  // Marcar mensajes como leídos
  markAsRead(conversationId) {
    if (this.socket && this.isConnected) {
      this.socket.emit('mark_as_read', conversationId);
      
      // Obtener el valor actual de conversaciones para calcular los no leídos
      const currentConversations = get(conversations);
      const conversation = currentConversations.find(conv => conv._id === conversationId);
      const unreadCount = conversation?.unreadCount || 0;
      
      // Actualizar store local - eliminar no leídos de esta conversación
      conversations.update(convos => 
        convos.map(conv => 
          conv._id === conversationId 
            ? { ...conv, unreadCount: 0 }
            : conv
        )
      );
      
      // Actualizar contador global de mensajes no leídos
      unreadMessages.update(count => Math.max(0, count - unreadCount));
    }
  }

  // Remover listeners
  removeListener(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  // Verificar estado de conexión
  getConnectionStatus() {
    return this.isConnected;
  }
}

export const webSocketService = new WebSocketService();