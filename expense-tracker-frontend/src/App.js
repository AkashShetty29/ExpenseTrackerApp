import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import Reports from './components/Reports';
import Summary from './components/Summary';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { transactionAPI } from './services/api';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const calculateTotals = useCallback((transactions) => {
    const income = transactions
      .filter(t => t.type === 'INCOME')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    const expense = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    setTotalIncome(income);
    setTotalExpense(expense);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [transactionsRes, balanceRes] = await Promise.all([
        transactionAPI.getAllTransactions(),
        transactionAPI.getBalance()
      ]);

      setTransactions(transactionsRes.data);
      setBalance(balanceRes.data);
      calculateTotals(transactionsRes.data);
      setError('');
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to connect to the server. Make sure the backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  }, [calculateTotals]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleTransactionAdded = async () => {
    await fetchData();
  };

  const handleTransactionDeleted = async (id) => {
    try {
      await transactionAPI.deleteTransaction(id);
      await fetchData();
    } catch (error) {
      console.error('Error deleting transaction:', error);
      setError('Failed to delete transaction.');
    }
  };

  return (
    <Router>
      <div className="App">
        <Navigation />
        <Container className="mt-4">
          {error && (
            <Alert variant="danger" className="mb-4">
              <Alert.Heading>Connection Error</Alert.Heading>
              {error}
              <hr />
              <div className="mb-0">
                Make sure:
                <ul className="mb-0 mt-2">
                  <li>Backend server is running on http://localhost:8080</li>
                  <li>MySQL database is running</li>
                  <li>CORS is properly configured</li>
                </ul>
              </div>
            </Alert>
          )}
          
          <Summary 
            balance={balance} 
            totalIncome={totalIncome} 
            totalExpense={totalExpense}
            loading={loading}
          />
          
          <Routes>
            <Route 
              path="/" 
              element={
                <TransactionList 
                  transactions={transactions} 
                  onTransactionDeleted={handleTransactionDeleted}
                  loading={loading}
                />
              } 
            />
            <Route 
              path="/add" 
              element={
                <Row>
                  <Col md={8} className="mx-auto">
                    <AddTransaction onTransactionAdded={handleTransactionAdded} />
                  </Col>
                </Row>
              } 
            />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />


            <Route path="/edit/:id" element={
              <Row>
                <Col md={8} className="mx-auto">
                  <AddTransaction onTransactionAdded={handleTransactionAdded} />
                </Col>
              </Row>
            } />

          </Routes>
        </Container>
      </div>
    </Router>
  );
}

export default App;