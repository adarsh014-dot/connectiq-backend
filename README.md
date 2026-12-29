# ConnectIQ Backend

Node.js + Express + MongoDB API for **ConnectIQ** (AI-powered social media & real-time chat).
Built during the Emertxe MERN Stack internship (Day 3: Build the Server).

## Tech

- Node.js (ES modules)
- Express
- Mongoose (MongoDB)
- CORS
- dotenv-style config through Node (`--env-file-if-exists`)

## Setup

```bash
npm install
```

Create a `.env` file (see `.env.example`):

```
PORT=8000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/connectiq?retryWrites=true&w=majority
```

`MONGO_URI` can be a local MongoDB link too: `mongodb://127.0.0.1:27017/connectiq`.

## Run

```bash
npm run dev    # node --watch, restarts on every save
npm start      # plain start
```

Expected output:

```
✅ MongoDB connected
🚀 Server running on http://localhost:8000
```

## Routes

| Method | Path          | Response                              |
| ------ | ------------- | ------------------------------------- |
| GET    | `/`           | `ConnectIQ API is running 🚀`         |
| GET    | `/api/health` | `{ "status": "ok" }`                  |
| any    | other paths   | `404 { "message": "Route not found" }` |

## Structure

```
backend/
├─ .env.example
├─ .gitignore        # ignores node_modules and .env
├─ package.json
├─ server.js         # app, middleware, routes, start
└─ src/
   └─ config/
      └─ db.js       # Mongoose connection
```

## Next steps (from the course)

- Day 4: `src/models/User.js`, signup & login APIs with bcrypt + JWT.
