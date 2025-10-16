package com.akash.dynamix.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.akash.dynamix.entity.Transaction;
import com.akash.dynamix.model.TransactionType;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long>{
	
    // Find transactions by type (INCOME/EXPENSE)
    List<Transaction> findByType(TransactionType type);
    
    // Find transactions by category
    List<Transaction> findByCategory(String category);
    
    // Find transactions between dates
    List<Transaction> findByDateBetween(LocalDate startDate, LocalDate endDate);
    
    // Find transactions by month and year
    @Query("SELECT t FROM Transaction t WHERE YEAR(t.date) = :year AND MONTH(t.date) = :month")
    List<Transaction> findByMonth(@Param("year") int year, @Param("month") int month);
    
    // Find transactions by year
    @Query("SELECT t FROM Transaction t WHERE YEAR(t.date) = :year")
    List<Transaction> findByYear(@Param("year") int year);
    
    // Find distinct categories
    @Query("SELECT DISTINCT t.category FROM Transaction t")
    List<String> findDistinctCategories();
    
    // Find transactions by date
    List<Transaction> findByDate(LocalDate date);

}
