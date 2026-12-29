package lab;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.*;
import java.util.*;
public interface StudentRepository extends JpaRepository<Student,Long>{
 List<Student> findByDepartment(String department);
 List<Student> findByStudentName(String name);
 List<Student> findByMarksGreaterThan(Integer marks);
 Optional<Student> findByEmail(String email);
 @Query("select s from Student s where s.marks >= :minimum order by s.marks desc")
 List<Student> topStudents(@Param("minimum") Integer minimum);
}
