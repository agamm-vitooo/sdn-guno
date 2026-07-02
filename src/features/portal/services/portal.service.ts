import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  where,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import type {
  CreatePortalDto,
  Portal,
  UpdatePortalDto,
} from "../types/portal.type";

const COLLECTION_NAME = "portal";

class PortalService {
  /**
   * Get All Portal
   */
  async getAll(): Promise<Portal[]> {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy("order", "asc")
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Portal[];
  }

  /**
 * Get Active Portal (PUBLIC USE)
 */
async getActive(): Promise<Portal[]> {
  const q = query(
    collection(db, COLLECTION_NAME),
    where("isActive", "==", true),
    orderBy("order", "asc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Portal[];
}

  /**
   * Get Portal By Id
   */
  async getById(id: string): Promise<Portal | null> {
    const snapshot = await getDoc(
      doc(db, COLLECTION_NAME, id)
    );

    if (!snapshot.exists()) {
      return null;
    }

    return {
      id: snapshot.id,
      ...snapshot.data(),
    } as Portal;
  }

  /**
   * Create Portal
   */
  async create(data: CreatePortalDto) {
    await addDoc(collection(db, COLLECTION_NAME), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  /**
   * Update Portal
   */
  async update(
    id: string,
    data: UpdatePortalDto
  ) {
    await updateDoc(doc(db, COLLECTION_NAME, id), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  }

  /**
   * Delete Portal
   */
  async delete(id: string) {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  }
}

export const portalService = new PortalService();