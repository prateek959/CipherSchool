
# CipherSchools Assignment Platform

CipherSchools Assignment Platform is a full-stack web application designed to manage assignments efficiently for educational purposes. The project is divided into two main parts: a backend server and a modern frontend client.

## Project Overview

- **Backend:** Node.js, Express, MongoDB, Postgres
- **Frontend:** React, Vite

## Features

- Assignment listing and detailed view
- Test management and hint support
- RESTful API architecture
- Modern, responsive React frontend
- Modular and scalable codebase

## Folder Structure

```
backend/
	config/         # Database configuration (MongoDB, Postgres)
	controllers/    # API controllers for assignments, tests, hints
	middleware/     # Express middleware (auth, error handling, etc.)
	models/         # Mongoose models for data schemas
	routes/         # API route definitions
	service/        # External service integrations (e.g., Gemini)
	server.js       # Main server entry point

frontend/
	public/         # Static assets
	src/
		assets/       # Images and other assets
		pages/        # React pages (AssignmentList, AssignmentPage)
		styles/       # SCSS stylesheets
		App.jsx       # Main React app
		main.jsx      # Entry point
	vite.config.js  # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB and/or Postgres running locally or in the cloud

### Setup Steps

1. **Clone the repository**
2. **Backend:**
	 - Copy `.evn-example` to `.env` and fill in your environment variables
	 - Run `npm install` in the `backend` folder
	 - Start the server with `npm run dev`
3. **Frontend:**
	 - Run `npm install` in the `frontend` folder
	 - Start the development server with `npm run dev`

## Technologies Used

- **Backend:**
	- express, mongoose, pg, dotenv, cors
- **Frontend:**
	- react, react-router-dom, vite, sass

## License

This project is licensed under the ISC License.
