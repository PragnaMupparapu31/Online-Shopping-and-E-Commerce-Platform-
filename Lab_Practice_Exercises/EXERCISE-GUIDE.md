# Exercise guide

Each section follows the order of the supplied lab sheet. Paths are relative to this folder. Outstanding items are identified explicitly.

## 01 Spring REST API Fundamentals

Location: `backend/student-service`

Run the application and exercise GET, POST, PUT and DELETE /students using the Postman collection. StudentController handles HTTP and StudentService handles operations.

## 02 Spring Data JPA and Database Connectivity

Location: `backend/student-service`

Student is the JPA entity and StudentRepository extends JpaRepository. Set DB_URL to jdbc:mysql://localhost:3306/studentdb and supply DB_USER and DB_PASSWORD. Run database/schema.sql. Derived methods cover department, name and marks.

## 03 Spring Data JPA Advanced Operations

Location: `backend/student-service`

Use GET /students/page?page=0&size=5&sort=marks, /students/department?name=IT and /students/top?minimum=80. The repository contains a JPQL query. POST /relations persists the JPA relationship example in lab/relations.

## 04 Exception Handling and REST API Validation

Location: `backend/student-service`

Errors maps missing, duplicate and invalid requests to HTTP responses. Send blank names, invalid emails or marks outside 0–100 to observe validation.

## 05 Spring Testing and Mocking

Location: `backend/student-service`

Run mvn test. StudentServiceTest uses Mockito and StudentControllerTest uses MockMvc.

## 06 API Documentation using OpenAPI

Location: `backend/student-service`

Start the service and open http://localhost:8081/swagger-ui/index.html. Expand operations and use Try it out.

## 07 Introduction to Microservices

Location: `backend/student-service`

See documentation/architecture.md for module dependencies and architecture comparison.

## 08 Convert Monolith into Microservices

Location: `backend`

Student, course and marks services use ports 8081–8083. Start each project separately.

## 09 Netflix OSS and Spring Cloud

Location: `backend/eureka-server`

Start Eureka on 8761 before the services. Inspect the dashboard. Student service uses OpenFeign and LoadBalancer for course lookup. Enable EUREKA_ENABLED=true for student and marks services.

## 10 Spring Cloud Gateway

Location: `backend/api-gateway`

Start the gateway on 8080. Compare /api/students with direct /students on 8081.

## 11 Circuit Breaker using Resilience4J

Location: `documentation/architecture.md`

CourseLookup uses Resilience4J with a fallback. Start the course service, call GET /students/courses, stop it and repeat requests. Observe breaker state in logs or with a debugger.

## 12 Event-Driven Microservices using Apache Kafka

Location: `documentation/architecture.md`

Events publishes registration IDs after commit when lab.events=true. RegistrationConsumer creates a marks record. Start Kafka and enable events in both services.

## 13 GenAI and Backend Evaluation

Location: `documentation/genai.md`

Review the supplied examples and verify results locally.

## 14 Backend Mini Project

Location: `backend`

Run services individually and use the Postman collection.

## 15 Introduction to React and Project Setup

Location: `frontend-react`

Install Node.js, then npm install and npm run dev. Inspect package.json, src/main.jsx and src/App.jsx.

## 16 React Components and JSX

Location: `frontend-react/src/App.jsx`

Home, Students and Courses demonstrate component composition, reusable cards and five sample records.

## 17 React Props and State

Location: `frontend-react/src/App.jsx`

Open Practice for counter, marks calculator and search.

## 18 React Events, Refs and Lifecycle

Location: `frontend-react/src/App.jsx`

Practice demonstrates events, refs, class lifecycle and effects. Inspect the browser console.

## 19 Composable Components and Form Handling

Location: `frontend-react/src/App.jsx`

Practice includes controlled and uncontrolled registration forms with browser validation.

## 20 Higher Order Components and Render Props

Location: `frontend-react/src/App.jsx`

withLogger wraps student and course lists. RenderExample accepts a render function.

## 21 Context API and React Router

Location: `frontend-react/src/App.jsx`

Routes include home, students, courses and about. Authentication exercises remain outstanding.

## 22 Routing Transitions and NodeJS

Location: `node-lab`

Run npm start here for JSON and stream examples. React student details use a dynamic child route rendered through Outlet.

## 23 ReactJS Evaluation and Backend Integration

Location: `frontend-react`

Start the student service, then the Vite server. Open API CRUD for registration, list, update, delete, search and errors.

## 24 TypeScript Fundamentals

Location: `typescript-lab`

Run npm install, npm run build and npm start. Inspect the class, interface, inheritance, loop and average.

## 25 Angular Overview and Angular CLI

Location: `frontend-angular`

Run npm install and npm start. Local CLI is supplied in package.json.

## 26 Angular Components and Data Binding

Location: `frontend-angular/src/app.ts`

Open Bindings for interpolation, property, event and two-way binding.

## 27 Angular Directives and Pipes

Location: `frontend-angular/src/app.ts`

Bindings demonstrates modern and traditional control flow, filters, styles and pipes.

## 28 Nested Components and Component Communication

Location: `frontend-angular/src/app.ts`

StudentCard receives input and emits selected events to its parent.

## 29 Angular Lifecycle Methods

Location: `frontend-angular/src/app.ts`

Inspect Profile lifecycle logs and cleanup when navigating away.

## 30 Angular Services and Dependency Injection

Location: `frontend-angular/src/app.ts`

StudentService injects HttpClient and provides CRUD methods.

## 31 Angular Routing and REST API Integration

Location: `frontend-angular`

Start backend and Angular, then visit Students, details and Register.

## 32 Angular Forms

Location: `frontend-angular/src/app.ts`

Register demonstrates reactive validation and a template-driven form.

## 33 Angular Material and Angular Evaluation

Location: `frontend-angular/src/app.ts`

The application uses a Material toolbar, sidenav, table, sort headers, paginator, forms, buttons and help dialog.

## 34 Capstone Project Setup and Architecture

Location: `documentation/architecture.md`

Student Management is the selected project. Frontend and backend modules are separate.

## 35 Backend Microservices Development

Location: `backend`

Start services and use Postman. MySQL setup is in database/schema.sql.

## 36 Microservices Communication and Security

Location: `backend`

Discovery and gateway configurations are provided. Authentication and authorization exercises remain outstanding.

## 37 Frontend Development using Angular or React

Location: `frontend-react`

React provides student registration and dashboard CRUD plus course and marks management pages through the gateway.

## 38 Kafka Integration and Advanced Features

Location: `documentation/architecture.md`

Kafka producer, consumer and circuit breaker source is provided. The marks consumer creates a notification available through /notifications.

## 39 Testing, Debugging and GenAI

Location: `documentation/genai.md`

JUnit, Mockito and MockMvc tests are provided. Follow the verification checklist.

## 40 Final Capstone Demonstration and Evaluation

Location: `documentation/architecture.md`

Use the architecture and run instructions to prepare a live demonstration. Screenshots, video and remote repository require actual execution and publication.


