import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * Get all documents
 */
export async function getCollection(collectionName: string) {
  const q = query(collection(db, collectionName), orderBy("createdAt", "desc"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

/**
 * Get document by id
 */
export async function getDocument(collectionName: string, id: string) {
  const snapshot = await getDoc(doc(db, collectionName, id));

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

/**
 * Create document (auto id)
 */
export async function createDocument(
  collectionName: string,
  data: Record<string, unknown>
) {
  return addDoc(collection(db, collectionName), data);
}

/**
 * Create / overwrite document
 */
export async function setDocument(
  collectionName: string,
  id: string,
  data: Record<string, unknown>
) {
  return setDoc(doc(db, collectionName, id), data);
}

/**
 * Update document
 */
export async function updateDocument(
  collectionName: string,
  id: string,
  data: Record<string, unknown>
) {
  return updateDoc(doc(db, collectionName, id), data);
}

/**
 * Delete document
 */
export async function deleteDocument(
  collectionName: string,
  id: string
) {
  return deleteDoc(doc(db, collectionName, id));
}