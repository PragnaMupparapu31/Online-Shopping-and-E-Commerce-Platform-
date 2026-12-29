package lab;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class MonolithTest {
 @Test void modulesShareData(){DepartmentModule d=new DepartmentModule();StudentModule s=new StudentModule(d);CourseModule c=new CourseModule();MarksModule m=new MarksModule(s,c);var student=s.add(new StudentRecord(null,"Asha","IT"));var course=c.add(new CourseRecord(null,"Java"));assertEquals(80,m.add(new MarkRecord(student.id(),course.id(),80)).score());assertTrue(d.all().contains("IT"));}
}