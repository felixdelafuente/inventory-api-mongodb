TYPESCRIPT VERSION - Node.js + MongoDB

SETUP INSTRUCTIONS:

1. Install dependencies:
   npm install

2. Make sure MongoDB is running

3. Build TypeScript:
   npm run build

4. Start development server with hot reload:
   npm run dev

5. For production:
   npm run build
   npm start

API ENDPOINTS:
- GET    /api/inventory          - Get all items
- GET    /api/inventory/:id      - Get item by ID
- POST   /api/inventory          - Create new item
- PUT    /api/inventory/:id      - Update item
- DELETE /api/inventory/:id      - Delete item
- GET    /api/health             - Health check

BENEFITS OF TYPESCRIPT:
✅ Type safety prevents runtime errors
✅ Better IDE autocomplete and IntelliSense
✅ Self-documenting code with interfaces
✅ Easier refactoring
✅ Catches errors at compile time

PROJECT STRUCTURE:
src/
├── server.ts                 # Entry point
├── types/
│   └── inventory.types.ts    # Type definitions
├── models/
│   └── inventory.model.ts    # Mongoose model
├── controllers/
│   └── inventory.controller.ts
├── routes/
│   └── inventory.routes.ts
├── middleware/
│   ├── validation.ts
│   └── errorHandler.ts
└── utils/
    └── AppError.ts           # Custom error class

SAMPLE REQUEST:
{
  "name": "Laptop Dell XPS 15",
  "sku": "DELL-XPS-001",
  "description": "High-performance laptop",
  "quantity": 50,
  "price": 1299.99,
  "category": "Electronics",
  "isActive": true
}