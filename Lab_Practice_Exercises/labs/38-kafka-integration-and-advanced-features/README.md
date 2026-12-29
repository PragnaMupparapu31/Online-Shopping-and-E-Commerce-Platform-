# 38 Kafka Integration and Advanced Features

Source location: `documentation/architecture.md` relative to the project root.

## Solution

Kafka publishes student registration IDs and Marks Service consumes them to create a marks record and notification. CourseLookup demonstrates circuit breaking and fallback.

## Exercises

### Exercise 1

Exercise 1: Integrate Kafka Producer and Consumer.

Use the implementation and demonstration described above.

### Exercise 2

Exercise 2: Publish Student Registration events.

Use the implementation and demonstration described above.

### Exercise 3

Exercise 3: Consume events in another microservice.

Use the implementation and demonstration described above.

### Exercise 4

Exercise 4: Implement notification functionality.

Use the implementation and demonstration described above.

### Exercise 5

Exercise 5: Implement Resilience4J Circuit Breaker.

Use the implementation and demonstration described above.

### Exercise 6

Exercise 6: Test application behavior when one microservice is unavailable.

Use the implementation and demonstration described above.

## Verification

Follow [TESTING.md](../../TESTING.md) for commands and expected behavior.
