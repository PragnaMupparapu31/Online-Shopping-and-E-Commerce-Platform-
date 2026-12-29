package lab;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import com.fasterxml.jackson.databind.ObjectMapper;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties="eureka.client.enabled=false")
@AutoConfigureMockMvc
class CourseControllerTest {
 @Autowired MockMvc mvc;
 @Test void courseLifecycle() throws Exception {
  String body=mvc.perform(post("/courses").contentType("application/json").content("{\"title\":\"Java\"}"))
   .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
  long id=new ObjectMapper().readTree(body).get("id").asLong();
  mvc.perform(get("/courses/"+id)).andExpect(status().isOk()).andExpect(jsonPath("$.title").value("Java"));
  mvc.perform(put("/courses/"+id).contentType("application/json").content("{\"title\":\"Databases\"}"))
   .andExpect(status().isOk()).andExpect(jsonPath("$.title").value("Databases"));
  mvc.perform(delete("/courses/"+id)).andExpect(status().isNoContent());
  mvc.perform(get("/courses/"+id)).andExpect(status().isNotFound());
  mvc.perform(post("/courses").contentType("application/json").content("{\"title\":\"\"}"))
   .andExpect(status().isBadRequest());
 }
}
