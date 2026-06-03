package com.example.SpringJPADemo.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication implements CommandLineRunner {

	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}
	@Autowired
	private CourseSpringDataJpaRepository repository;
	//private CourseJpaRepository repository;
	//private CourseJdbcRepository repository;

	public void run(String... args) throws Exception {
			//repository.insert();	
			//repository.insertthruquery(new Course(1L,"Tell me your dreams","Sidney Sheldon"));
			//repository.deletetthruquery(1);
			//System.out.println(repository.findById(1));	
		
		repository.save(new Course(1L,"Harry Potter","J.K.Rowling"));	
		repository.save(new Course(2L,"Tell me your dreams","Sidney Sheldon"));

		//repository.deleteById(1L);

		System.out.println(repository.findById(2L));	
		System.out.println(repository.findAll());
		System.out.println(repository.count());
		System.out.println(repository.findByAuthor("J.K.Rowling"));
		System.out.println(repository.findByName("Tell me your dreams"));

	}
	
}
