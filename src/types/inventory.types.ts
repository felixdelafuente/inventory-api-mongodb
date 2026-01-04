import { Document } from "mongoose";

export interface IInventory {
  name: string;
  sku: string;
  description?: string;
  quantity: number;
  price: number;
  category: string;
  isActive: boolean;
}

export interface IInventoryDocument extends IInventory, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IInventoryInput {
  name: string;
  sku: string;
  description?: string;
  quantity: number;
  price: number;
  category: string;
  isActive?: boolean;
}

export interface IInventoryQuery {
  category?: string;
  isActive?: string;
}
