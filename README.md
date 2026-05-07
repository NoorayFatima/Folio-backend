# Folio — Secure Intelligence API (Backend)

The backbone of the Folio ecosystem, this RESTful API is engineered for security, scalability, and fast retrieval of research data. It handles everything from encrypted user authentication to complex resource management.

## 🔐 Security Architecture
- **Password Hashing:** Implemented `bcryptjs` with a salt factor of 10 to ensure zero-plain-text storage.
- **Stateless Auth:** JSON Web Tokens (JWT) for secure, scalable user authorization.
- **Protected Middleware:** A custom `protect` middleware that intercepts requests to ensure only authenticated users can access or modify private resources.

## 📊 Database Schema
The system utilizes a Non-Relational (NoSQL) approach via MongoDB to allow for flexible data structures:
- **User Model:** Stores unique identity markers and encrypted credentials.
- **Resource Model:** Stores rich-text content, source URLs, and an array of dynamic metadata tags.

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Security:** JWT, BcryptJS, CORS

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create a new identity.
- `POST /api/auth/login` - Authenticate and receive a JWT.

### Resources (Protected)
- `GET /api/resources` - Retrieve your private collection.
- `POST /api/resources` - Commit a new note to the vault.
- `PUT /api/resources/:id` - Update existing intelligence.
- `DELETE /api/resources/:id` - Purge data from the vault.

## 📦 Local Development
1. Install dependencies: `npm install`
2. Set up `.env`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
3. Start the server: npm start
