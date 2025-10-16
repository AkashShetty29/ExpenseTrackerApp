import React, { useState, useEffect, useCallback } from 'react';
import { Form, Row, Col, Table, Card, Tabs, Tab, Spinner } from 'react-bootstrap';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { transactionAPI } from '../services/api';

const Reports = () => {
  const [reportType, setReportType] = useState('monthly');
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [transactions, setTransactions] = useState([]);
  const [incomeSummary, setIncomeSummary] = useState([]);
  const [expenseSummary, setExpenseSummary] = useState([]);
  const [loading, setLoading] = useState(false);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1919', '#19FF7F', '#1975FF'];

  const fetchReport = useCallback(async () => {
    setLoading(true);
    try {
      let response;
      if (reportType === 'daily') {
        response = await transactionAPI.getDailyReport(date);
      } else if (reportType === 'monthly') {
        response = await transactionAPI.getMonthlyReport(year, month);
      } else if (reportType === 'yearly') {
        response = await transactionAPI.getYearlyReport(year);
      } else if (reportType === 'range') {
        response = await transactionAPI.getDateRangeReport(startDate, endDate);
      }
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  }, [reportType, year, month, date, startDate, endDate]);

  const fetchSummaries = useCallback(async () => {
    try {
      const incomeResponse = await transactionAPI.getIncomeSummary();
      const expenseResponse = await transactionAPI.getExpenseSummary();
      
      const incomeData = Object.entries(incomeResponse.data).map(([name, value]) => ({ name, value }));
      const expenseData = Object.entries(expenseResponse.data).map(([name, value]) => ({ name, value }));
      
      setIncomeSummary(incomeData);
      setExpenseSummary(expenseData);
    } catch (error) {
      console.error('Error fetching summaries:', error);
    }
  }, []);

  useEffect(() => {
    fetchReport();
    fetchSummaries();
  }, [fetchReport, fetchSummaries]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getTotalAmount = (transactions) => {
    return transactions.reduce((total, transaction) => {
      const amount = parseFloat(transaction.amount);
      return transaction.type === 'INCOME' ? total + amount : total - amount;
    }, 0);
  };

  return (
    <div>
      <h2>Reports & Analytics</h2>
      
      <Card className="mb-4">
        <Card.Body>
          <Form>
            <Row>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Report Type</Form.Label>
                  <Form.Select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                  >
                    <option value="daily">Daily</option>
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="range">Date Range</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              
              {reportType === 'daily' && (
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </Form.Group>
                </Col>
              )}
              
              {reportType === 'monthly' && (
                <>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Year</Form.Label>
                      <Form.Control
                        type="number"
                        value={year}
                        onChange={(e) => setYear(parseInt(e.target.value))}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Month</Form.Label>
                      <Form.Control
                        as="select"
                        value={month}
                        onChange={(e) => setMonth(parseInt(e.target.value))}
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                          <option key={m} value={m}>
                            {new Date(2000, m - 1).toLocaleString('default', { month: 'long' })}
                          </option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                </>
              )}
              
              {reportType === 'yearly' && (
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Year</Form.Label>
                    <Form.Control
                      type="number"
                      value={year}
                      onChange={(e) => setYear(parseInt(e.target.value))}
                    />
                  </Form.Group>
                </Col>
              )}
              
              {reportType === 'range' && (
                <>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Start Date</Form.Label>
                      <Form.Control
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>End Date</Form.Label>
                      <Form.Control
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </>
              )}
            </Row>
          </Form>
        </Card.Body>
      </Card>

      <Tabs defaultActiveKey="charts" className="mb-3">
        <Tab eventKey="charts" title="Charts">
          <Row>
            <Col md={6}>
              <Card>
                <Card.Body>
                  <Card.Title>Income by Category</Card.Title>
                  {incomeSummary.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={incomeSummary}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {incomeSummary.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted">No income data available</p>
                  )}
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card>
                <Card.Body>
                  <Card.Title>Expenses by Category</Card.Title>
                  {expenseSummary.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={expenseSummary}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                        <Legend />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted">No expense data available</p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Tab>
        
        <Tab eventKey="transactions" title="Transaction Details">
          <Card>
            <Card.Body>
              <Card.Title>
                Transactions 
                {transactions.length > 0 && (
                  <span className="float-end">
                    Total: ${getTotalAmount(transactions).toFixed(2)}
                  </span>
                )}
              </Card.Title>
              
              {loading ? (
                <div className="text-center">
                  <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                </div>
              ) : transactions.length > 0 ? (
                <div className="table-responsive">
                  <Table striped bordered hover>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Type</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map(transaction => (
                        <tr key={transaction.id}>
                          <td>{formatDate(transaction.date)}</td>
                          <td>{transaction.description}</td>
                          <td>{transaction.category}</td>
                          <td>
                            <span className={`badge ${transaction.type === 'INCOME' ? 'bg-success' : 'bg-danger'}`}>
                              {transaction.type}
                            </span>
                          </td>
                          <td className={transaction.type === 'INCOME' ? 'text-success' : 'text-danger'}>
                            <strong>
                              {transaction.type === 'INCOME' ? '+' : '-'}${transaction.amount}
                            </strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ) : (
                <p className="text-center text-muted">No transactions found for the selected period.</p>
              )}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
};

export default Reports;