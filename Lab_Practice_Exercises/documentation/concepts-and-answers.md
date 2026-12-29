# Written exercise answers

## REST and persistence

GET retrieves the student collection or a single student. POST creates a student and returns 201. PUT replaces the editable fields of an existing student and returns 200. DELETE removes an existing student and returns 204. Missing IDs produce 404. Duplicate email addresses produce 409. Invalid fields produce 400.

The controller handles HTTP input and output. The service owns the student operations. The repository translates persistence calls into database operations. Spring Data generates implementations for derived methods such as `findByDepartment`, while `topStudents` uses an explicit JPQL query over the Student entity.

Pagination limits the number of results returned at once. The page index starts at zero. Sorting by `studentName` or `marks` determines the order before the page is returned.

## Relationships

A student profile owns one address. Many student profiles may belong to one department. Students and courses have a many-to-many relationship represented by a join table. The owning side controls the foreign key or join table. The `/relations` example persists these mappings separately from the basic student API.

## Testing

JUnit runs test methods and assertions. Mockito replaces a dependency with a controllable mock. The service tests arrange repository responses with `when` and `thenReturn`, then use `verify` to check calls. MockMvc exercises controller mappings, validation and HTTP status codes within the Spring test context.

## Monolith and microservices

The monolith runs student, course, marks and department modules in one process. Direct method calls make local coordination simple. The microservices version deploys student, course and marks independently. Communication crosses process boundaries, so discovery, routing, timeouts and failure handling matter.

Eureka provides service registration and discovery. The gateway accepts a client path and forwards it to the matching service. Feign provides a typed HTTP client for the course lookup. LoadBalancer chooses a service instance. A circuit breaker returns a fallback after failures reach its threshold. After the wait duration, a trial call can determine whether to close the breaker.

## Events

Student registration commits the student record and then publishes an event when event processing is enabled. Kafka stores the event in the student-events topic. Marks Service consumes the student ID and creates an initial marks record and notification. The consumer can receive an event more than once, so a production implementation should add durable deduplication.

## React composition

Props pass values from parent to child. State stores values that change during interaction. StudentCard receives a student through props. The practice page uses state for the counter, calculator and search.

A regular component renders UI. A higher order component accepts a component and returns a component with additional behavior. The withLogger wrapper logs mounting and cleanup. A render prop is a function that supplies rendered content to a component.

An input is controlled when React state supplies its value. An uncontrolled input keeps its value in the DOM and can be read using FormData. Both registration examples validate required fields, email and roll number.

Class components use componentDidMount, componentDidUpdate and componentWillUnmount for lifecycle work. Effects can run after rendering and return cleanup functions. The Practice page logs these transitions to the browser console.

## Routing and Node

React Router selects a component for a URL. StudentLayout renders its child route through Outlet. The student ID comes from the dynamic route parameter. The Node lab uses CommonJS modules and the built-in HTTP server. npm runs scripts and manages packages. A Buffer holds bytes, a stream transfers data in chunks, and the filesystem module reads files.

## TypeScript

The Student class extends Person and implements Identified. Typed arrays hold Student objects. The average function uses reduce to total marks, a condition handles an empty list, and a loop prints each student's result.

## Angular

Interpolation displays values. Property binding supplies a value to an element property. Event binding responds to user actions. Two-way binding with ngModel keeps a form field and its component value synchronized.

Profile demonstrates @if, @for and @switch alongside ngIf, ngFor and ngSwitch. ngClass and ngStyle set presentation. The uppercase, lowercase, date, currency and number pipes format displayed values.

StudentCard receives an input and emits a selected student through an output. HomeComponent changes Profile's input so ngOnChanges can be observed. Initialization starts a timer and destruction clears it. The other lifecycle hooks log content and view checks.

StudentService is provided by Angular's injector and exposes HTTP CRUD operations. RouterLink creates navigation links and RouterOutlet renders the selected route. Reactive forms define validators in the component. Template-driven forms declare validation in the template.

The Material dashboard uses a toolbar, sidenav, table, sort headers, paginator and help dialog. FormPage uses Material form fields, inputs and buttons.
