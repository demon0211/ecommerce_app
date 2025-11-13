# Backend (Express + MongoDB)
1. Copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET).
2. `npm install`
3. `npm run seed` to insert sample products (requires MongoDB running).
4. `npm start`
API endpoints:
- POST /api/auth/register {name,email,password}
- POST /api/auth/login {email,password} => returns token
- GET /api/products
- GET /api/products/:id
- POST /api/orders (Authorization: Bearer <token>) {items, total}
- GET /api/me/orders (Authorization: Bearer <token>)
