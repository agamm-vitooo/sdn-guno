import type { Timestamp } from "firebase/firestore";

export interface Portal {
  id: string;
  name: string;
  url: string;
  order: number;
  isActive: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CreatePortalDto {
  name: string;
  url: string;
  order: number;
  isActive: boolean;
}

export interface UpdatePortalDto {
  name: string;
  url: string;
  order: number;
  isActive: boolean;
}