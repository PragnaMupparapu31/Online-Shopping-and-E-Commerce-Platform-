# Testing the Student Management labs

Run commands in PowerShell from the Student-Management-Labs directory. Install Java 17, Maven, Node.js and npm first. Docker is optional for the full stack.

## Student REST API

```powershell
cd backend/student-service
mvn test
mvn spring-boot:run
```

Open http://localhost:8081/swagger-ui/index.html . Use Try it out to create a student with the following JSON.

```json
{"studentName":"Asha","department":"IT","email":"asha@example.com","marks":85}
```

Use the returned studentId for GET, PUT and DELETE on /students/{id}. GET /students lists records. Repeat the POST to see a 409 response. A blank name, invalid email or marks outside 0–100 should return 400. A missing ID should return 404.

Import postman/Student-Management.postman_collection.json into Postman and run the requests in order. Update the ID in the collection if the created ID differs from 1. Other examples include /students/page?page=0&size=5&sort=marks, /students/department?name=IT and /students/top?minimum=80.

POST /relations with {"name":"Asha","city":"Pune","department":"IT","courses":["Java"]}. GET /relations/{id} and /relations/department/IT to inspect the JPA relationship example.

## React

With the student service running, open a second terminal.

```powershell
cd frontend-react
npm install
npm test
npm run build
npm run dev
```

Open the URL printed by Vite. Visit Students, open a detail page, and use Practice for the counter, calculator, search, refs and forms. Inspect the browser console for lifecycle logs. API CRUD connects to port 8081. Manage courses and Manage marks require the gateway and services below.

## Angular

```powershell
cd frontend-angular
npm install
npm test
npm run build
npm start
```

Open http://localhost:4200 . Check Bindings, change the department filter, select a card and inspect console lifecycle logs. Register a student, open Students, sort the table, use its paginator and open a detail page. The backend must be running on 8081.

## TypeScript and Node

```powershell
cd typescript-lab
npm install
npm run build
npm start
```

The terminal prints student results and an average. In another terminal run `cd node-lab` from the project root and `npm start`. Open http://localhost:3001/students to view JSON.

## Microservices and gateway

Use a separate terminal for each service. From the project root run the following commands one at a time, leaving each process running.

```powershell
cd backend/eureka-server
mvn spring-boot:run
```

In a new terminal from the project root:

```powershell
cd backend/student-service
$env:EUREKA_ENABLED="true"
mvn spring-boot:run
```

Start backend/course-service, backend/marks-service and backend/api-gateway with `mvn spring-boot:run` in their own terminals. Set EUREKA_ENABLED to true in the marks terminal. Open http://localhost:8761 and allow registration to complete. Compare http://localhost:8081/students and http://localhost:8080/api/students. Use /api/courses and /api/marks on port 8080 for the other services.

Call http://localhost:8081/students/courses while Course Service is running. Stop Course Service and repeat after discovery updates. The fallback returns a message. Restart the service and retry after the configured wait duration.

The standalone monolith runs from backend/monolith with `mvn test` and `mvn spring-boot:run`. Visit http://localhost:8085/departments and POST to /students, /courses and /marks. Marks require existing student and course IDs.

## Kafka and MySQL

From backend, run `docker compose up -d`. The Compose file starts MySQL and Kafka. MySQL is mapped to host port 13306 by default. Set MYSQL_PORT before starting Compose to choose a different host port. Create the student-events topic if automatic creation is disabled. Enable events in the student and marks terminals before starting the services using `$env:LAB_EVENTS="true"`. If the property is not picked up, pass `--spring-boot.run.arguments=--lab.events=true` to Maven. Create a student and inspect /marks and /notifications on port 8083.

The services default to H2. To use MySQL, set DB_URL to jdbc:mysql://localhost:13306/studentdb for Student Service, coursedb for Course Service, and marksdb for Marks Service. Use your chosen host port if MYSQL_PORT was changed. Set DB_USER to root and DB_PASSWORD to the Compose password in each terminal. Restart the services. Query the tables using a MySQL client. Stop containers with `docker compose down` from backend.

## Evidence and limitations

Actual screenshots are in [documentation/screenshots](documentation/screenshots/) and the silent [walkthrough video](documentation/capstone-walkthrough.mp4) is in documentation. The video uses the captured screenshots and recorded results. Authentication and authorization exercises are not implemented. GitHub publication was blocked by the sign-in page.

## Repeat the live integration demonstration

From the project root, package the five services, start the containers, and run the demonstration script.

```powershell
foreach ($name in @("student-service","course-service","marks-service","eureka-server","api-gateway")) {
  Push-Location "backend/$name"
  try { mvn package -DskipTests; if ($LASTEXITCODE -ne 0) { throw "Packaging failed: $name" } }
  finally { Pop-Location }
}
docker compose -p student-labs-demo -f backend/compose.yaml up -d
docker compose -p student-labs-demo -f backend/compose.yaml exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --if-not-exists --topic student-events --partitions 1 --replication-factor 1
.\scripts\live-demo.ps1 -HoldSeconds 120
docker compose -p student-labs-demo -f backend/compose.yaml stop
```

The script starts its own Java processes on ports 18080–18083 and 18761, checks the workflow, and stops those processes afterward. It uses MySQL port 13306 and Kafka port 9092. Results are written to `artifacts/live-demo/results.txt`. If Java is not on PATH, pass its full executable path using `-Java`.
