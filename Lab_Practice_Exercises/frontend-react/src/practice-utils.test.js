import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateMarks, validateRegistration, searchStudents} from './practice-utils.js';

test('calculates totals, average and result', () => {
  assert.deepEqual(calculateMarks('80, 90, 70'), {total: 240, average: 80, result: 'Pass'});
  assert.equal(calculateMarks('20, 30').result, 'Fail');
});
test('rejects empty and out-of-range marks', () => {
  for (const input of ['', '80,', '101', '-1', 'abc']) assert.equal(calculateMarks(input), null);
});
test('validates registration', () => {
  const form = {studentName:'Asha', roll:'1234', email:'asha@example.com', department:'IT', gender:'Female'};
  assert.deepEqual(validateRegistration(form), {});
  assert.ok(validateRegistration({...form, roll:'abc', email:'wrong'}).roll);
  assert.ok(validateRegistration({...form, studentName:' '}).studentName);
});
test('search ignores case and surrounding spaces', () => {
  assert.deepEqual(searchStudents([{studentName:'Asha'},{studentName:'Ravi'}], ' ASH '), [{studentName:'Asha'}]);
});
