package lab;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.*;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.beans.factory.annotation.Value;
@Component public class Events {
 private final KafkaTemplate<String,String> kafka;
 @Value("${lab.events:false}") boolean enabled;
 public Events(KafkaTemplate<String,String> kafka){this.kafka=kafka;}
 @TransactionalEventListener(phase=TransactionPhase.AFTER_COMMIT)
 public void send(StudentRegistered event){if(enabled)kafka.send("student-events",event.id().toString(),event.id().toString());}
}
record StudentRegistered(Long id) {}