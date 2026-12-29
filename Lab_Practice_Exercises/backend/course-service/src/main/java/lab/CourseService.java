package lab;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional
public class CourseService {
 private final CourseRepository repo;
 public CourseService(CourseRepository repo){this.repo=repo;}
 public List<Course> all(){return repo.findAll();}
 public Course get(Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Course not found"));}
 public Course save(Long id,Course input){
  if(input.title==null || input.title.isBlank()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Title is required");
  Course course=id==null?new Course():get(id);
  course.title=input.title.trim();
  return repo.save(course);
 }
 public void delete(Long id){get(id);repo.deleteById(id);}
}
