# Student Management Labs

This workspace contains the Spring Boot, React, Angular, TypeScript and Node.js exercises and a shared Student Management capstone.

## Start here

- [TESTING.md](TESTING.md) contains commands for running the applications and testing the APIs.
- [labs](labs/) contains 40 separately numbered lab guides with exercise references.
- [EXERCISE-INDEX.md](EXERCISE-INDEX.md) lists the exercises in sheet order.
- [EXERCISE-GUIDE.md](EXERCISE-GUIDE.md) maps topics to source locations.
- [Written answers](documentation/concepts-and-answers.md) explain the concepts.
- [Capstone demonstration](documentation/capstone-demo.md) gives the presentation sequence.
- [Walkthrough video](documentation/capstone-walkthrough.mp4) and [screenshots](documentation/screenshots/) show the local demonstration.

## Project layout

| Folder | Contents |
|---|---|
| backend | Student, course and marks services, Eureka, gateway and standalone monolith |
| frontend-react | React practice pages and live management screens |
| frontend-angular | Angular Material dashboard, forms, routing and binding examples |
| typescript-lab | Typed classes, interfaces and inheritance |
| node-lab | HTTP JSON server, buffers, streams and filesystem example |
| database | MySQL schema and query examples |
| postman | Collection with request assertions and a saved student ID |
| documentation | Architecture diagram, explanations and demonstration notes |

## Quick start

Install Java 17 or newer, Maven, Node.js and npm. Run these commands from this folder in PowerShell.

```powershell
cd backend/student-service
mvn test
mvn spring-boot:run
```

Open http://localhost:8081/swagger-ui/index.html after the application starts. Keep the terminal running. The student service defaults to an in-memory H2 database. See TESTING.md for MySQL, Kafka and the other services.

## Scope and evidence

Authentication and authorization exercises remain unimplemented. A Git repository has been initialized locally. GitHub publication was blocked by the GitHub sign-in page. The demonstration video is a silent walkthrough assembled from actual screenshots and test results.

The frontend builds, automated tests and live MySQL, Kafka and discovery demonstration passed as described in [verification](documentation/verification.md).
