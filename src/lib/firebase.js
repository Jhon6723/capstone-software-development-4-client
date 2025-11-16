// src/lib/firebase.js - VERSIÓN CON VARIABLES DE ENTORNO
import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  FacebookAuthProvider, 
  sendPasswordResetEmail 
} from 'firebase/auth';

// Configuración desde variables de entorno
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Verificar que todas las variables de entorno estén presentes
const missingEnvVars = [];
if (!firebaseConfig.apiKey) missingEnvVars.push('VITE_FIREBASE_API_KEY');
if (!firebaseConfig.authDomain) missingEnvVars.push('VITE_FIREBASE_AUTH_DOMAIN');
if (!firebaseConfig.projectId) missingEnvVars.push('VITE_FIREBASE_PROJECT_ID');
if (!firebaseConfig.storageBucket) missingEnvVars.push('VITE_FIREBASE_STORAGE_BUCKET');
if (!firebaseConfig.messagingSenderId) missingEnvVars.push('VITE_FIREBASE_MESSAGING_SENDER_ID');
if (!firebaseConfig.appId) missingEnvVars.push('VITE_FIREBASE_APP_ID');

if (missingEnvVars.length > 0) {
  console.warn('⚠️ Missing Firebase environment variables:', missingEnvVars);
}

// Inicialización
let app = null;
let auth = null;
let facebookProvider = null;
let googleProvider = null;

try {
  if (typeof window !== 'undefined') {
    // Verificar que tenemos la configuración mínima necesaria
    if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
      throw new Error('Firebase configuration incomplete. Check environment variables.');
    }

    const existingApps = getApps();
    
    if (existingApps.length === 0) {
      app = initializeApp(firebaseConfig);
      console.log('✅ Firebase initialized successfully with environment variables');
    } else {
      app = existingApps[0];
      console.log('✅ Firebase using existing app instance');
    }
    
    auth = getAuth(app);
    
    // Configurar proveedores de autenticación
    googleProvider = new GoogleAuthProvider();
    facebookProvider = new FacebookAuthProvider();
    
    // Configuraciones adicionales para mejor UX
    googleProvider.setCustomParameters({
      prompt: 'select_account'
    });
    
    facebookProvider.setCustomParameters({
      display: 'popup'
    });
    
    console.log('✅ Firebase Auth and providers ready');
    
  }
} catch (error) {
  console.error('❌ Firebase initialization failed:', error);
  
  // En desarrollo, podemos mostrar más detalles del error
  if (import.meta.env.DEV) {
    console.error('Firebase Config used:', {
      hasApiKey: !!firebaseConfig.apiKey,
      hasProjectId: !!firebaseConfig.projectId,
      authDomain: firebaseConfig.authDomain
    });
  }
}

export { 
  auth, 
  googleProvider, 
  facebookProvider, 
  sendPasswordResetEmail 
};

export default app;