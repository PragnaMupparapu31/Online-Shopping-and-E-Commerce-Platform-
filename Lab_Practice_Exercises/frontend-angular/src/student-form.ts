import {Validators} from '@angular/forms';
import type {FormBuilder} from '@angular/forms';

export function createStudentForm(fb:FormBuilder) {
 return fb.nonNullable.group({
  studentName:['',[Validators.required,Validators.minLength(2)]],
  department:['',Validators.required],
  email:['',[Validators.required,Validators.email]],
  marks:[0,[Validators.min(0),Validators.max(100),Validators.pattern(/^[0-9]+$/)]]
 });
}
