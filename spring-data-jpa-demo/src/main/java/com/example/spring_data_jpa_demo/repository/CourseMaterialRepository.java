package com.example.spring_data_jpa_demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.spring_data_jpa_demo.entity.CourseMaterial;

public interface CourseMaterialRepository extends JpaRepository<CourseMaterial, Long>{

}
