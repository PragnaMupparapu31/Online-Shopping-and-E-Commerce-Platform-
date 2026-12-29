package lab;
import jakarta.persistence.*;
@Entity public class Mark{
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public Long studentId;
 public Integer score;
}
