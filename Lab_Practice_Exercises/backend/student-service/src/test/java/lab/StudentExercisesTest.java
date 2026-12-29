package lab;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentExercisesTest {
 @Autowired MockMvc mvc;
 @Autowired ObjectMapper json;
 private String student(String name,String department,String email,int marks) throws Exception {
  return json.writeValueAsString(Map.of("studentName",name,"department",department,"email",email,"marks",marks));
 }
 @Test void validationAndDuplicates() throws Exception {
  mvc.perform(post("/students").contentType("application/json").content(student("","IT","empty@example.com",50))).andExpect(status().isBadRequest());
  mvc.perform(post("/students").contentType("application/json").content(student("Asha","IT","invalid",50))).andExpect(status().isBadRequest());
  mvc.perform(post("/students").contentType("application/json").content(student("Asha","IT","low@example.com",-1))).andExpect(status().isBadRequest());
  mvc.perform(post("/students").contentType("application/json").content(student("Asha","IT","high@example.com",101))).andExpect(status().isBadRequest());
  String body=student("Nila","IT","nila.test@example.com",93);
  mvc.perform(post("/students").contentType("application/json").content(body)).andExpect(status().isCreated());
  mvc.perform(post("/students").contentType("application/json").content(body)).andExpect(status().isConflict());
 }
 @Test void paginationAndQueries() throws Exception {
  mvc.perform(post("/students").contentType("application/json").content(student("Ravi","ECE","ravi.test@example.com",74))).andExpect(status().isCreated());
  mvc.perform(get("/students/page").param("page","0").param("size","5").param("sort","marks"))
   .andExpect(status().isOk()).andExpect(jsonPath("$.content").isArray());
  mvc.perform(get("/students/department").param("name","ECE")).andExpect(status().isOk());
  mvc.perform(get("/students/name").param("name","Ravi")).andExpect(status().isOk());
  mvc.perform(get("/students/above").param("marks","70")).andExpect(status().isOk());
  mvc.perform(get("/students/top").param("minimum","70")).andExpect(status().isOk());
  mvc.perform(get("/students/page").param("size","0")).andExpect(status().isBadRequest());
 }
 @Test void relationshipGraph() throws Exception {
  String body=mvc.perform(post("/relations").contentType("application/json")
   .content("{\"name\":\"Mira\",\"city\":\"Pune\",\"department\":\"CSE\",\"courses\":[\"Java\",\"SQL\"]}"))
   .andExpect(status().isCreated()).andExpect(jsonPath("$.courses.length()").value(2))
   .andReturn().getResponse().getContentAsString();
  long id=json.readTree(body).get("id").asLong();
  mvc.perform(get("/relations/"+id)).andExpect(status().isOk()).andExpect(jsonPath("$.department").value("CSE"));
  mvc.perform(get("/relations/department/CSE")).andExpect(status().isOk());
 }
}
