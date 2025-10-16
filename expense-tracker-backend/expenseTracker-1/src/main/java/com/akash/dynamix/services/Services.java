package com.akash.dynamix.services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import com.akash.dynamix.entity.Transaction;
import com.akash.dynamix.model.TransactionType;

public interface Services {

    // CRUD Operations
    List<Transaction> getAllTransactions();
    Transaction saveTransaction(Transaction transaction);
    Transaction getTransactionById(Long id);
    void deleteTransaction(Long id);
    
    // Filter Operations
    List<Transaction> getTransactionsByType(TransactionType type);
    List<Transaction> getTransactionsByCategory(String category);
    List<Transaction> getTransactionsByDateRange(LocalDate startDate, LocalDate endDate);
    
    // Report Operations
    List<Transaction> getDailyReport(LocalDate date);
    List<Transaction> getMonthlyReport(int year, int month);
    List<Transaction> getYearlyReport(int year);
    
    // Summary Operations
    Map<String, BigDecimal> getCategoryWiseSummary(TransactionType type);
    BigDecimal getTotalIncome();
    BigDecimal getTotalExpense();
    BigDecimal getBalance();
    
    // Utility Operations
    List<String> getAllCategories();
    
}
