package lab;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest @AutoConfigureMockMvc
class StudentControllerTest {
 @Autowired MockMvc mvc;
 @Test void crud() throws Exception {
 String body=new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(java.util.Map.of("studentName","Asha","department","IT","email","asha@example.com","marks",85));
 String response=mvc.perform(post("/students").contentType("application/json").content(body)).andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
 long id=new com.fasterxml.jackson.databind.ObjectMapper().readTree(response).get("studentId").asLong();
 mvc.perform(get("/students")).andExpect(status().isOk());
 mvc.perform(get("/students/"+id)).andExpect(status().isOk());
 mvc.perform(put("/students/"+id).contentType("application/json").content(body)).andExpect(status().isOk());
 mvc.perform(delete("/students/"+id)).andExpect(status().isNoContent());
 mvc.perform(get("/students/"+id)).andExpect(status().isNotFound());
 }
}
