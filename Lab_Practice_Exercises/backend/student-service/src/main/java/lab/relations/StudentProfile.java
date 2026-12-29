package lab.relations;
import jakarta.persistence.*;
import java.util.*;
@Entity public class StudentProfile {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String name;
 @OneToOne(cascade=CascadeType.ALL) public Address address;
 @ManyToOne public Department department;
 @ManyToMany public Set<Course> courses=new HashSet<>();
}