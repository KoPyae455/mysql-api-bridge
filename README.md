l# MySQL API Bridge

A full-stack MySQL + REST API + Frontend prototype demonstrating how a web frontend connects to MySQL through a secure backend API bridge.

## Folder Structure

```
mysql-api-bridge/
├── .gitignore
├── README.md
├── database/
│   ├── schema.sql
│   └── seed.sql
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    └── index.html
```

## API Endpoints

| Method | Endpoint        | Description               |
|--------|-----------------|---------------------------|
| GET    | `/api/users`    | Retrieve all users        |
| GET    | `/api/users/:id` | Retrieve a single user    |
| POST   | `/api/users`    | Create a new user         |
| PUT    | `/api/users/:id` | Update an existing user   |
| DELETE | `/api/users/:id` | Delete a user             |

## Local Setup

### 1. MySQL Server

Ensure MySQL is installed and running. Create the database:

```sql
CREATE DATABASE IF NOT EXISTS mysql_api_bridge;
USE mysql_api_bridge;
```

Import the schema:

```bash
mysql -u root -p mysql_api_bridge < database/schema.sql
```

### 2. Backend (.NET / Node.js)

1. Navigate to the backend directory:

```bash
cd backend
```

2. Create a `.env` file based on the example:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=mysql_api_bridge
```

3. Install dependencies:

```bash
npm install
```

4. Start the backend server:

```bash
npm start
```

The API will be available at `http://localhost:3000`.

### 3. Frontend

1. The frontend is already configured to connect to `http://localhost:3000/api/users`.

2. Open `frontend/index.html` in your browser.

3. Interact with the CRUD interface - all actions will hit the live backend API.

## Technology Stack

- **Frontend**: HTML5, Tailwind CSS, vanilla JavaScript `fetch()`
- **Backend**: Node.js, Express, mysql2 connection pool
- **Database**: MySQL
