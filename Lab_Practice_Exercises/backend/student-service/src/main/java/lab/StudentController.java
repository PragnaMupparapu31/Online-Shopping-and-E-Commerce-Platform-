package lab;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import org.springframework.data.domain.*;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.Operation;
import java.util.*;
@RestController @RequestMapping("/students")
public class StudentController {
 private final StudentService service; private final StudentRepository repo;
 public StudentController(StudentService service,StudentRepository repo){this.service=service;this.repo=repo;}
 @org.springframework.beans.factory.annotation.Autowired private CourseLookup courseLookup;
 @GetMapping("/courses") public java.util.List<java.util.Map<String,Object>> courses(){return courseLookup.get();}
 @GetMapping("/courses/state") public Map<String,String> courseState(){return Map.of("state",courseLookup.state());}
 @GetMapping @Operation(summary="List students") public List<Student> all(){return service.all();}
 @GetMapping("/{id}") @Operation(summary="Get a student") public Student get(@PathVariable Long id){return service.get(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) @Operation(summary="Register a student") public Student create(@Valid @RequestBody Student s){return service.create(s);}
 @PutMapping("/{id}") @Operation(summary="Update a student") public Student update(@PathVariable Long id,@Valid @RequestBody Student s){return service.update(id,s);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) @Operation(summary="Delete a student") public void delete(@PathVariable Long id){service.delete(id);}
 @GetMapping("/page") public Page<Student> page(@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="5") int size,@RequestParam(defaultValue="studentName") String sort){
 if(page<0 || size<1 || size>100 || !Set.of("studentName","marks").contains(sort)) throw new IllegalArgumentException("Invalid pagination");
 return repo.findAll(PageRequest.of(page,size,Sort.by(sort)));}
 @GetMapping("/department") public List<Student> department(@RequestParam String name){return repo.findByDepartment(name);}
 @GetMapping("/name") public List<Student> name(@RequestParam String name){return repo.findByStudentName(name);}
 @GetMapping("/above") public List<Student> above(@RequestParam Integer marks){return repo.findByMarksGreaterThan(marks);}
 @GetMapping("/top") public List<Student> top(@RequestParam Integer minimum){return repo.topStudents(minimum);}
}
