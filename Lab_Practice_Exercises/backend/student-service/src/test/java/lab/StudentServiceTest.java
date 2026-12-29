package lab;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.*;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
 @Mock StudentRepository repo; @Mock org.springframework.context.ApplicationEventPublisher publisher;
 @InjectMocks StudentService service;
 @Test void create(){Student s=new Student();s.setEmail("a@example.com");s.setMarks(80);when(repo.findByEmail(s.getEmail())).thenReturn(Optional.empty());when(repo.save(s)).thenReturn(s);assertSame(s,service.create(s));verify(repo).save(s);}
 @Test void retrieve(){Student s=new Student();when(repo.findById(1L)).thenReturn(Optional.of(s));assertSame(s,service.get(1L));}
 @Test void missing(){when(repo.findById(2L)).thenReturn(Optional.empty());assertThrows(StudentNotFoundException.class,()->service.get(2L));}
 @Test void delete(){when(repo.findById(1L)).thenReturn(Optional.of(new Student()));service.delete(1L);verify(repo).deleteById(1L);}
}

