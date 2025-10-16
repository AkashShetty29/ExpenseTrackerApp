# 💰 Expense Tracker

A comprehensive expense tracking system built with Spring Boot backend and React frontend for managing personal finances.

## Project Structure

## Features

### Backend (Spring Boot)
- Transaction management (Income & Expenses)
- Category-based organization
- Financial reporting system
- RESTful APIs
- MySQL database

### Frontend (React)
- Transaction browsing and management
- Financial dashboard
- Advanced reporting with charts
- Responsive design

## Technologies Used

### Backend
- Java Spring Boot
- Spring Data JPA
- MySQL Database
- Maven

### Frontend
- React.js
- React Router
- Axios for API calls
- Bootstrap CSS
- Recharts for data visualization

## Setup Instructions

### Backend Setup
1. Navigate to `backend/` folder
2. Configure database in `application.properties`
3. Run: `mvn spring-boot:run`

### Frontend Setup
1. Navigate to `frontend/` folder
2. Install dependencies: `npm install`
3. Start development server: `npm start`

## API Endpoints
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/{id}` - Update transaction
- `DELETE /api/transactions/{id}` - Delete transaction
- `GET /api/transactions/report/monthly/{year}/{month}` - Monthly report
- `GET /api/transactions/balance` - Get current balance

## Contributors
AKASH B SHETTY