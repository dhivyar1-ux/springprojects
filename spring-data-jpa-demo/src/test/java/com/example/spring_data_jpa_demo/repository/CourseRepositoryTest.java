package com.example.spring_data_jpa_demo.repository;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import com.example.spring_data_jpa_demo.entity.Course;
import com.example.spring_data_jpa_demo.entity.Guardian;
import com.example.spring_data_jpa_demo.entity.Student;
import com.example.spring_data_jpa_demo.entity.Teacher;

@SpringBootTest
class CourseRepositoryTest {
	@Autowired
	private CourseRepository repository;

	@Test
	public void printCourse() {
		List<Course> courses = repository.findAll();
		courses.forEach(System.out::println);
	}
	
	@Test
	public void saveCourseWithTeacher() {
		Teacher t = new Teacher("Priya","Menon");
		Course course = new Course ("DataAnalytics",10,t);
		repository.save(course);
	}
	
	@Test
	public void updateCourseWithTeacher() {
		repository.updateTeacherByCourseId(4L,3L);
		repository.updateTeacherByCourseId(4L,4L);
	}
	
	@Test
	public void saveCourseWithStudentAndTeacher() {
		Guardian guardian = new Guardian("Ria","Thomas","ria@gmail.com");
		Student student = new Student("Hari","Prasad","hari@gmail.com",guardian);
		
		Teacher teacher = new Teacher("Mary","Matilda");
		Course course = new Course("PowerBI",12,teacher);
		
		course.addStudents(student);
		repository.save(course);
	}
	
	@Test
	public void findAllPagination() {
		Pageable firstPage = PageRequest.of(0,4);
		
		Pageable secondPage = PageRequest.of(1,2);
		
		List<Course> courses = repository.findAll(firstPage).getContent();
		Long totalElements = repository.findAll(firstPage).getTotalElements();
		int totalPages = repository.findAll(firstPage).getTotalPages();

		System.out.println("totalPages = " + totalPages);
		System.out.println("totalElements = " + totalElements);	
		System.out.println("courses + " + courses);

	}

	//create custom method for sorting

	@Test
	public void findAllSorting() {
		Pageable sortByTitle = PageRequest.of(0,3,Sort.by("title"));
		Pageable sortByCreditDesc = PageRequest.of(0,2,Sort.by("credit").descending());
		Pageable sortByTitleAndCreditDesc = PageRequest.of(0,2,Sort.by("title").descending().and(Sort.by("credit")));

		List<Course> courses = repository.findAll(sortByCreditDesc).getContent();

		courses.forEach(System.out::println);
	}
	
	@Test
	public void printfindByTitleContaining() {
		Pageable firstPageTenRecords = PageRequest.of(0,10);
		List<Course> courses = repository.findByTitleContaining("D",firstPageTenRecords).getContent();

		courses.forEach(System.out::println);
	}

}
