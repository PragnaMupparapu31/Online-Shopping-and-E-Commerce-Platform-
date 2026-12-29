package lab;
import org.springframework.stereotype.Component;
import org.springframework.kafka.annotation.KafkaListener;
@Component public class RegistrationConsumer {
 private final MarkRepository repo; private final NotificationService notifications;
 public RegistrationConsumer(MarkRepository repo,NotificationService notifications){this.repo=repo;this.notifications=notifications;}
 @KafkaListener(topics="student-events",groupId="marks-service",autoStartup="${lab.events:false}")
 public void receive(String id){System.out.println("Student registered: "+id);Mark m=new Mark();m.studentId=Long.valueOf(id);m.score=0;repo.save(m);notifications.registered(m.studentId);}
}