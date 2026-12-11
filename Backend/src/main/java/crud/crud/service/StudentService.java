package crud.crud.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import crud.crud.entity.Student;
import crud.crud.repository.StudentRepository;

import java.util.List;

@Service 
public class StudentService {
    
    @Autowired
    StudentRepository repository;

    public List<Student> getAllStudents(){
        return repository.findAll();
    }

    public Student saveStudent(Student student){
        return repository.save(student);   
    }

    public Student getStudentById(Integer id) throws Exception{
        return repository.findById(id).orElseThrow(() -> new Exception("Student not found"));
    }

    public void deleteStudent(Integer id){
        repository.deleteById(id);
    }

    public Student updateStudent(Student student) {
        return repository.save(student);
    }
}
