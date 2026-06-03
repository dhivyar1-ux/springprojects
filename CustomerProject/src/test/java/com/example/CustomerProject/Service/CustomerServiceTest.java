package com.example.CustomerProject.Service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;

import com.example.CustomerProject.Entity.Customer;
import com.example.CustomerProject.Repository.CustomerRepo;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

	@Mock
	private CustomerRepo repo;
	
	@InjectMocks
	private CustomerService serv;
	
	@Test
	void shouldReturnCustomerWhenIdExists() {
		// Arrange
        Customer customer = new Customer("Dhivya", "dhivya@gmail.com","89778787878");
        
        Mockito.when(repo.findById(1L))
               .thenReturn(Optional.empty());

        // Act
        Customer result = serv.getCustomerById(1L);

        // Assert
        assertEquals("Dhivya", result.getName());
        assertEquals("dhivya@gmail.com", result.getEmail());

        // Verify interaction
        Mockito.verify(repo).findById(1L);
	}
	
	@Test
    void shouldThrowExceptionWhenCustomerNotFound() {
        // Arrange
        Mockito.when(repo.findById(99L))
               .thenReturn(Optional.empty());

        // Act & Assert
        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> serv.getCustomerById(99L)
        );

        assertEquals("Customer not found", exception.getMessage());

        // Verify
        Mockito.verify(repo).findById(99L);
    }

}
