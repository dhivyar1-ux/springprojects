package com.example.FirstSpringBootProject;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class HelloController {
	@RequestMapping("/hello")
	public String Hello() {
		return "Hello";
	}
	@RequestMapping("/hellomsg")
	public String HelloMsg() {
		return "Hello message from my first SpringBoot project";
	}
}
