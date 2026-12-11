package crud.crud.controller;

import crud.crud.entity.Student;
import crud.crud.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/student")
public class StudentController {

    @Autowired
    StudentService service;

    @GetMapping
    public List<Student> getAllStudents(){
        return service.getAllStudents();
    }

    @PostMapping
    public Student saveStudent(@RequestBody Student student){
        return service.saveStudent(student);
    }

    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Integer id) throws Exception {
        return service.getStudentById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Integer id) throws Exception {
        service.deleteStudent(id);
        return "Student deleted";
    }

    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Integer id ,@RequestBody Student student) {
        student.setId(id);
        return service.updateStudent(student);

    }
}
