package lab;
import org.springframework.stereotype.Service;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
@Service public class CourseLookup {
 private final CourseClient client;
 private final CircuitBreakerRegistry breakers;
 public CourseLookup(CourseClient client,CircuitBreakerRegistry breakers){this.client=client;this.breakers=breakers;}
 public String state(){return breakers.circuitBreaker("courses").getState().name();}
 @CircuitBreaker(name="courses",fallbackMethod="fallback")
 public java.util.List<java.util.Map<String,Object>> get(){return client.courses();}
 public java.util.List<java.util.Map<String,Object>> fallback(Throwable error){return java.util.List.of(java.util.Map.of("message","Course service unavailable"));}
}
