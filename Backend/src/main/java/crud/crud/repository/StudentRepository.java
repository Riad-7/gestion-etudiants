package crud.crud.repository;
import crud.crud.entity.Student;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;   

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {
}
