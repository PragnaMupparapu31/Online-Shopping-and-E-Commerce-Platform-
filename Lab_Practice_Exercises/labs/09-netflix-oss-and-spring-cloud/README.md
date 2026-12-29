# 09 Netflix OSS and Spring Cloud

Source location: `backend/eureka-server` relative to the project root.

## Solution

Eureka tracks service instances. CourseClient uses Feign to call Course Service through the load balancer. Start the discovery server before the clients.

## Exercises

### Exercise 1

Exercise 1: Create a Eureka Discovery Server.

Use the implementation and demonstration described above.

### Exercise 2

Exercise 2: Register Student Service with Eureka.

Use the implementation and demonstration described above.

### Exercise 3

Exercise 3: Register Course Service with Eureka.

Use the implementation and demonstration described above.

### Exercise 4

Exercise 4: Register Marks Service with Eureka.

Use the implementation and demonstration described above.

### Exercise 5

Exercise 5: Verify all registered services through the Eureka dashboard.

Use the implementation and demonstration described above.

### Exercise 6

Exercise 6: Implement service-to-service communication using Spring Cloud LoadBalancer and OpenFeign.

Use the implementation and demonstration described above.

## Verification

Follow [TESTING.md](../../TESTING.md) for commands and expected behavior.
