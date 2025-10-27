package com.example.app1;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins="http://localhost:3000/")
public class StudentController
{
	@Autowired
	StudentService service;
	
	@GetMapping
	public List<Student> getAllStudents()
	{
		return service.getAllStudents();
	}
	
	
	@PostMapping
	public void add(@RequestBody Student s)
	{
		
		service.add(s);
	}
	
	@PutMapping("/{id}")
	public void update(@PathVariable Long id,@RequestBody Student s)
	{
		s.setId(id);
		service.add(s);
	}
	@DeleteMapping("/{id}")
	public void delete(@PathVariable Long id)
	{
		service.delete(id);
	}
	
	@GetMapping("/search")
	public List<Student> search(@RequestParam String name)
	{
		return service.search(name);
	}
}
