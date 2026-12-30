# ConnectIQ Backend

Node.js + Express + MongoDB API for **ConnectIQ** (AI-powered social media & real-time chat).
Built during the Emertxe MERN Stack internship (Day 3: Build the Server, Day 4: Auth).

## Tech

- Node.js (ES modules)
- Express
- Mongoose (MongoDB)
- CORS
- bcryptjs (password hashing)
- jsonwebtoken (login tokens)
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
JWT_SECRET=replace-with-a-long-random-string
```

`JWT_SECRET` signs login tokens. Use any long random string. If it changes, old tokens stop working.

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

| Method | Path              | Response                                          |
| ------ | ----------------- | ------------------------------------------------- |
| GET    | `/`               | `ConnectIQ API is running 🚀`                     |
| GET    | `/api/health`     | `{ "status": "ok" }`                              |
| POST   | `/api/auth/signup`| `201 { user, token }` or `400` / `409`            |
| POST   | `/api/auth/login` | `200 { user, token }` or `401`                    |
| GET    | `/api/auth/me`    | `200 { user }` with `Authorization: Bearer <token>` |
| any    | other paths       | `404 { "message": "Route not found" }`            |

### Auth rules

- Passwords are hashed with bcrypt (10 salt rounds) before saving. Plain text is never stored.
- The password hash is never sent back in a response (`select: false` in the model).
- Login gives the same message for a wrong email and a wrong password, so it does not reveal which emails exist.
- Tokens expire after 7 days. Send them as `Authorization: Bearer <token>`.
- Signup checks for a duplicate email or username and returns `409`.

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
   ├─ config/
   │  └─ db.js       # Mongoose connection
   ├─ models/
   │  └─ User.js     # name, username, email, hashed password
   ├─ middleware/
   │  └─ auth.js     # check JWT, put user on req.user
   └─ routes/
      └─ auth.js     # signup, login, me
```

## Next steps (from the course)

- Day 5: posts APIs (create, feed, like, comment).
