package com.example.CustomerProject.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.CustomerProject.Entity.Customer;
import com.example.CustomerProject.Service.CustomerService;

@RestController
@CrossOrigin("*")
@RequestMapping("/customer")
public class CustomerController {
	@Autowired
	private CustomerService customerServ;

	@PostMapping
	public Customer postCustomer(@RequestBody Customer customer) {
		return customerServ.postCustomer (customer);
	}

	@GetMapping
	public List<Customer> getAllCustomers() {
		return customerServ.getAllCustomers ();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {
		Customer customer = customerServ.getCustomerById(id);
		if (customer == null)
			return ResponseEntity.notFound().build();
		return ResponseEntity.ok(customer);
	}
}
