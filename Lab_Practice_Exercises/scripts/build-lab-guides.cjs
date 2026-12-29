const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'EXERCISE-INDEX.md'), 'utf8').replace(/^\uFEFF/, '');
const guide = fs.readFileSync(path.join(root, 'EXERCISE-GUIDE.md'), 'utf8');
const sections = [...index.matchAll(/^## (.+)\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
const locations = [...guide.matchAll(/^## (\d+) (.+)\r?\n[\s\S]*?Location: `([^`]+)`/gm)];
const notes = [
 'StudentController maps HTTP verbs to StudentService. The service assigns IDs, checks duplicates and uses the repository for persistence.',
 'StudentRepository extends JpaRepository. Derived methods filter by department, name and marks. The default database is H2; set the MySQL connection variables described in TESTING.md for the MySQL exercise.',
 'The page endpoint uses PageRequest and Sort. The top endpoint runs a JPQL query. The relations endpoint persists a profile with an address, department and courses.',
 'Student fields carry validation annotations. Errors maps missing records to 404, duplicates to 409 and invalid input to 400.',
 'StudentServiceTest mocks the repository and verifies calls. StudentControllerTest and StudentExercisesTest exercise HTTP responses with MockMvc and an in-memory database.',
 'Springdoc discovers the controller operations and request model. Start the student service and expand the operations in Swagger UI.',
 'The monolith in backend/monolith has student, course, marks and department modules in one process. Marks calls the student and course modules directly. Compare with the service architecture diagram.',
 'Run the student, course and marks projects separately on ports 8081, 8082 and 8083. Each project owns its own persistence configuration.',
 'Eureka tracks service instances. CourseClient uses Feign to call Course Service through the load balancer. Start the discovery server before the clients.',
 'Gateway routes match /api/students, /api/courses and /api/marks. StripPrefix removes /api before forwarding to the discovered service.',
 'CourseLookup wraps the Feign call in the courses circuit breaker. Stop Course Service and repeat the lookup to observe the fallback. Retry after the configured wait duration.',
 'The student transaction publishes a registration event after commit. With events enabled, Kafka carries the student ID to Marks Service, which creates a marks record and notification.',
 'See documentation/genai.md for generated test cases, an exception explanation, SQL examples and a service review. Compare each suggestion with the source and tests.',
 'The backend folders form the mini-project. Start discovery, the three services and gateway, then import the Postman collection. Database scripts and architecture are in database and documentation.',
 'The Vite project uses package.json for dependencies, main.jsx for mounting and App.jsx for the application. Welcome displays a sample student.',
 'Header and Footer wrap the routed content. StudentList composes five StudentCard instances and StudentDetails uses the route ID.',
 'Practice uses state for the counter, marks input and search. calculateMarks returns the total, average and pass result; searchStudents filters the sample records.',
 'Practice demonstrates click, change and submit handlers. A ref focuses or reads an input. LifecycleDemo logs class lifecycle callbacks and effects log mount, updates and cleanup.',
 'Registration demonstrates controlled state and uncontrolled FormData. Required fields, email and roll number are checked before displaying submitted values.',
 'withLogger wraps StudentList and CourseList and logs lifecycle events. RenderExample accepts a render function. A normal component renders its own UI, while the other patterns reuse behavior or rendering.',
 'React Router renders home, student, course and about pages. Preferences provides shared text-size state. Authentication and protected-route exercises are not implemented.',
 'StudentLayout uses Outlet for nested routes and StudentDetails reads the dynamic ID. The Node lab demonstrates CommonJS modules, npm scripts, buffers, streams and filesystem access.',
 'API CRUD calls the student service through the Vite proxy. Register, search, edit and delete records. The UI displays loading and request errors.',
 'The TypeScript lab defines an interface, a Person base class and a Student subclass. It iterates a typed array and calculates the average.',
 'The Angular CLI project has source under src, a main.ts bootstrap and angular.json build settings. Header, footer, home and student components compose the application.',
 'Profile uses interpolation, property binding, click events and ngModel. Change the department filter and select a student card.',
 'Profile demonstrates modern control flow and traditional structural directives, class and style bindings, and built-in case, date, currency and number pipes.',
 'StudentCard receives a Student through Input and emits selection through Output. Profile renders a card for each filtered student.',
 'Profile logs initialization, changes, checks and view/content hooks. HomeComponent changes its input. Navigation away triggers cleanup in ngOnDestroy.',
 'StudentService owns HTTP CRUD methods and is injected into the dashboard, details and form components. Dependency injection supplies the service instance.',
 'Routes connect home, student list, dynamic details and registration. RouterLink and RouterOutlet handle navigation. HttpClient retrieves records through the development proxy.',
 'FormPage demonstrates reactive and template-driven forms. The reactive form validates required fields, name length, email and marks range and submits through StudentService.',
 'The Material dashboard uses a toolbar, side navigation, table, sort, paginator, form fields, inputs, buttons and a help dialog. The table is backed by MatTableDataSource.',
 'The capstone uses Student Management. The architecture diagram identifies frontend, gateway, discovery, services, databases and the registration event.',
 'Student, course and marks services expose REST operations backed by JPA. Use the gateway and Postman collection to exercise them. MySQL scripts are under database.',
 'Eureka registers services, Gateway routes requests, and Feign calls Course Service. Authentication and authorization exercises are not implemented.',
 'The React application provides student registration and CRUD plus course and marks management screens. The latter use the gateway.',
 'Kafka publishes student registration IDs and Marks Service consumes them to create a marks record and notification. CourseLookup demonstrates circuit breaking and fallback.',
 'JUnit, Mockito and MockMvc cover service and HTTP behavior. React utility tests cover calculation, validation and search. The GenAI review and debugging examples are in documentation/genai.md.',
 'Demonstrate the problem, architecture, database, REST APIs, frontend, discovery, events and fallback using TESTING.md. Capture actual screenshots and record a live demonstration. Remote publication is not included.'
];
if (sections.length !== locations.length || sections.length !== notes.length) {
 throw new Error('Section counts do not match: ' + sections.length + ', ' + locations.length + ', ' + notes.length);
}
const labs = path.join(root, 'labs');
fs.mkdirSync(labs, {recursive:true});
for (let i=0;i<sections.length;i++) {
 const title=sections[i][1].trim();
 const number=String(i+1).padStart(2,'0');
 const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
 const dir=path.join(labs, number+'-'+slug);
 fs.mkdirSync(dir,{recursive:true});
 const items=sections[i][2].split(/\r?\n/).filter(line=>line.startsWith('- '));
 let body=items.map((line,j)=>'### Exercise '+(j+1)+'\n\n'+line.slice(2)+'\n\n'+
  (line.includes('not implemented')?'This exercise remains incomplete.':'Use the implementation and demonstration described above.')).join('\n\n');
 if (i===39) body=['Project introduction and problem statement','Architecture and database design',
  'Frontend application and REST APIs','Microservice communication','Kafka and circuit breaker demonstration',
  'Testing and documentation','Repository URL and submission evidence'].map((item,j)=>
   '### Demonstration '+(j+1)+'\n\n'+item+'\n\nSee [capstone-demo.md](../../documentation/capstone-demo.md) for the demonstration sequence.').join('\n\n');
 fs.writeFileSync(path.join(dir,'README.md'),'# '+number+' '+title+'\n\nSource location: `'+locations[i][3]+'` relative to the project root.\n\n## Solution\n\n'+notes[i]+'\n\n## Exercises\n\n'+body+'\n\n## Verification\n\nFollow [TESTING.md](../../TESTING.md) for commands and expected behavior.\n');
}
console.log('Wrote '+sections.length+' lab guides');
