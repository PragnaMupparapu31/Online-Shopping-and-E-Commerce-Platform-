USE studentdb;
SELECT student_id, student_name, department, email, marks FROM students ORDER BY student_name;
SELECT * FROM students WHERE department = 'IT';
SELECT * FROM students WHERE marks > 80 ORDER BY marks DESC;
SELECT department, COUNT(*) AS student_count, AVG(marks) AS average_marks
FROM students GROUP BY department;

USE coursedb;
SELECT * FROM course;

USE marksdb;
SELECT student_id, score FROM mark ORDER BY score DESC;
SELECT student_id, message, created_at FROM notification;
