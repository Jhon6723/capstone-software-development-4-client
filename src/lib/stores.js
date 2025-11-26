import { writable } from 'svelte/store';

// Store para el usuario
export const user = writable(null);

// Store para el carrito
export const cart = writable([]);

// Store para mensajes/conversaciones
export const conversations = writable([]);
export const unreadMessages = writable(0);

// Store para notificaciones (opcional, para futuras implementaciones)
export const notifications = writable([]);