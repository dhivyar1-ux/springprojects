package com.dura;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloWorldController {
 
 @GetMapping(path="/")
 public String sayHello() {
  return "Hello!! from Duratech";
 }

 @GetMapping(path="/welcome")
 public String sayHello1() {
  return "Hello!! from Coimbatore";
 }
 
}

