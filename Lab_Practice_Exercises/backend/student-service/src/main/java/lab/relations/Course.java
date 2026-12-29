package lab.relations;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.*;
@Entity public class Course {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String title;
 @ManyToMany(mappedBy="courses") @JsonIgnore public Set<StudentProfile> students=new HashSet<>();
}