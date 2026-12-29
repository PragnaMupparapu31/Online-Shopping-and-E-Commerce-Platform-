import {ViewChild} from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {MatSort} from '@angular/material/sort';
import {MatPaginator} from '@angular/material/paginator';
import {MatDialog,MatDialogRef} from '@angular/material/dialog';
import {createStudentForm} from './student-form';
import {Component,Injectable,Input,Output,EventEmitter,OnInit,OnChanges,OnDestroy,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked,inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule,ReactiveFormsModule,FormBuilder,Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {Routes,RouterLink,RouterOutlet,ActivatedRoute} from '@angular/router';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatTableModule} from '@angular/material/table';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSortModule} from '@angular/material/sort';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
export interface Student{studentId?:number;studentName:string;department:string;email:string;marks:number}
@Injectable({providedIn:'root'})
export class StudentService{
 private http=inject(HttpClient); private base='/api/students';
 getStudents(){return this.http.get<Student[]>(this.base)}
 getStudentById(id:number){return this.http.get<Student>(this.base+'/'+id)}
 addStudent(s:Student){return this.http.post<Student>(this.base,s)}
 updateStudent(id:number,s:Student){return this.http.put<Student>(this.base+'/'+id,s)}
 deleteStudent(id:number){return this.http.delete<void>(this.base+'/'+id)}
}
@Component({selector:'student-card',standalone:true,template:`<article>{{student.studentName}} · {{student.department}} · {{student.marks}} <button (click)="selected.emit(student)">Select</button></article>`})
export class StudentCard{@Input({required:true}) student!:Student; @Output() selected=new EventEmitter<Student>()}
@Component({selector:'app-profile',standalone:true,imports:[CommonModule,StudentCard,FormsModule],template:`<h2>Component communication and binding</h2><input [(ngModel)]="department" placeholder="Department">
 @if(selected){<p>Selected {{selected.studentName}}</p>}
 @for(s of filtered;track s.studentId){<student-card [student]="s" (selected)="selected=$event"/>}
 @switch(mode){@case('list'){<p>List mode</p>}@default{<p>Other mode</p>}}
 <button (click)="mode='list'">List mode</button>
 <div *ngIf="selected" [ngClass]="{'highlight':selected}" [ngStyle]="{color:'navy'}">{{selected.studentName | uppercase}} {{selected.studentName | lowercase}} {{today | date}} {{selected.marks | currency:'USD'}} {{selected.marks | number:'1.0-1'}}</div>
 <p *ngFor="let s of filtered">{{s.studentName}}</p><div [ngSwitch]="mode"><span *ngSwitchCase="'list'">Traditional switch</span><span *ngSwitchDefault>Default</span></div>
 <button [disabled]="!selected" (click)="selected=undefined">Clear selection</button>`})
export class Profile implements OnInit,OnChanges,OnDestroy,DoCheck,AfterContentInit,AfterContentChecked,AfterViewInit,AfterViewChecked{
 @Input() department=''; selected?:Student; mode='list'; today=new Date(); timer?:ReturnType<typeof setInterval>;
 students:Student[]=[{studentId:1,studentName:'Asha',department:'IT',email:'asha@example.com',marks:85},{studentId:2,studentName:'Ravi',department:'ECE',email:'ravi@example.com',marks:72}];
 get filtered(){return this.students.filter(s=>s.department.toLowerCase().includes(this.department.toLowerCase()))}
 ngOnInit(){console.log('ngOnInit');this.timer=setInterval(()=>{},60000)}
 ngOnChanges(){console.log('ngOnChanges')} ngDoCheck(){console.log('ngDoCheck')}
 ngAfterContentInit(){console.log('ngAfterContentInit')} ngAfterContentChecked(){console.log('ngAfterContentChecked')}
 ngAfterViewInit(){console.log('ngAfterViewInit')} ngAfterViewChecked(){console.log('ngAfterViewChecked')}
 ngOnDestroy(){clearInterval(this.timer);console.log('ngOnDestroy')}
}
@Component({standalone:true,imports:[CommonModule,FormsModule,ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatButtonModule],template:`<h2>Student registration</h2>
 <form [formGroup]="form" (ngSubmit)="save()">
 @for(k of keys;track k){<mat-form-field><mat-label>{{k}}</mat-label><input matInput [formControlName]="k" [type]="k==='marks'?'number':'text'"></mat-form-field>
 @if(form.get(k)?.invalid && form.get(k)?.touched){<p>Enter a valid {{k}}</p>}}
 <button mat-raised-button [disabled]="form.invalid">Save</button></form>
 <h3>Template-driven registration</h3>
 <form #f="ngForm" (ngSubmit)="saveTemplate()">
 <label>Student name <input name="studentName" [(ngModel)]="templateStudent.studentName" required minlength="2"></label>
 <label>Department <input name="department" [(ngModel)]="templateStudent.department" required></label>
 <label>Email <input name="email" type="email" [(ngModel)]="templateStudent.email" required email></label>
 <label>Marks <input name="marks" type="number" [(ngModel)]="templateStudent.marks" required min="0" max="100"></label>
 @if(f.invalid && f.touched){<p>Complete all fields with a valid email and marks from 0 to 100.</p>}
 <button [disabled]="f.invalid">Submit</button></form>
 <p>{{message}}</p>`})
export class FormPage{
 private fb=inject(FormBuilder);private api=inject(StudentService);
 keys=['studentName','department','email','marks'];message='';
 templateStudent:Student={studentName:'',department:'',email:'',marks:0};
 form=createStudentForm(this.fb);
 save(){if(this.form.valid)this.api.addStudent(this.form.getRawValue()).subscribe({next:()=>this.message='Saved',error:e=>this.message=e.message})}
 saveTemplate(){this.api.addStudent(this.templateStudent).subscribe({next:()=>{this.message='Saved';this.templateStudent={studentName:'',department:'',email:'',marks:0}},error:e=>this.message=e.message})}
}
@Component({standalone:true,imports:[CommonModule,RouterLink,MatTableModule,MatPaginatorModule,MatSortModule,MatButtonModule,MatDialogModule],template:`<h2>Student dashboard</h2><a routerLink="/add-student">Add student</a>
 @if(loading){<p>Loading…</p>} @if(error){<p>{{error}}</p>}
 <button mat-raised-button (click)="help()">Dashboard help</button>
 <table mat-table [dataSource]="data" matSort>
 @for(c of columns;track c){<ng-container [matColumnDef]="c"><th mat-header-cell *matHeaderCellDef mat-sort-header>{{c}}</th><td mat-cell *matCellDef="let s"><a [routerLink]="['/students',s.studentId]">{{s[c]}}</a></td></ng-container>}
 <tr mat-header-row *matHeaderRowDef="columns"></tr><tr mat-row *matRowDef="let row;columns:columns"></tr></table>
 <mat-paginator [length]="rows.length" [pageSize]="5" [pageSizeOptions]="[5,10,20]"/>
 `})
export class StudentComponent implements OnInit,AfterViewInit{
 @ViewChild(MatSort) sort!:MatSort; @ViewChild(MatPaginator) paginator!:MatPaginator;
 data=new MatTableDataSource<Student>([]); dialog=inject(MatDialog);
 ngAfterViewInit(){this.data.sort=this.sort;this.data.paginator=this.paginator}
 help(){this.dialog.open(HelpDialog)}
 api=inject(StudentService);rows:Student[]=[];columns=['studentId','studentName','department','marks'];loading=true;error='';
 ngOnInit(){this.api.getStudents().subscribe({next:r=>{this.rows=r;this.data.data=r;this.loading=false},error:e=>{this.error=e.message;this.loading=false}})}
}
@Component({standalone:true,template:`<h2>Dashboard help</h2><p>Sort columns using the headers and change pages with the paginator.</p><button (click)="ref.close()">Close</button>`})
export class HelpDialog{ref=inject(MatDialogRef<HelpDialog>)}
@Component({standalone:true,imports:[CommonModule,FormsModule],template:`<h2>Student details</h2><pre>{{student | json}}</pre>
 <input [(ngModel)]="student.studentName"><button (click)="update()">Update</button><button (click)="remove()">Delete</button><p>{{message}}</p>`})
export class Details implements OnInit{
 api=inject(StudentService);route=inject(ActivatedRoute);student:Student={studentName:'',department:'',email:'',marks:0};message='';
 ngOnInit(){this.route.paramMap.subscribe(p=>this.api.getStudentById(Number(p.get('id'))).subscribe({next:s=>this.student=s,error:e=>this.message=e.message}))}
 update(){this.api.updateStudent(this.student.studentId!,this.student).subscribe({next:s=>{this.student=s;this.message='Updated'},error:e=>this.message=e.message})}
 remove(){this.api.deleteStudent(this.student.studentId!).subscribe({next:()=>this.message='Deleted',error:e=>this.message=e.message})}
}
@Component({selector:'lab-header',standalone:true,imports:[MatToolbarModule],template:`<mat-toolbar>Student Management</mat-toolbar>`})
export class HeaderComponent{}
@Component({selector:'lab-footer',standalone:true,template:`<footer>Student Management Lab</footer>`})
export class FooterComponent{}
@Component({standalone:true,imports:[Profile],template:`<h1>Student Management Home</h1>
 <button (click)="department=department==='IT'?'ECE':'IT'">Change department input</button>
 <app-profile [department]="department"/>`})
export class HomeComponent{department='IT'}
@Component({selector:'app-root',standalone:true,imports:[RouterLink,RouterOutlet,MatSidenavModule,HeaderComponent,FooterComponent],template:`<lab-header/>
 <mat-sidenav-container><mat-sidenav mode="side" [opened]="true">
 <nav><a routerLink="/home">Home</a> <a routerLink="/students">Students</a> <a routerLink="/add-student">Register</a> <a routerLink="/profile">Bindings</a></nav>
 </mat-sidenav><mat-sidenav-content><main><router-outlet/></main></mat-sidenav-content></mat-sidenav-container>
 <lab-footer/>`})
export class App{}
export const routes:Routes=[{path:'home',component:HomeComponent},{path:'students',component:StudentComponent},{path:'students/:id',component:Details},{path:'add-student',component:FormPage},{path:'profile',component:Profile},{path:'',redirectTo:'home',pathMatch:'full'}];
