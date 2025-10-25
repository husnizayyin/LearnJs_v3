# LearnJs Application

A full-stack JavaScript application with React frontend and Express backend, using MySQL as the database, project for learning javascript made by Husni Zayyin A.

## Tech Stack

### Frontend
- **React** (v18.2.0) - JavaScript library for building user interfaces
- **Vite** (v4.5.0) - Next generation frontend tooling
- **TailwindCSS** (v3.4.14) - Utility-first CSS framework
- **DaisyUI** (v2.51.5) - Tailwind CSS component library
- **Axios** (v1.6.0) - HTTP client for making API requests
- **Framer Motion** (v10.12.16) - Animation library for React
- **Lucide React** (v0.268.0) - Icon library

### Backend
- **Express** (v4.18.2) - Node.js web application framework
- **Prisma** (v6.18.0) - Next-generation ORM for Node.js
- **MySQL** (v8.0) - Relational database
- **Cors** (v2.8.5) - Cross-Origin Resource Sharing middleware
- **Morgan** (v1.10.0) - HTTP request logger middleware
- **Dotenv** (v16.3.1) - Environment variables management

### DevOps
- **Docker** and **Docker Compose** - Containerization and orchestration
- **Nodemon** - Development server with auto-reload capability

## Running the Application

### Prerequisites
- Docker and Docker Compose installed on your machine
- Node.js (recommended for local development)

### Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd LearnJs_v3
```

2. Create a `.env` file in the backend directory:
```bash
cd backend
touch .env
```

Add the following environment variables:
```env
DATABASE_URL="your db name"
PORT=5000
```

3. Start the application using Docker Compose:
```bash
docker-compose up --build
```
### Local Development

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:xxxx`

#### Backend
```bash
cd backend
npm install
npm run dev
```
The backend will be available at `http://localhost:xxxxx`

#### Database
You can either:
- Use the Docker Compose MySQL service:
```bash
docker-compose up mysql
```
- Or install MySQL locally and update the connection string accordingly

## Project Structure
```
.
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   ├── prisma/
│   │   └── schema.prisma
│   └── routes/
│       └── infoRoutes.js
└── frontend/
    ├── Dockerfile
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.cjs
    ├── postcss.config.cjs
    └── src/
        ├── api.js
        ├── App.jsx
        ├── main.jsx
        ├── styles.css
        └── components/
            └── InfoForm.jsx
```

## API Endpoints

The backend service exposes its API endpoints through the `/api` prefix. Check the `backend/routes/infoRoutes.js` file for available endpoints.

## Development Notes

- The frontend uses Vite for fast development and building
- TailwindCSS and DaisyUI provide utility-first styling and components
- Prisma is used for database operations and schema management
- The application is fully containerized and can be deployed using Docker Compose