import React from 'react';
import { Table, Button, Badge, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const TransactionList = ({ transactions, onTransactionDeleted, loading }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await onTransactionDeleted(id);
      } catch (error) {
        console.error('Error deleting transaction:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <Alert variant="info">
        <Alert.Heading>No Transactions Found</Alert.Heading>
        <p>Start by adding your first transaction using the "Add Transaction" button.</p>
      </Alert>
    );
  }

  return (
    <div>
      <h2>Transaction History</h2>
      <div className="table-responsive">
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(transaction => (
              <tr key={transaction.id}>
                <td>{formatDate(transaction.date)}</td>
                <td>{transaction.description}</td>
                <td>
                  <Badge bg="secondary">{transaction.category}</Badge>
                </td>
                <td>
                  <Badge bg={transaction.type === 'INCOME' ? 'success' : 'danger'}>
                    {transaction.type}
                  </Badge>
                </td>
                <td className={transaction.type === 'INCOME' ? 'text-success' : 'text-danger'}>
                  <strong>
                    {transaction.type === 'INCOME' ? '+' : '-'}${transaction.amount}
                  </strong>
                </td>
                <td>
                  <Link to={`/edit/${transaction.id}`}>
                    <Button variant="outline-primary" size="sm" className="me-2">
                      Edit
                    </Button>
                  </Link>
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => handleDelete(transaction.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default TransactionList;