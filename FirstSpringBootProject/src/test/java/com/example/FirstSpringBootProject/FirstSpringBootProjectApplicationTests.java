package com.example.FirstSpringBootProject;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class FirstSpringBootProjectApplicationTests {

	HelloController c = new HelloController();
	
	@Test
	void hello() {		
		assertEquals("Hello", c.Hello());
	}
	
	@Test
	void helloMsg() {
		assertEquals("Hello message from my first SpringBoot project", c.HelloMsg());
	}
}
