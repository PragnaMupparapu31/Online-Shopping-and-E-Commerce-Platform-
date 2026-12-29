# Individual exercise index

Each exercise is listed in sheet order. See EXERCISE-GUIDE.md for source locations and TESTING.md for execution. Entries identify tasks, and do not certify successful execution.

## Spring REST API Fundamentals

- Exercise 1: Create a Spring Boot Student Management application.
- Exercise 2: Test all endpoints using Postman.
## Spring Data JPA and Database Connectivity

- Exercise 1: Connect Spring Boot with MySQL.
- Exercise 2: Add custom repository methods:
- Exercise 3: Verify the records in MySQL.
## Spring Data JPA Advanced Operations

- Exercise 1: Implement pagination and sorting.
- Exercise 2: Implement entity relationships:
- Exercise 3: Implement custom JPQL queries.
## Exception Handling and REST API Validation

- Exercise 1: Create custom exceptions:
- Exercise 2: Implement global exception handling using @ControllerAdvice and @ExceptionHandler.
- Exercise 3: Add validation:
## Spring Testing and Mocking

- Exercise 1: Write JUnit test cases for StudentService.
- Exercise 2: Test the following:
- Exercise 3: Use Mockito:
- Exercise 4: Write integration tests for REST endpoints using MockMvc.
## API Documentation using OpenAPI

- Exercise 1: Integrate Springdoc OpenAPI into the Student Management application.
- Exercise 2: Document:
- Exercise 3: Add API descriptions, request parameters, response codes and schemas.
- Exercise 4: Open Swagger UI and execute the APIs.
## Introduction to Microservices

- Exercise 1: Develop a monolithic Student Management application containing:
- Exercise 2: Identify dependencies between modules.
- Exercise 3: Draw the architecture of a monolithic application.
- Exercise 4: Explain the difference between monolithic and microservices architectures.
## Convert Monolith into Microservices

- Exercise 1: Create independent Spring Boot projects.
- Exercise 2: Create separate REST controllers and service classes.
- Exercise 3: Configure separate databases or schemas.
- Exercise 4: Test each service independently using Postman.
## Netflix OSS and Spring Cloud

- Exercise 1: Create a Eureka Discovery Server.
- Exercise 2: Register Student Service with Eureka.
- Exercise 3: Register Course Service with Eureka.
- Exercise 4: Register Marks Service with Eureka.
- Exercise 5: Verify all registered services through the Eureka dashboard.
- Exercise 6: Implement service-to-service communication using Spring Cloud LoadBalancer and OpenFeign.
## Spring Cloud Gateway

- Exercise 1: Create an API Gateway application.
- Exercise 2: Configure routing:
- Exercise 3: Send all requests through the Gateway.
- Exercise 4: Test service discovery-based routing.
- Exercise 5: Compare direct service access with Gateway access.
## Circuit Breaker using Resilience4J

- Exercise 1: Integrate Resilience4J into Student Service.
- Exercise 2: Configure:
- Exercise 3: Simulate Course Service failure.
- Exercise 4: Verify fallback response.
- Exercise 5: Observe circuit breaker states:
## Event-Driven Microservices using Apache Kafka

- Exercise 1: Set up Kafka and start the broker.
- Exercise 2: Create a Kafka topic named student-events.
- Exercise 3: Create a Kafka Producer.
- Exercise 4: Send a student registration event.
- Exercise 5: Create a Kafka Consumer.
- Exercise 6: Receive and display the student registration event.
- Exercise 7: Integrate Kafka with Student Service and Marks Service.
## GenAI and Backend Evaluation

- Exercise 1: Use GenAI to generate sample REST API test cases.
- Exercise 2: Use GenAI to explain a Spring Boot exception and suggest debugging steps.
- Exercise 3: Generate sample SQL queries and verify their correctness.
- Exercise 4: Ask GenAI to review a Spring Boot service class and identify possible improvements.
- Exercise 5: Complete the backend mini-project.
## Backend Mini Project

## Introduction to React and Project Setup

- Exercise 1: Install Node.js and npm.
- Exercise 2: Create a React application.
- Exercise 3: Understand:
- Exercise 4: Create a Welcome component displaying student information.
## React Components and JSX

- Exercise 1: Create the following components:
- Exercise 2: Display components inside App.jsx.
- Exercise 3: Create reusable StudentCard components.
- Exercise 4: Display 5 student records using component composition.
## React Props and State

- Exercise 1: Create a StudentCard component using props.
- Exercise 2: Create a counter application using useState.
- Exercise 3: Create a marks calculator.
- Exercise 4: Create a student search application using state.
## React Events, Refs and Lifecycle

- Exercise 1: Create an application with:
- Exercise 2: Use useRef to:
- Exercise 3: Understand class component lifecycle methods:
- Exercise 4: Implement equivalent functionality using useEffect.
## Composable Components and Form Handling

- Exercise 1: Create a reusable Student Registration Form.
- Exercise 2: Implement controlled components.
- Exercise 3: Implement uncontrolled components.
- Exercise 4: Add validation:
- Exercise 5: Display submitted student details.
## Higher Order Components and Render Props

- Exercise 1: Create a Higher Order Component named withLogger.
- Exercise 2: Use it to wrap StudentList and CourseList.
- Exercise 3: Create a simple render props example.
- Exercise 4: Compare:
## Context API and React Router

- Exercise 1: Create an application with:
- Exercise 2: Implement navigation using React Router.
- Exercise 3: Implement Context API.
- Authentication or authorization exercise — not implemented.
- Authentication or authorization exercise — not implemented.
## Routing Transitions and NodeJS

- Exercise 1: Implement nested routing.
- Exercise 2: Implement dynamic routing using student ID.
- Exercise 3: Implement navigation between pages.
- Exercise 4: Create a basic Node.js server using the http module.
- Exercise 5: Understand:
- Exercise 6: Create a simple Node.js server that returns student information in JSON format.
## ReactJS Evaluation and Backend Integration

- Exercise 1: Connect React frontend to Spring Boot REST APIs using fetch or Axios.
- Exercise 2: Implement:
- Exercise 3: Display loading and error messages.
- Exercise 4: Complete the React Student Management mini-project.
## TypeScript Fundamentals

- Exercise 1: Install TypeScript.
- Exercise 2: Write programs using:
- Exercise 3: Create a Student class with:
- Exercise 4: Implement inheritance.
- Exercise 5: Implement interfaces.
- Exercise 6: Create an array of Student objects and display the details.
## Angular Overview and Angular CLI

- Exercise 1: Install Node.js and Angular CLI.
- Exercise 2: Create an Angular application.
- Exercise 3: Understand:
- Exercise 4: Create the following components:
## Angular Components and Data Binding

- Exercise 1: Create StudentComponent.
- Exercise 2: Implement interpolation.
- Exercise 3: Implement property binding.
- Exercise 4: Implement event binding.
- Exercise 5: Implement two-way binding using ngModel.
- Exercise 6: Create a Student Profile page.
## Angular Directives and Pipes

- Exercise 1: Implement structural control flow:
- Exercise 2: Understand traditional structural directives:
- Exercise 3: Implement attribute directives:
- Exercise 4: Implement built-in pipes:
- Exercise 5: Create a Student List with department filtering.
## Nested Components and Component Communication

- Exercise 1: Create:
- Exercise 2: Pass student information from parent to child using @Input.
- Exercise 3: Send selected student information from child to parent using @Output and EventEmitter.
- Exercise 4: Create a reusable StudentCard component.
- Exercise 5: Display multiple student cards using the parent component.
## Angular Lifecycle Methods

- Exercise 1: Understand Angular lifecycle methods:
- Exercise 2: Implement ngOnInit() to load student records.
- Exercise 3: Implement ngOnChanges() to track changes in input properties.
- Exercise 4: Implement ngOnDestroy() for cleanup.
- Exercise 5: Observe lifecycle execution using console.log().
## Angular Services and Dependency Injection

- Exercise 1: Create StudentService.
- Exercise 2: Move student data from StudentComponent to StudentService.
- Exercise 3: Inject StudentService into StudentComponent.
- Exercise 4: Implement methods:
- Exercise 5: Understand dependency injection.
## Angular Routing and REST API Integration

- Exercise 1: Create routes:
- Exercise 2: Implement RouterLink and RouterOutlet.
- Exercise 3: Implement dynamic routing.
- Exercise 4: Use HttpClient to connect Angular with Spring Boot REST APIs.
- Exercise 5: Display student records from MySQL through the backend API.
- Exercise 6: Implement loading and error handling.
## Angular Forms

- Exercise 1: Create Student Registration Form using Template-Driven Forms.
- Exercise 2: Implement Reactive Forms.
- Exercise 3: Add validations:
- Exercise 4: Display validation messages.
- Exercise 5: Submit form data to Spring Boot REST API.
## Angular Material and Angular Evaluation

- Exercise 1: Install Angular Material.
- Exercise 2: Implement:
- Exercise 3: Develop Student Management Dashboard.
- Exercise 4: Integrate all CRUD REST APIs.
- Exercise 5: Complete the Angular mini-project.
## Capstone Project Setup and Architecture

- Exercise 1: Select a capstone project.
- Exercise 2: Prepare system architecture.
- Exercise 3: Identify:
- Exercise 4: Create GitHub repository.
- Exercise 5: Create separate frontend and backend folders.
## Backend Microservices Development

- Exercise 1: Develop Student Registration Service.
- Exercise 2: Develop Course Management Service.
- Exercise 3: Develop Marks Management Service.
- Exercise 4: Implement Spring Data JPA.
- Exercise 5: Configure MySQL.
- Exercise 6: Implement REST APIs.
- Exercise 7: Test all APIs using Postman.
## Microservices Communication and Security

- Exercise 1: Register services with Eureka.
- Exercise 2: Configure Spring Cloud Gateway.
- Exercise 3: Implement communication between microservices.
- Authentication or authorization exercise — not implemented.
- Authentication or authorization exercise — not implemented.
- Authentication or authorization exercise — not implemented.
- Authentication or authorization exercise — not implemented.
## Frontend Development using Angular or React

- Exercise 1: Create Login Page.
- Exercise 2: Create Student Registration Page.
- Exercise 3: Create Student Dashboard.
- Exercise 4: Create Course Management Page.
- Exercise 5: Create Marks Management Page.
- Exercise 6: Integrate frontend with backend REST APIs.
- Exercise 7: Store and send JWT tokens securely using an appropriate authentication approach.
## Kafka Integration and Advanced Features

- Exercise 1: Integrate Kafka Producer and Consumer.
- Exercise 2: Publish Student Registration events.
- Exercise 3: Consume events in another microservice.
- Exercise 4: Implement notification functionality.
- Exercise 5: Implement Resilience4J Circuit Breaker.
- Exercise 6: Test application behavior when one microservice is unavailable.
## Testing, Debugging and GenAI

- Exercise 1: Write JUnit test cases.
- Exercise 2: Write Mockito test cases.
- Exercise 3: Test frontend forms and validation.
- Exercise 4: Test all REST APIs.
- Exercise 5: Debug frontend and backend integration errors.
- Exercise 6: Use GenAI for:
## Final Capstone Demonstration and Evaluation

