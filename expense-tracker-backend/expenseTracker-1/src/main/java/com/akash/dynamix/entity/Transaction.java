package com.akash.dynamix.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.akash.dynamix.model.TransactionType;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "transactions")
public class Transaction {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@NotBlank(message = "Description is required")
	private String description;
	
	@NotNull(message = "Amount is required")
	private BigDecimal amount;
	
	@NotNull(message = "Date is required")
	private LocalDate date;
	
	@NotBlank(message = "Category is required")
	private String category;
	
	@Enumerated(EnumType.STRING)
	@NotNull(message = "Type is required")
	private TransactionType type;
	
	//Constructors
	public Transaction() {
		
	}

	public Transaction(String description, BigDecimal amount, LocalDate date, String category, TransactionType type) {
		super();
		this.description = description;
		this.amount = amount;
		this.date = date;
		this.category = category;
		this.type = type;
	}

	public Long getId() {
		return id;
	}
	
	public void setId(Long id) {
		this.id = id;
	}

	
	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	
	public BigDecimal getAmount() {
		return amount;
	}

	public void setAmount(BigDecimal amount) {
		this.amount = amount;
	}

	
	public LocalDate getDate() {
		return date;
	}

	public void setDate(LocalDate date) {
		this.date = date;
	}

	
	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	
	public TransactionType getType() {
		return type;
	}

	public void setType(TransactionType type) {
		this.type = type;
	}

	@Override
	public String toString() {
		return "Transaction [id=" + id + ", description=" + description + ", amount=" + amount + ", date=" + date
				+ ", category=" + category + ", type=" + type + "]";
	}
	
	
}
