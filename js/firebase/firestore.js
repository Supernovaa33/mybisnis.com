/**
 * TOUR PENUJAK - Centralized Firestore & Storage Service (Firebase v13.4.0)
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-storage.js";

import { db, storage } from "./config.js";

export async function getCollection(name, filters = [], sortField = null) {
  let q = collection(db, name);
  const constraints = [];
  for (const [field, op, val] of filters) {
    constraints.push(where(field, op, val));
  }
  if (sortField) {
    constraints.push(orderBy(sortField, "desc"));
  }
  if (constraints.length) {
    q = query(q, ...constraints);
  }
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getDocument(name, id) {
  const snap = await getDoc(doc(db, name, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createDocument(name, data) {
  const docRef = await addDoc(collection(db, name), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return docRef.id;
}

export async function setDocument(name, id, data) {
  await setDoc(
    doc(db, name, id),
    {
      ...data,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function updateDocument(name, id, data) {
  await updateDoc(doc(db, name, id), {
    ...data,
    updatedAt: serverTimestamp()
  });
}

export async function removeDocument(name, id) {
  await deleteDoc(doc(db, name, id));
}

export async function uploadFile(path, file) {
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export function listenMessages(chatId, callback) {
  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("createdAt", "asc")
  );
  return onSnapshot(q, (snap) => {
    const msgs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(msgs);
  });
}

export async function sendMessage(chatId, { senderId, senderName, text }) {
  await addDoc(collection(db, "chats", chatId, "messages"), {
    senderId,
    senderName,
    text: text.trim(),
    createdAt: serverTimestamp()
  });
}

export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(amount || 0));
}
