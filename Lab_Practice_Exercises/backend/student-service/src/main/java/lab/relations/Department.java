package lab.relations;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.*;
@Entity public class Department {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String name;
 @OneToMany(mappedBy="department") @JsonIgnore public List<StudentProfile> students=new ArrayList<>();
}