# 11 Circuit Breaker using Resilience4J

Source location: `documentation/architecture.md` relative to the project root.

## Solution

CourseLookup wraps the Feign call in the courses circuit breaker. Stop Course Service and repeat the lookup to observe the fallback. Retry after the configured wait duration.

## Exercises

### Exercise 1

Exercise 1: Integrate Resilience4J into Student Service.

Use the implementation and demonstration described above.

### Exercise 2

Exercise 2: Configure:

Use the implementation and demonstration described above.

### Exercise 3

Exercise 3: Simulate Course Service failure.

Use the implementation and demonstration described above.

### Exercise 4

Exercise 4: Verify fallback response.

Use the implementation and demonstration described above.

### Exercise 5

Exercise 5: Observe circuit breaker states:

Use the implementation and demonstration described above.

## Verification

Follow [TESTING.md](../../TESTING.md) for commands and expected behavior.
