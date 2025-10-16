package com.akash.dynamix.controller;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.akash.dynamix.entity.Transaction;
import com.akash.dynamix.model.TransactionType;
import com.akash.dynamix.services.Services;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionController {
	
	@Autowired
	private Services transactionService;
	
	//All transaction Display
	@GetMapping
	public ResponseEntity<List<Transaction>> getAllTransactions() {
        try {
            List<Transaction> transactions = transactionService.getAllTransactions();
            return new ResponseEntity<>(transactions, HttpStatus.OK);
        } catch (Exception e) {
        	// TODO: handle exception
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
	
	//Creating new Transaction
	@PostMapping("/")
	public ResponseEntity<Transaction> createTransaction(@Valid @RequestBody Transaction transaction){
		try {
			Transaction savedTransaction = transactionService.saveTransaction(transaction);
			return new ResponseEntity<Transaction>(savedTransaction, HttpStatus.CREATED);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	//Displaying Transaction Based on ID
	@GetMapping("/{id}")
	public ResponseEntity<Transaction> getTransactionById(@PathVariable("id") Long id){
		try {
			Transaction transactionById = transactionService.getTransactionById(id);
			if(transactionById != null) {
				return new ResponseEntity<>(transactionById, HttpStatus.OK);
			}
			else {
				return new ResponseEntity<>(HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	//Update the transaction based on ID
	@PutMapping("/{id}")
	public ResponseEntity<Transaction> updateTransaction(@PathVariable("id") Long id, @Valid @RequestBody Transaction transactionDetails){
		try {
			Transaction transactionById = transactionService.getTransactionById(id);
			if(transactionById != null) {
				transactionById.setDescription(transactionDetails.getDescription());
				transactionById.setAmount(transactionDetails.getAmount());
				transactionById.setDate(transactionDetails.getDate());
				transactionById.setCategory(transactionDetails.getCategory());
				transactionById.setType(transactionDetails.getType());
				
				Transaction updatedTransaction = transactionService.saveTransaction(transactionById);
				
				return new ResponseEntity<>(updatedTransaction, HttpStatus.OK);
			}
			else {
				return new ResponseEntity<>(HttpStatus.NOT_FOUND);
			}
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}

	}
	
	//Deleting Transaction Based on Id
	@DeleteMapping("/{id}")
	public ResponseEntity<HttpStatus> deleteTransactionById(@PathVariable("id") Long id){
		try {
			transactionService.deleteTransaction(id);
			return new ResponseEntity<>(HttpStatus.NO_CONTENT);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
	
	
	//Displaying Transaction By Type
	@GetMapping("/type/{type}")
	public ResponseEntity<List<Transaction>> getTransactionByType(@PathVariable("type") TransactionType type){
		try {
			List<Transaction> transactionByType = transactionService.getTransactionsByType(type);
			return new ResponseEntity<>(transactionByType, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
		
	}
	
	//Displaying Transaction By category
	@GetMapping("/category/{category}")
	public ResponseEntity<List<Transaction>> getTransactionByCategory(@PathVariable("category") String category){
		try {
			List<Transaction> transactionByCategory = transactionService.getTransactionsByCategory(category);
			return new ResponseEntity<>(transactionByCategory, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
		
	}
	

    // Displaying daily report
    @GetMapping("/report/daily/{date}")
    public ResponseEntity<List<Transaction>> getDailyReport(@PathVariable("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        try {
            List<Transaction> dailyReport = transactionService.getDailyReport(date);
            return new ResponseEntity<>(dailyReport, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Displaying monthly report
    @GetMapping("/report/monthly/{year}/{month}")
    public ResponseEntity<List<Transaction>> getMonthlyReport(@PathVariable("year") int year, @PathVariable("month") int month) {
        try {
            List<Transaction> monthlyReport = transactionService.getMonthlyReport(year, month);
            return new ResponseEntity<>(monthlyReport, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Displaying yearly report
    @GetMapping("/report/yearly/{year}")
    public ResponseEntity<List<Transaction>> getYearlyReport(@PathVariable("year") int year) {
        try {
            List<Transaction> yearlyReport = transactionService.getYearlyReport(year);
            return new ResponseEntity<>(yearlyReport, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Displaying income summary by category
    @GetMapping("/summary/income")
    public ResponseEntity<Map<String, BigDecimal>> getIncomeSummary() {
        try {
            Map<String, BigDecimal> incomeSummary = transactionService.getCategoryWiseSummary(TransactionType.INCOME);
            return new ResponseEntity<>(incomeSummary, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Displaying expense summary by category
    @GetMapping("/summary/expense")
    public ResponseEntity<Map<String, BigDecimal>> getExpenseSummary() {
        try {
            Map<String, BigDecimal> expenseSummary = transactionService.getCategoryWiseSummary(TransactionType.EXPENSE);
            return new ResponseEntity<>(expenseSummary, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Display balance
    @GetMapping("/balance")
    public ResponseEntity<BigDecimal> getBalance() {
        try {
            BigDecimal balance = transactionService.getBalance();
            return new ResponseEntity<>(balance, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
	
    //Displaying all Category
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategory(){
    	try {
    		List<String>  getAllCategory = transactionService.getAllCategories();
    		return new ResponseEntity<>(getAllCategory, HttpStatus.OK);
		} catch (Exception e) {
			// TODO: handle exception
			return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
		}
    	
    }
    
    // Get transactions by date range
    @GetMapping("/report/range")
    public ResponseEntity<List<Transaction>> getTransactionsByDateRange(
            @RequestParam("startDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam("endDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            List<Transaction> transactionsInDateRange = transactionService.getTransactionsByDateRange(startDate, endDate);
            return new ResponseEntity<>(transactionsInDateRange, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
}
