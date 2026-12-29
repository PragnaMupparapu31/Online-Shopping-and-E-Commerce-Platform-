package lab;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional
public class MarkService {
 private final MarkRepository repo;
 public MarkService(MarkRepository repo){this.repo=repo;}
 public List<Mark> all(){return repo.findAll();}
 public Mark get(Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Marks record not found"));}
 public Mark save(Long id,Mark input){
  if(input.studentId==null || input.studentId<1 || input.score==null || input.score<0 || input.score>100)
   throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"A student ID and score from 0 to 100 are required");
  Mark mark=id==null?new Mark():get(id);
  mark.studentId=input.studentId;mark.score=input.score;
  return repo.save(mark);
 }
 public void delete(Long id){get(id);repo.deleteById(id);}
}
