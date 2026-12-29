package lab;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/marks")
public class MarkController {
 private final MarkService service;
 public MarkController(MarkService service){this.service=service;}
 @GetMapping public List<Mark> all(){return service.all();}
 @GetMapping("/{id}") public Mark one(@PathVariable Long id){return service.get(id);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED)
 public Mark create(@RequestBody Mark input){return service.save(null,input);}
 @PutMapping("/{id}")
 public Mark update(@PathVariable Long id,@RequestBody Mark input){return service.save(id,input);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
 public void delete(@PathVariable Long id){service.delete(id);}
}
