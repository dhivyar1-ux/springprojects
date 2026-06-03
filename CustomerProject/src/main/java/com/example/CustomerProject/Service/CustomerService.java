package com.example.CustomerProject.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.CustomerProject.Entity.Customer;
import com.example.CustomerProject.Repository.CustomerRepo;

@Service
public class CustomerService {
	@Autowired
	private CustomerRepo customerRepo;

	public Customer postCustomer(Customer customer) {
		return customerRepo.save(customer);
	}

	public List<Customer> getAllCustomers() {
		return customerRepo.findAll();
	}
	
	public Customer getCustomerById(Long id) {
		return customerRepo.findById(id).orElseThrow(() -> new RuntimeException("Customer not found"));
	}
	
	
}
