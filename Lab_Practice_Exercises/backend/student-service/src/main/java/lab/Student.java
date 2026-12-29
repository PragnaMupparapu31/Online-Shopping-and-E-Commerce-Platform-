package lab;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity @Table(name="students")
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long studentId;
 @NotBlank private String studentName;
 @NotBlank private String department;
 @NotBlank @Email @Column(unique=true) private String email;
 @NotNull @Min(0) @Max(100) private Integer marks;
 public Student(){}
 public Long getStudentId(){return studentId;} public void setStudentId(Long v){studentId=v;}
 public String getStudentName(){return studentName;} public void setStudentName(String v){studentName=v;}
 public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public Integer getMarks(){return marks;} public void setMarks(Integer v){marks=v;}
}
