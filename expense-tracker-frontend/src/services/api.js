import axios from 'axios';

const API_BASE_URL = '/api/transactions';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const transactionAPI = {
  // GET all transactions
  getAllTransactions: () => api.get(''),
  
  // GET transaction by ID
  getTransactionById: (id) => api.get(`/${id}`),
  
  // POST new transaction
  createTransaction: (transaction) => api.post('/', transaction),
  
  // PUT update transaction
  updateTransaction: (id, transaction) => api.put(`/${id}`, transaction),

  // DELETE transaction
  deleteTransaction: (id) => api.delete(`/${id}`),
  
  // GET transactions by type
  getTransactionsByType: (type) => api.get(`/type/${type}`),
  
  // GET transactions by category
  getTransactionsByCategory: (category) => api.get(`/category/${category}`),
  
  // GET daily report
  getDailyReport: (date) => api.get(`/report/daily/${date}`),
  
  // GET monthly report
  getMonthlyReport: (year, month) => api.get(`/report/monthly/${year}/${month}`),
  
  // GET yearly report
  getYearlyReport: (year) => api.get(`/report/yearly/${year}`),
  
  // GET date range report
  getDateRangeReport: (startDate, endDate) => 
    api.get(`/report/range?startDate=${startDate}&endDate=${endDate}`),
  
  // GET income summary
  getIncomeSummary: () => api.get('/summary/income'),
  
  // GET expense summary
  getExpenseSummary: () => api.get('/summary/expense'),
  
  // GET balance
  getBalance: () => api.get('/balance'),
  
  // GET all categories
  getAllCategories: () => api.get('/categories'),
};

export default api;