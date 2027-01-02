# ConnectIQ Backend

Node.js + Express + MongoDB API for **ConnectIQ** (AI-powered social media & real-time chat).
Built during the Emertxe MERN Stack internship (Day 3: Build the Server, Day 4: Auth, Day 5: API Testing, Day 6: JWT Authentication).

## Status (2 Jan 2027)

| Area | State |
| --- | --- |
| Signup, login, `GET /api/auth/me` | Working against MongoDB Atlas |
| Passwords | Hashed with bcrypt; never returned in responses |
| Tokens | JWT from `generateToken(userId)`, 7-day expiry, sent as `Authorization: Bearer <token>` |
| Auth middleware | `protect` in `src/middleware/authMiddleware.js` checks the token and loads `req.user` |
| API tests | Postman collection + newman: **11 requests, 29 assertions, 0 failed** |
| Seeded accounts | 5 test users created through the signup API |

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
- Tokens are signed with `JWT_SECRET` by `generateToken(userId)` in `src/routes/auth.js` (`jsonwebtoken`, payload `{ id }`, expires in 7 days). Both signup and login return the token.
- Send the token as `Authorization: Bearer <token>`. `protect` in `src/middleware/authMiddleware.js` checks it:
  - no token → `401 { "message": "Please log in first" }`
  - bad / tampered / expired token → `401 { "message": "Invalid or expired token" }`
  - token is valid but the user was deleted → `401 { "message": "User not found" }`
  - valid token → user is attached to `req.user` and the route runs.
- For future protected APIs: add `protect` to the route, e.g. `router.post("/posts", protect, createPost)`.
- Signup checks for a duplicate email or username and returns `409`.

## API testing with Postman (Day 5 & Day 6)

The collection `postman/connectiq-auth.postman_collection.json` tests signup, login, the JWT token and `/api/auth/me`.

It has 3 folders and 11 requests:

| Folder | Request | Expected |
| ------ | ------- | -------- |
| 1. Signup | valid account | `201` + JWT token, no password in the response |
| 1. Signup | duplicate email and username | `409` "already" |
| 1. Signup | short password | `400` "at least 6 characters" |
| 1. Signup | missing fields | `400` "fill all the fields" |
| 2. Login | valid email and password | `200` + JWT token |
| 2. Login | wrong password | `401` "Invalid email or password" |
| 2. Login | unknown email | `401` "Invalid email or password" |
| 3. Current user | with token (`Authorization: Bearer <token>`) | `200` + user |
| 3. Current user | without token | `401` "Please log in first" |
| 3. Current user | invalid token | `401` "Invalid or expired token" |
| 3. Current user | tampered token | `401` "Invalid or expired token" |

Run it with [Postman](https://www.postman.com/downloads/) (Import file) or with [newman](https://www.npmjs.com/package/newman) in the terminal:

```bash
npm run dev     # terminal 1: start the backend
npm run test:api  # terminal 2: newman run postman/connectiq-auth.postman_collection.json
```

Result on 2 Jan 2027 (Day 6): 11 requests, 29 assertions, 0 failed. (Day 5 was 9 requests, 23 assertions.)

Each run signs up a new unique account (email `day5_<timestamp>@example.com`), so the collection can run again and again.

### Test accounts (Day 5 homework)

```bash
npm run seed:users
```

This adds 5 accounts through the signup API (safe to run again: existing ones are skipped):

| Name | Username | Email |
| ---- | -------- | ----- |
| Priya Sharma | priya_sharma | priya.sharma@example.com |
| Rahul Verma | rahul_verma | rahul.verma@example.com |
| Ananya Iyer | ananya_iyer | ananya.iyer@example.com |
| Karan Mehta | karan_mehta | karan.mehta@example.com |
| Sneha Patil | sneha_patil | sneha.patil@example.com |

All 5 use the test password `Test@1234`.

`node scripts/list-users.mjs` lists users from the database without password hashes.

## Structure

```
backend/
├─ .env.example
├─ .gitignore        # ignores node_modules and .env
├─ package.json
├─ postman/
│  └─ connectiq-auth.postman_collection.json  # Day 5 & Day 6 API tests
├─ scripts/
│  ├─ check-db.mjs   # test any MongoDB connection string
│  ├─ list-users.mjs # list users (no password hashes)
│  └─ seed-test-accounts.mjs  # add the 5 Day 5 test accounts
├─ server.js         # app, middleware, routes, start
└─ src/
   ├─ config/
   │  └─ db.js       # Mongoose connection
   ├─ models/
   │  └─ User.js     # name, username, email, hashed password
   ├─ middleware/
   │  └─ authMiddleware.js  # protect: check JWT, put user on req.user
   └─ routes/
      └─ auth.js     # signup, login, me (generateToken here)
```
