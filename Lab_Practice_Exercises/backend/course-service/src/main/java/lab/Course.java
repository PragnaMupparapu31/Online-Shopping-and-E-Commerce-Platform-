package lab;
import jakarta.persistence.*;
@Entity public class Course{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public String title;
}
