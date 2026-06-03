package com.example.spring_data_jpa_demo.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import com.example.spring_data_jpa_demo.entity.Course;

import jakarta.transaction.Transactional;

public interface CourseRepository extends JpaRepository<Course, Long>{
	@Modifying
	@Transactional
	@Query(
		value = "update course set teacher_id = ?1 where course_id = ?2",
		nativeQuery = true
	)
	int updateTeacherByCourseId(Long teacherId, Long courseId);
	
	Page<Course> findByTitleContaining(String title, Pageable pageable); 
}
