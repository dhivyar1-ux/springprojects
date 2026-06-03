package com.example.CustomerProject.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.CustomerProject.Entity.Customer;

@Repository
public interface CustomerRepo extends JpaRepository<Customer,Long> {
}
