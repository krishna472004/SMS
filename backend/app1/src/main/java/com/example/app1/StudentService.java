package com.example.app1;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService
{

	@Autowired
	StudentRepo repo;
	public List<Student> getAllStudents() {
		// TODO Auto-generated method stub
		return repo.findAll();
	}
	public void add(Student s) {
		// TODO Auto-generated method stub
		
		repo.save(s);
		
	}
	public void delete(Long id) {
		// TODO Auto-generated method stub
		repo.deleteById(id);
		
	}
	public List<Student> search(String name) {
		// TODO Auto-generated method stub
		return repo.search(name);
	}

}
