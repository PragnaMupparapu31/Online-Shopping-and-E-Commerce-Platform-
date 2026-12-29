# 04 Exception Handling and REST API Validation

Source location: `backend/student-service` relative to the project root.

## Solution

Student fields carry validation annotations. Errors maps missing records to 404, duplicates to 409 and invalid input to 400.

## Exercises

### Exercise 1

Exercise 1: Create custom exceptions:

Use the implementation and demonstration described above.

### Exercise 2

Exercise 2: Implement global exception handling using @ControllerAdvice and @ExceptionHandler.

Use the implementation and demonstration described above.

### Exercise 3

Exercise 3: Add validation:

Use the implementation and demonstration described above.

## Verification

Follow [TESTING.md](../../TESTING.md) for commands and expected behavior.
