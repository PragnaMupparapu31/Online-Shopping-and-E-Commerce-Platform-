# GenAI evaluation examples

## REST test cases

Prompt: Generate cases for POST /students with name, department, email and marks.

Expected cases include valid input (201), blank name (400), malformed email (400), marks -1 or 101 (400), and repeated email (409). Verify with Postman and MockMvc.

## Exception explanation

A 404 from StudentNotFoundException means the requested ID is absent. Check the ID, inspect the database and verify that the client targets the intended service.

## SQL verification

```sql
SELECT * FROM students WHERE department = 'IT';
SELECT * FROM students WHERE marks > 80 ORDER BY marks DESC;
SELECT COUNT(*) FROM students;
```

Check the table and column names against schema.sql and compare results with the stored rows.

## Service review

StudentService checks duplicate emails and missing IDs. Concurrent duplicate requests can still hit the database unique constraint. Production handling should map that constraint violation to a conflict response. Review tests after changes.

## Documentation and debugging

Generate a description of each endpoint from the controller annotations. Compare descriptions with Swagger UI. For a failed frontend request inspect the browser network response, proxy target and backend logs. These examples require verification against actual execution.
