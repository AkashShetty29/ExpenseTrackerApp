
import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Row, Col, Card, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { transactionAPI } from '../services/api';

const AddTransaction = ({ onTransactionAdded }) => {
  const { id } = useParams(); // Get the id from the URL if editing
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: '',
    type: 'EXPENSE'
  });
  const [categories, setCategories] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fetching, setFetching] = useState(isEdit); // Only fetching if in edit mode

  useEffect(() => {
    fetchCategories();

    if (isEdit) {
      fetchTransaction();
    }
  }, [isEdit, id]);

  const fetchCategories = async () => {
    try {
      const response = await transactionAPI.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchTransaction = async () => {
    try {
      const response = await transactionAPI.getTransactionById(id);
      const transaction = response.data;
      setFormData({
        description: transaction.description,
        amount: transaction.amount.toString(),
        date: transaction.date,
        category: transaction.category,
        type: transaction.type
      });
    } catch (error) {
      console.error('Error fetching transaction:', error);
      setError('Failed to fetch transaction data.');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    try {
      if (isEdit) {
        await transactionAPI.updateTransaction(id, transaction);
        setShowAlert(true);
        setTimeout(() => {
          navigate('/'); // Redirect to home after update
        }, 1000);
      } else {
        await transactionAPI.createTransaction(transaction);
        setShowAlert(true);
        setFormData({
          description: '',
          amount: '',
          date: new Date().toISOString().split('T')[0],
          category: '',
          type: 'EXPENSE'
        });
        setTimeout(() => setShowAlert(false), 3000);
      }
      onTransactionAdded();
    } catch (error) {
      console.error('Error saving transaction:', error);
      setError(`Failed to ${isEdit ? 'update' : 'add'} transaction. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const commonCategories = ['Food', 'Rent', 'Salary', 'Entertainment', 'Transportation', 'Healthcare', 'Utilities', 'Shopping'];

  if (fetching) {
    return (
      <Card>
        <Card.Body className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p>Loading transaction data...</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Body>
        <Card.Title>{isEdit ? 'Edit Transaction' : 'Add New Transaction'}</Card.Title>
        
        {showAlert && (
          <Alert variant="success">
            Transaction {isEdit ? 'updated' : 'added'} successfully!
          </Alert>
        )}
        
        {error && (
          <Alert variant="danger">
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Description *</Form.Label>
                <Form.Control
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="Enter transaction description"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Amount *</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  placeholder="0.00"
                />
              </Form.Group>
            </Col>
          </Row>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Date *</Form.Label>
                <Form.Control
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Category *</Form.Label>
                <Form.Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  {commonCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option disabled>─── Custom Categories ───</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          
          <Form.Group className="mb-3">
            <Form.Label>Type *</Form.Label>
            <div>
              <Form.Check
                inline
                type="radio"
                label="Income"
                name="type"
                value="INCOME"
                checked={formData.type === 'INCOME'}
                onChange={handleChange}
              />
              <Form.Check
                inline
                type="radio"
                label="Expense"
                name="type"
                value="EXPENSE"
                checked={formData.type === 'EXPENSE'}
                onChange={handleChange}
              />
            </div>
          </Form.Group>
          
          <Button 
            variant="primary" 
            type="submit" 
            disabled={loading}
            className="w-100"
          >
            {loading ? (isEdit ? 'Updating...' : 'Adding...') : (isEdit ? 'Update Transaction' : 'Add Transaction')}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddTransaction;