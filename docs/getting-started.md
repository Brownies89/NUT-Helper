# Development Environment Setup

This document describes how to prepare a local development environment for the NUT-Helper project.

## Prerequisites

The following software must be installed before starting development.

| Software | Version |
|----------|---------|
| Git | Latest |
| PHP | 8.5+ |
| Composer | 2.x |
| Node.js | 22+ |
| npm | 10+ |
| PostgreSQL | 16+ (recommended) |

---

## Verify Your Installation

Run the following commands to verify your environment.

### Git

```bash
git --version
```

### PHP

```bash
php -v
```

### Composer

```bash
composer --version
```

### Node.js

```bash
node -v
```

### npm

```bash
npm -v
```

### PostgreSQL

```bash
psql --version
```

---

## Clone the Repository

```bash
git clone git@github.com:Brownies89/NUT-Helper.git
cd NUT-Helper
```

---

## Backend Setup

Create the Laravel application.

```bash
composer create-project laravel/laravel backend
```

Start the development server.

```bash
cd backend
php artisan serve
```

The backend will be available at:

```
http://127.0.0.1:8000
```

---

## Frontend Setup

Create the React application.

```bash
npm create vite@latest frontend
```

Select the following options:

```
Framework:
React

Variant:
TypeScript
```

Install dependencies.

```bash
cd frontend
npm install
```

Start the development server.

```bash
npm run dev
```

The frontend will be available at:

```
http://127.0.0.1:5173
```

---

## Project Structure

```
NUT-Helper
│
├── backend/
│   └── Laravel application
│
├── frontend/
│   └── React application
│
├── docs/
│
├── LICENSE
└── README.md
```

---

## Recommended VS Code Extensions

- ESLint
- Prettier
- Laravel Extension Pack
- PHP Intelephense
- Tailwind CSS IntelliSense
- GitLens

---

## Development Workflow

Run the backend and frontend in separate terminals.

### Backend

```bash
cd backend
php artisan serve
```

### Frontend

```bash
cd frontend
npm run dev
```

---

## Coding Standards

### Backend

- PHP 8.5+
- Laravel conventions
- PSR-12 coding standard

### Frontend

- React
- TypeScript only
- Functional components
- Hooks over class components

---

## Branch Strategy

```
main
```

Stable production branch.

```
develop
```

Integration branch.

```
feature/<feature-name>
```

Feature branches.

Example:

```
feature/configuration-wizard
feature/api-generator
feature-driver-database
```

---

## Commit Convention

This project follows Conventional Commits.

Examples:

```
feat: add configuration wizard

fix: validate driver configuration

docs: update development setup

refactor: extract configuration service
```
