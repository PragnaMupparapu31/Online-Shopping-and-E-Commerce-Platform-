import '@angular/compiler';
import {FormBuilder} from '@angular/forms';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createStudentForm} from '../src/student-form.ts';

test('registration requires a name, department and email', () => {
 const form=createStudentForm(new FormBuilder());
 assert.equal(form.invalid,true);
 assert.equal(form.controls.studentName.hasError('required'),true);
 form.setValue({studentName:'Asha',department:'IT',email:'asha@example.com',marks:85});
 assert.equal(form.valid,true);
});
test('registration rejects invalid email and marks', () => {
 const form=createStudentForm(new FormBuilder());
 form.setValue({studentName:'Asha',department:'IT',email:'invalid',marks:101});
 assert.equal(form.controls.email.hasError('email'),true);
 assert.equal(form.controls.marks.hasError('max'),true);
 form.controls.marks.setValue(-1);
 assert.equal(form.controls.marks.hasError('min'),true);
});
