# JPA relationship example

The entities in backend/student-service/src/main/java/lab/relations map StudentProfile to Address with OneToOne, Department with ManyToOne and Course with ManyToMany. Department exposes the inverse OneToMany collection and Course exposes the inverse ManyToMany collection.

POST /relations with the following JSON after starting Student Service.

    {"name":"Asha","city":"Pune","department":"IT","courses":["Java","SQL"]}

The response contains the new profile ID, address city, department and course titles. GET /relations/{id} loads the graph. GET /relations/department/IT runs a JPQL query for matching student names.

The owning side stores the relationship. Reverse collections are excluded from JSON to avoid recursive responses. The example is separate from the basic student CRUD model.
