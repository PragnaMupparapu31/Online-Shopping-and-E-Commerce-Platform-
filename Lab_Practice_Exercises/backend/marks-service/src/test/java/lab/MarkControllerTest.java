package lab;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import com.fasterxml.jackson.databind.ObjectMapper;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties={"eureka.client.enabled=false","lab.events=false"})
@AutoConfigureMockMvc
class MarkControllerTest {
 @Autowired MockMvc mvc;
 @Autowired RegistrationConsumer consumer;
 @Test void marksLifecycle() throws Exception {
  String body=mvc.perform(post("/marks").contentType("application/json").content("{\"studentId\":1,\"score\":80}"))
   .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
  long id=new ObjectMapper().readTree(body).get("id").asLong();
  mvc.perform(put("/marks/"+id).contentType("application/json").content("{\"studentId\":1,\"score\":95}"))
   .andExpect(status().isOk()).andExpect(jsonPath("$.score").value(95));
  mvc.perform(delete("/marks/"+id)).andExpect(status().isNoContent());
  mvc.perform(post("/marks").contentType("application/json").content("{\"studentId\":1,\"score\":101}"))
   .andExpect(status().isBadRequest());
 }
 @Test void registrationCreatesNotification() throws Exception {
  consumer.receive("42");
  mvc.perform(get("/notifications")).andExpect(status().isOk())
   .andExpect(jsonPath("$[0].studentId").value(42));
 }
}
