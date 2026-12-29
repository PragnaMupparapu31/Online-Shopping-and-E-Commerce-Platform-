package lab;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import java.util.*;
class StudentNotFoundException extends RuntimeException {}
class DuplicateStudentException extends RuntimeException {}
class InvalidMarksException extends RuntimeException {}
@RestControllerAdvice
public class Errors {
 @ExceptionHandler(StudentNotFoundException.class) public ResponseEntity<?> missing(){return reply(404,"Student not found");}
 @ExceptionHandler(DuplicateStudentException.class) public ResponseEntity<?> duplicate(){return reply(409,"Email already exists");}
 @ExceptionHandler(InvalidMarksException.class) public ResponseEntity<?> marks(){return reply(400,"Marks must be 0–100");}
 @ExceptionHandler({MethodArgumentNotValidException.class,IllegalArgumentException.class}) public ResponseEntity<?> invalid(Exception e){return reply(400,"Invalid request");}
 private ResponseEntity<?> reply(int status,String message){return ResponseEntity.status(status).body(Map.of("message",message));}
}
