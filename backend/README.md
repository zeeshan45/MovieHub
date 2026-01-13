# Movie Database Backend (NestJS)

NestJS backend API for the movie database application.

## Features

- RESTful API with NestJS
- JWT Authentication
- Movie CRUD operations
- File upload support for movie posters
- Input validation with class-validator
- CORS enabled for frontend communication

## Installation

```bash
cd backend
npm install
```

## Running the app

```bash
# development
npm run start:dev

# production mode
npm run build
npm run start:prod
```

The backend will run on `http://localhost:3001` by default.

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

### Authentication

- `POST /auth/login` - Login with email and password

### Movies (Protected - Requires JWT Token)

- `GET /movies?page=1&pageSize=8` - Get paginated movies
- `GET /movies/:id` - Get a single movie
- `POST /movies` - Create a new movie (with optional poster file)
- `PATCH /movies/:id` - Update a movie (with optional poster file)
- `DELETE /movies/:id` - Delete a movie

## Default User

- Email: `demo@example.com`
- Password: `password123`

## API Documentation

### POST /auth/login

Request body:
```json
{
  "email": "demo@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "access_token": "jwt-token-here",
  "user": {
    "id": "1",
    "email": "demo@example.com"
  }
}
```

### POST /movies

Headers:
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

Form data:
- `title` (string, required)
- `publishingYear` (number, required)
- `poster` (file, optional)

