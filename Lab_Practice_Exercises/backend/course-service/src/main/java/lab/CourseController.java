package lab;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/courses")
public class CourseController {
 private final CourseService service;
 public CourseController(CourseService service){this.service=service;}
 @GetMapping public List<Course> all(){return service.all();}
 @GetMapping("/{id}") public Course one(@PathVariable Long id){return service.get(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED)
 public Course create(@RequestBody Course input){return service.save(null,input);}
 @PutMapping("/{id}")
 public Course update(@PathVariable Long id,@RequestBody Course input){return service.save(id,input);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
 public void delete(@PathVariable Long id){service.delete(id);}
}
