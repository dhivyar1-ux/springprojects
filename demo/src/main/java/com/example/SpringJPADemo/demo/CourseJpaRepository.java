package com.example.SpringJPADemo.demo;

import org.springframework.stereotype.Repository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
@Transactional
public class CourseJpaRepository {
	@PersistenceContext
	private EntityManager entityManager;

	public void insertthruquery(Course course) {
		entityManager.merge(course);
	}

	public Course findById(long id){
		return entityManager.find(Course.class, id);
	}

	public void deletetthruquery(long id) {
		Course course = entityManager.find(Course.class, id);					
		entityManager.remove(course);
	}

}
