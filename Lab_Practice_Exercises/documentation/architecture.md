# Architecture

```mermaid
flowchart TD
 React[React or Angular] --> Student[Student service 8081]
 React --> Gateway[Gateway 8080]
 Gateway --> Student
 Gateway --> Course[Course service 8082]
 Gateway --> Marks[Marks service 8083]
 Student -->|Feign and circuit breaker| Course
 Student -->|registration event| Kafka[Kafka student-events]
 Kafka --> Marks
 Marks --> Notifications[Notification records]
 Student --> SDB[(studentdb)]
 Course --> CDB[(coursedb)]
 Marks --> MDB[(marksdb)]
 Student -. registration .-> Eureka[Eureka 8761]
 Course -. registration .-> Eureka
 Marks -. registration .-> Eureka
 Gateway -. discovery .-> Eureka
```

The monolith in backend/monolith contains student, course, marks and department modules in one process. Marks calls the student and course modules directly. Microservices deploy independently, communicate through HTTP and events, and own separate databases. Network failures and service discovery introduce additional operational considerations.

The current implementation is a teaching project. Authentication and authorization are not implemented. See TESTING.md for the demonstration sequence.
