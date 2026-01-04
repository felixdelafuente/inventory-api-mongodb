import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { Inventory } from "../models/inventory.model";
import { IInventoryQuery, IInventoryInput } from "../types/inventory.types";
import { AppError } from "../utils/AppError";

export class InventoryController {
  // Get all inventory items
  async getAll(
    req: Request<{}, {}, {}, IInventoryQuery>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { category, isActive } = req.query;
      const filter: any = {};

      if (category) filter.category = category;
      if (isActive !== undefined) filter.isActive = isActive === "true";

      const items = await Inventory.find(filter).sort({ createdAt: -1 });
      res.json(items);
    } catch (error) {
      next(error);
    }
  }

  // Get single item by ID
  async getById(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const item = await Inventory.findById(req.params.id);

      if (!item) {
        throw new AppError("Item not found", 404);
      }

      res.json(item);
    } catch (error) {
      if ((error as any).kind === "ObjectId") {
        next(new AppError("Item not found", 404));
      } else {
        next(error);
      }
    }
  }

  // Create new item
  async create(
    req: Request<{}, {}, IInventoryInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw new AppError("Validation failed", 400, errors.array());
      }

      const item = new Inventory(req.body);
      const savedItem = await item.save();

      res.status(201).json(savedItem);
    } catch (error) {
      if ((error as any).code === 11000) {
        next(new AppError("SKU already exists", 409));
      } else {
        next(error);
      }
    }
  }

  // Update item
  async update(
    req: Request<{ id: string }, {}, IInventoryInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw new AppError("Validation failed", 400, errors.array());
      }

      const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!item) {
        throw new AppError("Item not found", 404);
      }

      res.json(item);
    } catch (error) {
      if ((error as any).code === 11000) {
        next(new AppError("SKU already exists", 409));
      } else if ((error as any).kind === "ObjectId") {
        next(new AppError("Item not found", 404));
      } else {
        next(error);
      }
    }
  }

  // Delete item
  async delete(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const item = await Inventory.findByIdAndDelete(req.params.id);

      if (!item) {
        throw new AppError("Item not found", 404);
      }

      res.status(204).send();
    } catch (error) {
      if ((error as any).kind === "ObjectId") {
        next(new AppError("Item not found", 404));
      } else {
        next(error);
      }
    }
  }
}
