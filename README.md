# CareerMap

CareerMap is a web application designed to help users explore career opportunities, manage their profiles, and interact with various features such as mentorship, job recommendations, and analytics. The project is divided into two main parts: the frontend and the backend.

## Features

### Frontend
- Built with React and Vite for fast and efficient development.
- Tailwind CSS for styling.
- Pages for various functionalities:
  - Home
  - Career Details
  - Job Listings
  - Mentorship
  - Resume Builder
  - Analytics
  - Login and Registration
- Context API for state management.

### Backend
- Node.js and Express.js for server-side logic.
- MongoDB for database management.
- Authentication and authorization using JWT.
- Email services using Nodemailer.
- Controllers for handling various functionalities:
  - User authentication
  - Job management
  - Online profile management
  - Post management
- Middleware for user authentication.

## Project Structure

### Frontend
```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
├── package.json
├── vite.config.js
├── tailwind.config.js
```

### Backend
```
server/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── server.js
├── package.json
```

## Installation

### Prerequisites
- Node.js
- MongoDB

### Steps
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd CareerMap_backup
   ```
3. Install dependencies for both frontend and backend:
   ```bash
   cd frontend
   npm install
   cd ../server
   npm install
   ```
4. Set up environment variables:
   - Create a `.env` file in the `server/` directory.
   - Add the following variables:
     ```env
     JWT_SECRET=<your-jwt-secret>
     NODE_ENV=development
     SENDER_EMAIL=<your-email>
     SENDER_PASSWORD=<your-email-password>
     MONGO_URI=<your-mongodb-uri>
     ```

## Running the Application

### Frontend
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

### Backend
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Start the server:
   ```bash
   npm start
   ```

## Contributing
Contributions are welcome! Please fork the repository and submit a pull request.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Contact
For any inquiries, please contact us at [your-email@example.com].