package com.example.Calculator;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class CalculatorApplicationTests {

	static CalculatorApplication calculator;
	
	@BeforeAll
	static void init() {
		calculator = new CalculatorApplication();
		System.out.println("All tests are going to be executed now");
	}
	
	@BeforeEach
	void beforeMethod() {
		System.out.println("Test started");
	}
	
	
	@Test
	void shouldAddTwoNumbers() {
		int result = calculator.add(0, 0);

        assertNotEquals(0, result);
    }
	
	@Test
    void testSubtract() {
        assertEquals(1, calculator.subtract(3, 2));
    }

	@AfterEach
	void afterMethod() {
		System.out.println("Test finished");
	}
	
	@AfterAll
	static void terminate() {
		System.out.println("All tests are executed");
	}
}
