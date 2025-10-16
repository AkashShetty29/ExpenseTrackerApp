package com.akash.dynamix;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories("com.akash.dynamix.repository")
@EntityScan("com.akash.dynamix.entity")
public class ExpenseTracker1Application {

	public static void main(String[] args) {
		SpringApplication.run(ExpenseTracker1Application.class, args);
	}

}
