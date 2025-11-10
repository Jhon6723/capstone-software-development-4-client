import { auth } from '$lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

/** @type {import('./$types').LayoutLoad} */
export function load() {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve({
        userRole: user ? (user.email?.endsWith('@admin.com') ? 'admin' : 'user') : null,
        isSeller: user?.isSeller || false,
        userId: user?.uid || null,
      });
    });
  });
}