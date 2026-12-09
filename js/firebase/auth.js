/**
 * TOUR PENUJAK - Firebase Authentication & Role Service
 * Uses Firebase v13.4.0 Modular SDK via centralized config.js.
 */

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { auth, db, isFirebaseConfigured } from "./config.js";

export function getDashboardUrl(role, basePath = "../") {
  const routes = {
    customer: `${basePath}customer/dashboard.html`,
    driver: `${basePath}driver/dashboard.html`,
    admin: `${basePath}admin/dashboard.html`
  };
  return routes[role] || `${basePath}index.html`;
}

export async function loginUser(email, password) {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured.");
  }

  const credential = await signInWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;

  const userSnap = await getDoc(doc(db, "users", uid));
  if (!userSnap.exists()) {
    await signOut(auth);
    throw new Error("User profile not found in database.");
  }

  const userData = userSnap.data();
  if (userData.status !== "active") {
    await signOut(auth);
    throw new Error("Your account is inactive. Please contact admin.");
  }

  return { user: credential.user, profile: userData };
}

export async function registerCustomer({ name, email, phone, password }) {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured.");
  }

  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;

  // Public registration always assigns role: "customer" and status: "active"
  await setDoc(doc(db, "users", uid), {
    uid,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    role: "customer",
    status: "active",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });

  return credential.user;
}

export async function resetPassword(email) {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured.");
  }
  await sendPasswordResetEmail(auth, email.trim());
}

export async function logoutUser() {
  if (!isFirebaseConfigured()) return;
  await signOut(auth);
}

/**
 * Protects dashboard pages by checking authentication, active status, and allowed roles.
 */
export function requireAuth(allowedRoles = [], basePath = "../") {
  if (!isFirebaseConfigured()) {
    window.location.href = `${basePath}auth/login.html`;
    return;
  }

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      window.location.href = `${basePath}auth/login.html`;
      return;
    }
    try {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists() || snap.data().status !== "active") {
        await signOut(auth);
        window.location.href = `${basePath}auth/login.html`;
        return;
      }
      const role = snap.data().role;
      if (allowedRoles.length && !allowedRoles.includes(role)) {
        window.location.href = getDashboardUrl(role, basePath);
      }
    } catch {
      window.location.href = `${basePath}auth/login.html`;
    }
  });
}
