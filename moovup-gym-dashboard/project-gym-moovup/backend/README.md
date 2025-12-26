# Moovup Gym Backend API

Backend API server for the Moovup Gym Dashboard application.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update the `.env` file with your configuration values.

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint

## Project Structure

```
backend/
├── server.js          # Main server file
├── routes/            # API routes
├── controllers/       # Route controllers
├── middleware/        # Custom middleware
├── models/           # Data models
├── utils/             # Utility functions
└── package.json       # Dependencies
```

