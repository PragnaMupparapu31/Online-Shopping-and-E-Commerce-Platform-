export function calculateMarks(input) {
  const parts = input.split(',').map(part => part.trim());
  if (!parts.length || parts.some(part => part === '')) return null;
  const marks = parts.map(Number);
  if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) return null;
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;
  return {total, average, result: average >= 40 ? 'Pass' : 'Fail'};
}

export function validateRegistration(form) {
  const errors = {};
  for (const field of ['studentName', 'roll', 'email', 'department', 'gender']) {
    if (!String(form[field] ?? '').trim()) errors[field] = 'Required';
  }
  if (!/^\d{4,10}$/.test(form.roll ?? '')) errors.roll = 'Use 4 to 10 digits';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email ?? '')) errors.email = 'Enter a valid email';
  return errors;
}

export function searchStudents(students, query) {
  return students.filter(student => student.studentName.toLowerCase().includes(query.trim().toLowerCase()));
}
