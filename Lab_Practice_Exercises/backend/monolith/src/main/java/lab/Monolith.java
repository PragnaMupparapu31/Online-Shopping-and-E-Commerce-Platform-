package lab;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@SpringBootApplication public class Monolith {
 public static void main(String[] args){SpringApplication.run(Monolith.class,args);}
}
record StudentRecord(Long id,String name,String department){}
record CourseRecord(Long id,String title){}
record MarkRecord(Long studentId,Long courseId,int score){}
@Service class DepartmentModule {
 private final Set<String> departments=new HashSet<>(List.of("IT","ECE","CSE"));
 Set<String> all(){return Set.copyOf(departments);}
 void add(String name){departments.add(name);}
}
@Service class StudentModule {
 private final DepartmentModule departments;
 private final Map<Long,StudentRecord> students=new LinkedHashMap<>();
 private long next=1;
 StudentModule(DepartmentModule departments){this.departments=departments;}
 StudentRecord add(StudentRecord s){departments.add(s.department());StudentRecord saved=new StudentRecord(next++,s.name(),s.department());students.put(saved.id(),saved);return saved;}
 List<StudentRecord> all(){return List.copyOf(students.values());}
 boolean exists(Long id){return students.containsKey(id);}
}
@Service class CourseModule {
 private final Map<Long,CourseRecord> courses=new LinkedHashMap<>();private long next=1;
 CourseRecord add(CourseRecord c){CourseRecord saved=new CourseRecord(next++,c.title());courses.put(saved.id(),saved);return saved;}
 boolean exists(Long id){return courses.containsKey(id);}
 List<CourseRecord> all(){return List.copyOf(courses.values());}
}
@Service class MarksModule {
 private final StudentModule students;private final CourseModule courses;private final List<MarkRecord> marks=new ArrayList<>();
 MarksModule(StudentModule students,CourseModule courses){this.students=students;this.courses=courses;}
 MarkRecord add(MarkRecord m){if(!students.exists(m.studentId())||!courses.exists(m.courseId())||m.score()<0||m.score()>100)throw new IllegalArgumentException("Invalid mark");marks.add(m);return m;}
 List<MarkRecord> all(){return List.copyOf(marks);}
}
@RestController class MonolithController {
 private final StudentModule students;private final CourseModule courses;private final MarksModule marks;private final DepartmentModule departments;
 MonolithController(StudentModule s,CourseModule c,MarksModule m,DepartmentModule d){students=s;courses=c;marks=m;departments=d;}
 @GetMapping("/students") List<StudentRecord> students(){return students.all();}
 @PostMapping("/students") StudentRecord student(@RequestBody StudentRecord s){return students.add(s);}
 @GetMapping("/courses") List<CourseRecord> courses(){return courses.all();}
 @PostMapping("/courses") CourseRecord course(@RequestBody CourseRecord c){return courses.add(c);}
 @GetMapping("/marks") List<MarkRecord> marks(){return marks.all();}
 @PostMapping("/marks") MarkRecord mark(@RequestBody MarkRecord m){return marks.add(m);}
 @GetMapping("/departments") Set<String> departments(){return departments.all();}
 @ExceptionHandler(IllegalArgumentException.class) @ResponseStatus(org.springframework.http.HttpStatus.BAD_REQUEST) String invalid(IllegalArgumentException e){return e.getMessage();}
}