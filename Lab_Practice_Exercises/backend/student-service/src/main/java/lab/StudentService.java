package lab;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
@Service @Transactional
public class StudentService {
 private final StudentRepository repo;
 private final org.springframework.context.ApplicationEventPublisher publisher;
 public StudentService(StudentRepository repo,org.springframework.context.ApplicationEventPublisher publisher){this.repo=repo;this.publisher=publisher;}
 public Student create(Student s){if(s.getMarks()==null || s.getMarks()<0 || s.getMarks()>100) throw new InvalidMarksException(); if(repo.findByEmail(s.getEmail()).isPresent()) throw new DuplicateStudentException(); s.setStudentId(null); Student saved=repo.save(s);publisher.publishEvent(new StudentRegistered(saved.getStudentId()));return saved;}
 public List<Student> all(){return repo.findAll();}
 public Student get(Long id){return repo.findById(id).orElseThrow(StudentNotFoundException::new);}
 public Student update(Long id,Student s){Student old=get(id); repo.findByEmail(s.getEmail()).filter(x->!x.getStudentId().equals(id)).ifPresent(x->{throw new DuplicateStudentException();}); old.setStudentName(s.getStudentName());old.setDepartment(s.getDepartment());old.setEmail(s.getEmail());old.setMarks(s.getMarks());return repo.save(old);}
 public void delete(Long id){get(id);repo.deleteById(id);}
}
