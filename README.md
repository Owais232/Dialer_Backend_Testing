# Dialer Backend

A Node.js backend API project.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration

### Running the Application

- Development mode (with auto-reload):
  ```bash
  npm run dev
  ```

- Production mode:
  ```bash
  npm start
  ```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## Project Structure

```
.
├── src/
│   ├── index.js          # Main entry point
│   ├── routes/           # API routes
│   ├── controllers/      # Business logic
│   ├── models/           # Data models
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   └── config/           # Configuration files
├── .env.example          # Environment variables template
├── .gitignore           # Git ignore rules
├── package.json         # Project dependencies
└── README.md           # Project documentation
```

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint

## License

ISC

