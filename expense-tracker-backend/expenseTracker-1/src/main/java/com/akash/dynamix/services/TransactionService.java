package com.akash.dynamix.services;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.akash.dynamix.entity.Transaction;
import com.akash.dynamix.model.TransactionType;
import com.akash.dynamix.repository.TransactionRepository;

@Service
public class TransactionService implements Services{
	
    @Autowired
    private TransactionRepository transactionRepository;
    
    //CRUD
    
    @Override
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
    
    @Override
    public Transaction saveTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }
    
    @Override
    public Transaction getTransactionById(Long id) {
        return transactionRepository.findById(id).orElse(null);
    }
    
    @Override
    public void deleteTransaction(Long id) {
        transactionRepository.deleteById(id);
    }
    
    //Filter
    
    @Override
    public List<Transaction> getTransactionsByType(TransactionType type) {
        return transactionRepository.findByType(type);
    }
    
    @Override
    public List<Transaction> getTransactionsByCategory(String category) {
        return transactionRepository.findByCategory(category);
    }
    
    @Override
    public List<Transaction> getTransactionsByDateRange(LocalDate startDate, LocalDate endDate) {
        return transactionRepository.findByDateBetween(startDate, endDate);
    }
    
    //Report
    
    @Override
    public List<Transaction> getDailyReport(LocalDate date) {
        return transactionRepository.findByDate(date);
    }
    
    @Override
    public List<Transaction> getMonthlyReport(int year, int month) {
        return transactionRepository.findByMonth(year, month);
    }
    
    @Override
    public List<Transaction> getYearlyReport(int year) {
        return transactionRepository.findByYear(year);
    }
    
    //Summary
    
    @Override
    public Map<String, BigDecimal> getCategoryWiseSummary(TransactionType type) {
        List<Transaction> transactions = transactionRepository.findByType(type);
        return transactions.stream()
                .collect(Collectors.groupingBy(
                        Transaction::getCategory,
                        Collectors.reducing(BigDecimal.ZERO, Transaction::getAmount, BigDecimal::add)
                ));
    }
    
    @Override
    public BigDecimal getTotalIncome() {
        List<Transaction> incomeTransactions = transactionRepository.findByType(TransactionType.INCOME);
        return incomeTransactions.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
    
    @Override
    public BigDecimal getTotalExpense() {
        List<Transaction> expenseTransactions = transactionRepository.findByType(TransactionType.EXPENSE);
        return expenseTransactions.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
    
    @Override
    public BigDecimal getBalance() {
        return getTotalIncome().subtract(getTotalExpense());
    }
    
    //Utility
    
    @Override
    public List<String> getAllCategories() {
        return transactionRepository.findDistinctCategories();
    }
    

}
