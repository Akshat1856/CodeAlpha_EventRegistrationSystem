# CodeAlpha Event Registration System

This is Task 2 of the CodeAlpha Backend Development Internship.

## Features
- Create events
- View all events
- View single event details
- Register users for events
- Prevent duplicate registrations
- Cancel registrations
- Track event capacity

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## API Endpoints

### Event Routes
- POST /api/events — Create event
- GET /api/events — View all events
- GET /api/events/:id — View single event

### Registration Routes
- POST /api/registrations — Register for event
- GET /api/registrations/user/:email — View user registrations
- PUT /api/registrations/cancel/:id — Cancel registration

## Run Project

1. Install dependencies:
   npm install

2. Create .env file:
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/codealpha_eventdb

3. Start MongoDB:
   mongod --dbpath "C:\data\db"

4. Start server:
   npm run dev