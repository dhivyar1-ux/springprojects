package com.example.spring_data_jpa_demo.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.SequenceGenerator;

@Entity
public class CourseMaterial {
	@Id
	@SequenceGenerator(
		name = "course_material_sequence",
		sequenceName = "course_material_sequence",
		allocationSize = 1
	)
	@GeneratedValue(
		strategy = GenerationType.SEQUENCE,
		generator = "course_material_sequence"
	)
	private Long courseMaterialId;
	private String url;
	
	@OneToOne(cascade = CascadeType.ALL)
	@JoinColumn(name="course_id",
				referencedColumnName="courseId"
	)
	private Course course;
	
	@Override
	public String toString() {
		return "CourseMaterial [courseMaterialId=" + courseMaterialId + ", url=" + url + "]";
	}

	public CourseMaterial() {
		super();
		// TODO Auto-generated constructor stub
	}

	public CourseMaterial(String url, Course course) {
		super();
		this.url = url;
		this.course = course;
	}

	public CourseMaterial(String url) {
		super();
		this.url = url;
	}

	public Long getCourseMaterialId() {
		return courseMaterialId;
	}

	public void setCourseMaterialId(Long courseMaterialId) {
		this.courseMaterialId = courseMaterialId;
	}

	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}
}
