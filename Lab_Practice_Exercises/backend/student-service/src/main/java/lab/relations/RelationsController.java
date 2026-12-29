package lab.relations;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import jakarta.persistence.*;
import java.util.*;
@RestController @RequestMapping("/relations") @Transactional
public class RelationsController {
 @PersistenceContext private EntityManager em;
 public record Example(String name,String city,String department,List<String> courses){}
 @PostMapping @ResponseStatus(HttpStatus.CREATED)
 public Map<String,Object> create(@RequestBody Example x){
  Department d=em.createQuery("select d from Department d where d.name=:name",Department.class).setParameter("name",x.department()).getResultStream().findFirst().orElseGet(()->{Department a=new Department();a.name=x.department();em.persist(a);return a;});
  StudentProfile s=new StudentProfile();s.name=x.name();s.address=new Address();s.address.city=x.city();s.department=d;
  for(String title:x.courses()){Course c=em.createQuery("select c from Course c where c.title=:title",Course.class).setParameter("title",title).getResultStream().findFirst().orElseGet(()->{Course a=new Course();a.title=title;em.persist(a);return a;});s.courses.add(c);}
  em.persist(s);return Map.of("id",s.id,"name",s.name,"city",s.address.city,"department",d.name,"courses",s.courses.stream().map(c->c.title).toList());
 }
 @GetMapping("/{id}") public Map<String,Object> get(@PathVariable Long id){
  StudentProfile s=em.find(StudentProfile.class,id);if(s==null)throw new ResponseStatusException(HttpStatus.NOT_FOUND);
  return Map.of("id",s.id,"name",s.name,"city",s.address.city,"department",s.department.name,"courses",s.courses.stream().map(c->c.title).toList());
 }
 @GetMapping("/department/{name}") public List<String> department(@PathVariable String name){
  return em.createQuery("select s.name from StudentProfile s where s.department.name=:name",String.class).setParameter("name",name).getResultList();
 }
}