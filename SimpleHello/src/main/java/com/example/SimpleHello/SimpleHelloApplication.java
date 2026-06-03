package com.example.SimpleHello;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SimpleHelloApplication implements CommandLineRunner{

	@Autowired
	public GreetService gservice;
	
	public static void main(String[] args) {
		SpringApplication.run(SimpleHelloApplication.class, args);
	}

	@Override
	public void run(String... args) throws Exception {
		// TODO Auto-generated method stub
		System.out.println(gservice.greet());
	}
	
	
}
