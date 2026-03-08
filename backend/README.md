# DockHub Backend API

Backend API for DockHub - A digital distribution and media management platform.

## Features

- OAuth authentication (Google, GitHub, Microsoft, Steam, Apple)
- Role-based access control (User, Admin)
- Content management system
- User library management
- JWT-based authentication

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Configure OAuth providers in `.env`:
   - Google: https://console.cloud.google.com/
   - GitHub: https://github.com/settings/developers
   - Microsoft: https://portal.azure.com/
   - Steam: https://steamcommunity.com/dev/apikey
   - Apple: https://developer.apple.com/

4. Start MongoDB (local or cloud)

5. Run the server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/github` - GitHub OAuth login
- `GET /api/auth/microsoft` - Microsoft OAuth login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Content (Store)
- `GET /api/content` - Get all content
- `GET /api/content/:id` - Get single content
- `POST /api/content` - Create content (admin only)
- `PUT /api/content/:id` - Update content (admin only)
- `DELETE /api/content/:id` - Delete content (admin only)

## User Roles

- `user` - Regular user with access to store and library
- `admin` - Administrator with full access to content management

## Environment Variables

See `.env.example` for all required environment variables.
