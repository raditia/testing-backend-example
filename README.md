# Backend Boilerplate

A Node.js backend boilerplate with Express and PostgreSQL, featuring user authentication, CRUD operations, and security best practices.

## Features

- **Express.js** server with middleware setup
- **PostgreSQL** database integration
- **JWT-based authentication** with bcrypt password hashing
- **User management** (register, login, profile, CRUD operations)
- **Security middleware** (helmet, cors, rate limiting)
- **Error handling** and logging
- **Environment configuration** with dotenv
- **Database migrations** utility

## Project Structure

```
backend-boilerplate/
├── src/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── userController.js    # User CRUD operations
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   └── User.js              # User model
│   ├── routes/
│   │   ├── authRoutes.js        # Auth routes
│   │   └── userRoutes.js        # User routes
│   ├── utils/
│   │   └── createTables.js      # Database setup utility
│   ├── app.js                   # Express app configuration
│   └── server.js                # Server entry point
├── .env.example                 # Environment variables template
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (or copy the files)
   ```bash
   cd backend-boilerplate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your actual database credentials and JWT secret:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=your_database_name
   DB_USER=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=your_very_secure_jwt_secret
   ```

4. **Create the database**
   ```bash
   createdb your_database_name
   ```

5. **Set up database tables**
   ```bash
   npm run setup-db
   ```

6. **Start the server**
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000` (or your specified PORT).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Users
- `GET /api/users` - Get all users (protected)
- `GET /api/users/:id` - Get user by ID (protected)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Health Check
- `GET /health` - Server health check

## Example Usage

### Register a new user
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

### Access protected routes
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Security Features

- **Password hashing** with bcrypt
- **JWT authentication** with expiration
- **CORS** protection
- **Helmet** security headers
- **Request logging** with morgan
- **Input validation** and sanitization
- **Environment variable** protection

## Testing

This project uses **Cucumber** with **Gherkin** for behavior-driven development (BDD) and integration testing.

### Test Structure
```
tests/
├── features/        # Gherkin feature files
│   ├── health.feature
│   └── user.feature
├── steps/          # Step definitions (TypeScript)
│   ├── health.steps.ts
│   └── user.steps.ts
└── support/        # Test configuration
    ├── world.ts    # Test context
    └── hooks.ts    # Setup/teardown
```

### Running Tests

1. **Setup test database:**
   ```bash
   createdb backend_boilerplate_test
   NODE_ENV=test npm run setup-db
   ```

2. **Run all tests:**
   ```bash
   npm test
   ```

3. **Run specific feature:**
   ```bash
   npm run test:health
   npm run test:user
   ```

4. **Watch mode:**
   ```bash
   npm run test:watch
   ```

### Test Features

- **Health Check API** - Basic server health verification
- **User Authentication** - Registration, login, JWT validation
- **User Management** - CRUD operations with authorization
- **Database Integration** - PostgreSQL integration testing
- **Error Handling** - Invalid requests and edge cases

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Scripts

- `npm start` - Start the server
- `npm run dev` - Start the server in development mode with nodemon
- `npm run setup-db` - Create database tables
- `npm test` - Run all Cucumber integration tests
- `npm run test:health` - Run health check tests only
- `npm run test:user` - Run user API tests only
- `npm run test:watch` - Run tests in watch mode
- `npm run test:basic` - Run basic structure validation
- `npm run build` - Compile TypeScript

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 5432 |
| `DB_NAME` | Database name | your_database |
| `DB_USER` | Database user | postgres |
| `DB_PASSWORD` | Database password | password |
| `JWT_SECRET` | JWT secret key | - |
| `JWT_EXPIRES_IN` | JWT expiration | 7d |
| `BCRYPT_SALT_ROUNDS` | Bcrypt salt rounds | 12 |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.

## TODO

- [ ] Add API documentation with Swagger
- [ ] Implement rate limiting
- [ ] Add unit and integration tests
- [ ] Add Docker configuration
- [ ] Implement role-based access control
- [ ] Add password reset functionality
- [ ] Add email verification
- [ ] Implement pagination for user listing
- [ ] Add request validation middleware
- [ ] Set up logging with winston
