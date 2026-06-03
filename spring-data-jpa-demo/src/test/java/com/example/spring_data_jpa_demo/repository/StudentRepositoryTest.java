package com.example.spring_data_jpa_demo.repository;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_data_jpa_demo.entity.Guardian;
import com.example.spring_data_jpa_demo.entity.Student;

@SpringBootTest
class StudentRepositoryTest {

	@Autowired
	private StudentRepository studentRepository;

/*	@Test
	public void saveStudent() {
		Student s = new Student("ramesh","aravind","ramesh@gmail.com","veni","veni@gmail.com","9876543210");
		studentRepository.save(s);	
	}*/

	@Test
	public void saveStudentWithGuardian() {
		//Guardian g = new Guardian("ccc","cccc@gmail.com","9876543210");
		//Student s = new Student("aaa","bbb","aaa@gmail.com",g);
		Guardian g = new Guardian("veni","veni@gmail.com","9876543210");
		Student s = new Student("ramesh","aravind","ramesh@gmail.com",g);
		studentRepository.save(s);	
	}
	
	@Test
	public void printAllStudent() {
		List<Student> studentList = studentRepository.findAll();	
		studentList.forEach(System.out::println);
	}
	
	@Test
	public void printStudentById() {
		Long id = 1L;
		System.out.println("Student =" + studentRepository.findById(id));
	}
	
	@Test
	public void printStudentByFirstName() {
		List<Student> s = studentRepository.findByFirstName("aaa");	
		s.forEach(System.out::println);
	}

	@Test
	public void printStudentByFirstNameContaining() {
		List<Student> s = studentRepository.findByFirstNameContaining("aa");	
		s.forEach(System.out::println);
	}
	
	@Test
	public void printStudentBasedOnGuardianName() {
		List<Student> s = studentRepository.findByGuardianName("veni");	
		s.forEach(System.out::println);
	}

	@Test
	public void printgetStudentByEmailAddress() {
		Student s = studentRepository.getStudentByEmailAddress("aaa@gmail.com");	
		System.out.println("Student =" + s);
	}
	
	@Test
	public void printgetStudentFirstNameByEmailAddress() {
		String firstName = studentRepository.getStudentFirstNameByEmailAddress("ramesh@gmail.com");	
		System.out.println("student firstName = " + firstName);
	}

	@Test
	public void printgetStudentByEmailAddressNative() {
		Student s = studentRepository.getStudentByEmailAddressNative("ramesh@gmail.com");	
		System.out.println("Student =" + s);
	}
	
	@Test
	public void printgetStudentByEmailAddressNativeNamedParam() {
		Student s = studentRepository.getStudentByEmailAddressNativeNamedParam("aaa@gmail.com");	
		System.out.println("Student =" + s);
	}

	@Test
	public void updateStudentNameByEmailIdTest() {
		studentRepository.updateStudentNameByEmailId("Ramesh","ramesh@gmail.com");
		
	}

}
