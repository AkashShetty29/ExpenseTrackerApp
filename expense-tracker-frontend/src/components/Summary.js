import React from 'react';
import { Card, Row, Col, Spinner } from 'react-bootstrap';

const Summary = ({ balance, totalIncome, totalExpense, loading }) => {
  if (loading) {
    return (
      <Row className="mb-4">
        <Col className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </Col>
      </Row>
    );
  }

  return (
    <Row className="mb-4">
      <Col md={4}>
        <Card bg="success" text="white" className="text-center h-100">
          <Card.Body>
            <Card.Title>Total Income</Card.Title>
            <Card.Text className="h4">
              ${totalIncome ? totalIncome.toFixed(2) : '0.00'}
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card bg="danger" text="white" className="text-center h-100">
          <Card.Body>
            <Card.Title>Total Expense</Card.Title>
            <Card.Text className="h4">
              ${totalExpense ? totalExpense.toFixed(2) : '0.00'}
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card 
          bg={balance >= 0 ? "info" : "warning"} 
          text="white" 
          className="text-center h-100"
        >
          <Card.Body>
            <Card.Title>Balance</Card.Title>
            <Card.Text className="h4">
              ${balance ? balance.toFixed(2) : '0.00'}
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Summary;