package com.example.SimpleHello;

import org.springframework.stereotype.Service;

@Service
public class GreetService {
	public String greet() {
		return "Hello Spring";
	}

}
