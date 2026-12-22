# Habit Tracker

Habit Tracker is a full-stack web app for building daily habits. Users add their habits, mark them complete each day, and follow their streaks and progress on charts.

## Features

- Sign in with a confirmed email and password or with Google (Firebase Authentication)
- Add, edit and delete your own habits
- Mark a habit complete once a day, with an automatic streak count
- Charts for 30-day progress and streak comparison
- Public page to browse, search and filter everyone's habits
- Animated, responsive interface

## Tech stack

- **Client:** React 19, Vite, React Router, Tailwind CSS, daisyUI, Framer Motion, Recharts, Axios
- **Server:** Node.js, Express 5, MongoDB, Firebase Admin SDK

## Project structure

```
client/   React app
server/   Express API
```

## Run it locally

You need Node.js 20 or newer and a MongoDB Atlas cluster.

**1. Server**

```bash
cd server
npm install
cp .env.example .env    # then fill in the values
node index.js
```

The database address in `server/index.js` points to the author's Atlas cluster. Change the host to your own.

**2. Client**

```bash
cd client
npm install
npm run dev
```

The website uses the hosted server by default. To use your local server, create `client/.env` with `VITE_API_URL=http://localhost:3000`. To use your own Firebase project, edit `client/src/FireBase/firebase.init.js` and set `FIREBASE_PROJECT_ID` on the server.

## API

| Method | Route | Access |
| --- | --- | --- |
| GET | `/habits`, `/habits/limited`, `/habits/:id` | Public, without creators' emails |
| GET | `/habits/mine`, `/habits/:id/owner` | Signed-in user |
| POST | `/habits` | Signed-in user |
| PUT | `/habits/:id` | The habit's creator |
| DELETE | `/habits/:id` | The habit's creator |
| PATCH | `/habits/:id/complete` | The habit's creator |

## Author

**AA Gaalib** ([@Gaalib07](https://github.com/Gaalib07))
