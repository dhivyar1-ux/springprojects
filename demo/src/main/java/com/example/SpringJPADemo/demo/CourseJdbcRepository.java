package com.example.SpringJPADemo.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class CourseJdbcRepository {
	@Autowired
	private JdbcTemplate springJdbcTemplate;

	private static String INSERT_QUERY = "insert into course (id,name,author) values(1,'J.K.Rowling','Harry Potter');";

	private static String INSERT_THRU_QUERY = "insert into course (id,name,author) values(?,?,?);";
	private static String DELETE_THRU_QUERY = "delete from course where id=?;";
	private static String SELECT_THRU_QUERY = "select * from course where id = ?;";
	
	public void insert() {
		springJdbcTemplate.update(INSERT_QUERY);
	}
	
	//To send a course instead of hardcoding
	public void insertthruquery(Course course) {
		springJdbcTemplate.update(INSERT_THRU_QUERY,course.getId(),course.getName(),course.getAuthor());
	}
	
	//try deleting a particular id
	public void deletetthruquery(long id) {
		springJdbcTemplate.update(DELETE_THRU_QUERY,id);
	}

	public Course findById(long id) {
		//ResultSet -> Beans -> Row Mapper
		return springJdbcTemplate.queryForObject(SELECT_THRU_QUERY, new BeanPropertyRowMapper<>(Course.class) ,id);
	}

}
