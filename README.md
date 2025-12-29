# Labh Billing Express

## Overview
Labh Billing Express is a Node.js and Express.js application designed for managing billing, inventory, and related functionalities. It connects to a MongoDB database and provides a RESTful API for various resources.

## Features
- User authentication and authorization
- Billing management
- Inventory tracking
- Credit management
- Dashboard for analytics
- Employee management
- Menu management
- Order processing
- Recipe management
- Reporting features
- Settings management
- Stock management
- Table management

## Technologies Used
- Node.js
- Express.js
- MongoDB (with Mongoose)
- dotenv for environment variable management
- ESLint for code linting
- Prettier for code formatting

## Project Structure
```
labh-billing-express
├── src
│   ├── server.js          # Entry point of the application
│   ├── app.js             # Express app configuration
│   ├── config             # Configuration files
│   ├── routes             # Route definitions
│   ├── controllers        # Request handling logic
│   ├── services           # Business logic
│   ├── models             # Mongoose models
│   ├── middlewares        # Middleware functions
│   ├── validators         # Request validation logic
│   └── utils              # Utility functions
├── package.json           # NPM package configuration
├── .env                   # Environment variables
├── .gitignore             # Git ignore file
├── .eslintrc.js           # ESLint configuration
├── .prettierrc            # Prettier configuration
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites
- Node.js installed on your machine
- MongoDB installed and running on `localhost:27017`

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd labh-billing-express
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add the following:
   ```
   MONGODB_URI=mongodb://localhost:27017/labh_billing
   ```

### Running the Application
To start the application, run:
```
npm start
```

The server will start on `http://localhost:3000`.

### Initial Setup
After starting the application, you may want to run the initial setup scripts to create default data:

1. Create an admin user:
   ```
   npm run setup:admin
   ```

2. Create default settings:
   ```
   npm run setup:settings
   ```

3. Create initial tables:
   ```
   npm run setup:tables
   ```

### API Documentation
Refer to the individual route files in the `src/routes` directory for detailed API documentation.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License.