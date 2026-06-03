package com.example.spring_data_jpa_demo.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_data_jpa_demo.entity.Course;
import com.example.spring_data_jpa_demo.entity.CourseMaterial;
import com.example.spring_data_jpa_demo.entity.Teacher;

@SpringBootTest
class CourseMaterialRepositoryTest {

	@Autowired
	private CourseMaterialRepository repository;
	
	@Test
	public void saveCourseMaterial() {
		Teacher t = new Teacher("Meena","Durai");
		Course c = new Course("AI",10,t);
		CourseMaterial cm = new CourseMaterial("www.referaidoc.com",c);
		repository.save(cm);
	}

}
