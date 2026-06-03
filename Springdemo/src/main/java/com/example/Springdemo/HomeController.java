package com.example.Springdemo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(name = "Book Management", description = "Operations related to books in the library")
public class HomeController {
    @GetMapping("/book")
    public String book() {
        return "Welcome to First Spring Boot Application!";
    }
}
