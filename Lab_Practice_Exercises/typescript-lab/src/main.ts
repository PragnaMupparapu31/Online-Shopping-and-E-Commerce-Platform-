interface Identified {id:number}
class Person {constructor(public id:number,public name:string){}}
class Student extends Person implements Identified{
 constructor(id:number,name:string,public marks:number){super(id,name)}
 result():string{return this.marks>=40?'Pass':'Fail'}
}
const students:Student[]=[new Student(1,'Asha',85),new Student(2,'Ravi',35)];
function average(items:Student[]):number{return items.length?items.reduce((sum,s)=>sum+s.marks,0)/items.length:0}
for(const s of students){console.log(s.id,s.name,s.marks,s.result())}
console.log('Average',average(students));
