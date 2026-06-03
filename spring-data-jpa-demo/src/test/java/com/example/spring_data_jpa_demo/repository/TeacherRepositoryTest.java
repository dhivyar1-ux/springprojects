package com.example.spring_data_jpa_demo.repository;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.example.spring_data_jpa_demo.entity.Teacher;

@SpringBootTest
class TeacherRepositoryTest {

	@Autowired
	private TeacherRepository repository;
	
	@Test
	public void saveTeacher() {
		Teacher t = new Teacher("Meena","Durai");
		repository.save(t);
	}

}
