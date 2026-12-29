package lab;
import jakarta.persistence.*;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.*;
@Entity class Notification {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 public Long studentId;
 public String message;
 public String createdAt;
}
@Service class NotificationService {
 private final NotificationRepository repo;
 NotificationService(NotificationRepository repo){this.repo=repo;}
 void registered(Long id){Notification n=new Notification();n.studentId=id;n.message="Marks record created for student "+id;n.createdAt=Instant.now().toString();repo.save(n);}
}
interface NotificationRepository extends org.springframework.data.jpa.repository.JpaRepository<Notification,Long>{}
@RestController @RequestMapping("/notifications")
public class Notifications {
 private final NotificationRepository repo;
 public Notifications(NotificationRepository repo){this.repo=repo;}
 @GetMapping public List<Notification> all(){return repo.findAll();}
}