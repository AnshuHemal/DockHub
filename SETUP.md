# DockHub Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure OAuth providers in `.env`:

### Google OAuth
- Go to https://console.cloud.google.com/
- Create a new project
- Enable Google+ API
- Create OAuth 2.0 credentials
- Add authorized redirect URI: `http://localhost:3000/api/auth/google/callback`
- Copy Client ID and Client Secret to `.env`

### GitHub OAuth
- Go to https://github.com/settings/developers
- Create new OAuth App
- Set callback URL: `http://localhost:3000/api/auth/github/callback`
- Copy Client ID and Client Secret to `.env`

### Microsoft OAuth
- Go to https://portal.azure.com/
- Register new application
- Add redirect URI: `http://localhost:3000/api/auth/microsoft/callback`
- Copy Application (client) ID and Client Secret to `.env`

### Steam OAuth
- Go to https://steamcommunity.com/dev/apikey
- Register for API key
- Copy API key to `.env`

### Apple OAuth
- Go to https://developer.apple.com/
- Create Service ID
- Configure Sign in with Apple
- Download private key
- Copy credentials to `.env`

5. Start MongoDB (if local):
```bash
mongod
```

6. Run backend server:
```bash
npm run dev
```

Backend will run on http://localhost:3000

## Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update environment files if needed:
- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

4. Run development server:
```bash
npm start
```

Frontend will run on http://localhost:4200

## Building Electron App

1. Build Angular app for Electron:
```bash
npm run build:electron
```

2. Test Electron app:
```bash
npm run electron
```

3. Build Windows .exe:
```bash
npm run electron:build:win
```

The installer will be in `frontend/release` folder.

## Project Structure

```
DockHub/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── passport.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Content.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── content.js
│   │   └── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── pages/
│   │   │   └── services/
│   │   ├── environments/
│   │   └── lib/
│   ├── electron.js
│   ├── preload.js
│   └── package.json
└── SETUP.md
```

## Features Implemented

✅ OAuth authentication (Google, GitHub, Microsoft, Steam, Apple)
✅ Role-based access control (User, Admin)
✅ JWT authentication
✅ User and Admin dashboards
✅ Modern UI with shadcn-style components
✅ Electron desktop app support
✅ MongoDB database integration
✅ Content management system (backend ready)

## Next Steps

1. Configure OAuth providers
2. Start backend and frontend servers
3. Test authentication flow
4. Add content to the store (admin dashboard)
5. Build desktop application

## Troubleshooting

- If MongoDB connection fails, check if MongoDB is running
- If OAuth fails, verify callback URLs match exactly
- If Electron build fails, ensure Angular build completed successfully
- Check console logs for detailed error messages

## Support

For issues or questions, refer to the documentation or create an issue in the repository.
