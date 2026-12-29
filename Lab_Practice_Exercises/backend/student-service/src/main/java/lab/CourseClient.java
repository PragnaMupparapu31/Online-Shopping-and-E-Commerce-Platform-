package lab;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
@FeignClient(name="course-service")
public interface CourseClient { @GetMapping("/courses") java.util.List<java.util.Map<String,Object>> courses(); }