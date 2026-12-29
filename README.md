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

## MongoDB Atlas (cloud database)

1. Sign in at https://cloud.mongodb.com (or create a free account).
2. Create a free **M0** cluster and wait for it to finish.
3. **Database Access** → Add a database user with a password (do not use special characters that break a URL, or URL-encode them).
4. **Network Access** → Add IP address → `0.0.0.0/0` for learning (anywhere), or your own IP only.
5. **Clusters** → Connect → Drivers → copy the `mongodb+srv://...` string.
6. Replace `<password>` with the user's password and add the database name: `.../connectiq?retryWrites=true&w=majority`.
7. Test it before editing `.env`:

```bash
node scripts/check-db.mjs "mongodb+srv://user:pass@cluster.mongodb.net/connectiq?retryWrites=true&w=majority"
```

8. When it prints `✅ Connected`, put the same string in `MONGO_URI` in `.env` and restart.

Common errors:

| Error | Cause |
| ----- | ----- |
| `bad auth` | Wrong user or password, or `<password>` not replaced |
| `IP not whitelisted` / `Could not connect to any servers` | Network Access missing your IP |
| `ENOTFOUND` | Cluster name copied wrong |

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
├─ scripts/
│  └─ check-db.mjs   # test any MongoDB connection string
├─ server.js         # app, middleware, routes, start
└─ src/
   └─ config/
      └─ db.js       # Mongoose connection
```

## Next steps (from the course)

- Day 4: `src/models/User.js`, signup & login APIs with bcrypt + JWT.
