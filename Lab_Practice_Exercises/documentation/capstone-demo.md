# Student Management capstone demonstration

## Introduction and problem

Departments need a consistent way to register students, manage courses and record marks. This project separates these responsibilities into independently running services and presents them through a React interface.

## Architecture

See [architecture.md](architecture.md) for the system diagram. The student, course and marks services own separate databases. Eureka provides discovery. The gateway forwards API requests to service instances. Student Service calls Course Service through Feign and publishes registration events to Kafka when events are enabled.

The standalone monolith in `backend/monolith` illustrates direct calls between the same responsibilities in one process.

## Database design

Student Service stores student ID, name, department, email and marks in `students`. Course Service stores course IDs and titles in `course`. Marks Service stores student IDs and scores in `mark`, and records event notifications in `notification`. Service IDs reference records owned by other services without a cross-database foreign key.

The separate `/relations` example demonstrates a student profile with one address, one department and multiple courses. Its JPA entities are in `lab.relations`.

## Demonstration sequence

1. Explain the problem and show the architecture diagram.
2. Start the services in the order shown in [TESTING.md](../TESTING.md).
3. Show registered services on the Eureka dashboard.
4. Register a student in the React API CRUD page. Show the new record in the list, edit it and search for it.
5. Create a course and marks record using the management pages. Compare direct service and gateway responses.
6. With Kafka enabled, register another student and inspect the marks and notifications endpoints.
7. Stop Course Service and repeat the course lookup from Student Service to show the fallback. Restart it and retry after the wait duration.
8. Run the Maven tests and frontend builds. Show the actual results from your terminal.
9. Show the SQL schema and query results using MySQL if it is running.

## Submission evidence

Capture real screenshots of the UI, Swagger responses, discovery dashboard and event results during the demonstration. Record a live demonstration if the evaluator requires video. Publish the source to your own GitHub repository and record its actual URL when available.

The live demonstration passed using MySQL, Kafka, Eureka and Gateway together. See [results](../artifacts/live-demo/results.txt), [screenshots](screenshots/) and the silent [walkthrough video](capstone-walkthrough.mp4). Authentication and authorization exercises remain unimplemented. GitHub publication was blocked by the sign-in page.
