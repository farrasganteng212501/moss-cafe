/**
 * Moss Café — Firebase Configuration (Spark Plan / Gratis)
 * Project: moss-cafe-web
 */
export const firebaseConfig = {
  apiKey: "AIzaSyDX5SUrKFiUnKDdiqXWlCEbkSmSiYk-AFM",
  authDomain: "moss-cafe-web.firebaseapp.com",
  projectId: "moss-cafe-web",
  storageBucket: "moss-cafe-web.firebasestorage.app",
  messagingSenderId: "540028550187",
  appId: "1:540028550187:web:1845c05aba859762823e6e"
};

/**
 * Mengecek apakah konfigurasi Firebase sudah diisi dengan benar.
 */
export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("PASTE_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("PASTE_")
  );
}
