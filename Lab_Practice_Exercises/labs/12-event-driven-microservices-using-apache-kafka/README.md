# 12 Event-Driven Microservices using Apache Kafka

Source location: `documentation/architecture.md` relative to the project root.

## Solution

The student transaction publishes a registration event after commit. With events enabled, Kafka carries the student ID to Marks Service, which creates a marks record and notification.

## Exercises

### Exercise 1

Exercise 1: Set up Kafka and start the broker.

Use the implementation and demonstration described above.

### Exercise 2

Exercise 2: Create a Kafka topic named student-events.

Use the implementation and demonstration described above.

### Exercise 3

Exercise 3: Create a Kafka Producer.

Use the implementation and demonstration described above.

### Exercise 4

Exercise 4: Send a student registration event.

Use the implementation and demonstration described above.

### Exercise 5

Exercise 5: Create a Kafka Consumer.

Use the implementation and demonstration described above.

### Exercise 6

Exercise 6: Receive and display the student registration event.

Use the implementation and demonstration described above.

### Exercise 7

Exercise 7: Integrate Kafka with Student Service and Marks Service.

Use the implementation and demonstration described above.

## Verification

Follow [TESTING.md](../../TESTING.md) for commands and expected behavior.
