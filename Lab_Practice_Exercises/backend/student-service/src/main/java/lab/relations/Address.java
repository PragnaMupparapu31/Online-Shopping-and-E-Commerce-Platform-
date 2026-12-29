package lab.relations;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
@Entity public class Address {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String city;
 @OneToOne(mappedBy="address") @JsonIgnore public StudentProfile student;
}