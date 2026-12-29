import ServiceManager from './ServiceManager';
import React,{useState,useEffect,useRef,createContext,useContext} from 'react';
import {Routes,Route,Link,Outlet,useParams,useNavigate} from 'react-router-dom';
import {students as seed} from './data';
import {calculateMarks,validateRegistration,searchStudents} from './practice-utils.js';
const DemoContext=createContext(null);
function Preferences({children}){const [large,setLarge]=useState(false);return <DemoContext.Provider value={{large,setLarge}}>{children}</DemoContext.Provider>}
function PreferenceToggle(){const {large,setLarge}=useContext(DemoContext);return <button onClick={()=>{document.documentElement.style.fontSize=large?"16px":"20px";setLarge(!large)}}>{large?"Normal text":"Large text"}</button>}
export function withLogger(Component){return function Logged(props){useEffect(()=>{console.log('Mounted',Component.name);return ()=>console.log('Unmounted',Component.name)},[]);return <Component {...props}/>}}
export function StudentCard({student:s}){return <article><strong>{s.studentName}</strong><p>#{s.studentId} · {s.department} · {s.marks}</p><Link to={'/students/'+s.studentId}>Details</Link></article>}
function StudentList(){return <div>{seed.map(s=><StudentCard key={s.studentId} student={s}/>)}</div>}
function CourseList(){return <p>Courses: Java, Databases, Web Development</p>}
const LoggedStudents=withLogger(StudentList),LoggedCourses=withLogger(CourseList);
function StudentDetails(){const {id}=useParams();const s=seed.find(x=>x.studentId===Number(id));return s?<StudentCard student={s}/>:<p>Student not found.</p>}
function Header(){return <header><h1>Student Management Lab</h1><nav>{[['/','Home'],['/students','Students'],['/courses','Courses'],['/practice','Practice'],['/live','API CRUD'],['/manage/courses','Manage courses'],['/manage/marks','Manage marks'],['/about','About']].map(([p,n])=><Link key={p} to={p}>{n}</Link>)}</nav></header>}
function Footer(){return <footer>Student Management Practice</footer>}
function Welcome(){return <><h2>Welcome</h2><p>Student: {seed[0].studentName}, {seed[0].department}</p></>}
function Practice(){
 const [count,setCount]=useState(0),[marks,setMarks]=useState(''),[query,setQuery]=useState(''),[result,setResult]=useState(null),[selected,setSelected]=useState(null);
 const input=useRef(null),[read,setRead]=useState('');
 useEffect(()=>{console.log('Practice mounted');return ()=>console.log('Practice unmounted')},[]);
 useEffect(()=>{console.log('Count changed',count)},[count]);
 return <><h2>Props, state, events and refs</h2><button onClick={()=>setCount(count+1)}>Count {count}</button>
 <form onSubmit={e=>{e.preventDefault();let value=calculateMarks(marks);setResult(value?[value.total,value.average]:null)}}>
 <label>Marks separated by commas <input required value={marks} onChange={e=>setMarks(e.target.value)}/></label><button>Calculate</button></form>
 {result&&<p>Total {result[0]}, average {result[1].toFixed(2)}, {result[1]>=40?'Pass':'Fail'}</p>}
 <input placeholder="Search students" value={query} onChange={e=>setQuery(e.target.value)}/>
 {searchStudents(seed,query).map(s=><StudentCard key={s.studentId} student={s}/>)}
 <input ref={input} placeholder="Ref input"/><button onClick={()=>input.current.focus()}>Focus</button><button onClick={()=>setRead(input.current.value)}>Read</button><p>{read}</p>
 <h2>Render props</h2><RenderExample render={n=><button onClick={()=>setSelected(n)}>{n}</button>}/><p>{selected}</p></>}
function RenderExample({render}){return <div>{render('Select student')}</div>}
function Registration({controlled=true}){const [form,setForm]=useState({studentName:'',roll:'',email:'',department:'',gender:''}),[submitted,setSubmitted]=useState(null),[errors,setErrors]=useState({});
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 return <><h2>{controlled?'Controlled':'Uncontrolled'} registration</h2><form onSubmit={e=>{e.preventDefault();const values=Object.fromEntries(new FormData(e.currentTarget));const issues=validateRegistration(values);setErrors(issues);if(!Object.keys(issues).length)setSubmitted(values)}}>
 {['studentName','roll','email','department','gender'].map(n=><label key={n}>{n}<input name={n} required type={n==='email'?'email':'text'} pattern={n==='roll'?'[0-9]{4,10}':undefined} {...(controlled?{value:form[n],onChange:change}:{defaultValue:''})}/>{errors[n]&&<span role="alert">{errors[n]}</span>}</label>)}<button>Submit</button></form>{submitted&&<pre>{JSON.stringify(submitted,null,2)}</pre>}</>}
class Lifecycle extends React.Component{componentDidMount(){console.log('componentDidMount')} componentDidUpdate(){console.log('componentDidUpdate')} componentWillUnmount(){console.log('componentWillUnmount')} render(){return <p>Class lifecycle demonstration {this.props.tick}</p>}}
function LifecycleDemo(){let [tick,setTick]=useState(0),[show,setShow]=useState(true);return <><button onClick={()=>setTick(tick+1)}>Update</button><button onClick={()=>setShow(!show)}>Toggle</button>{show&&<Lifecycle tick={tick}/>}</>}
async function request(path,options={}){const r=await fetch('/api'+path,{...options,headers:{'Content-Type':'application/json',...options.headers}});if(!r.ok)throw Error('HTTP '+r.status);return r.status===204?null:r.json()}
function Live(){const [rows,setRows]=useState([]),[form,setForm]=useState({studentName:'',department:'',email:'',marks:0}),[id,setId]=useState(null),[q,setQ]=useState(''),[error,setError]=useState(''),[loading,setLoading]=useState(false);
 async function load(){setLoading(true);setError('');try{setRows(await request('/students'))}catch(e){setError(e.message)}finally{setLoading(false)}}
 useEffect(()=>{load()},[]);
 async function save(e){e.preventDefault();try{await request('/students'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify({...form,marks:Number(form.marks)})});setId(null);setForm({studentName:'',department:'',email:'',marks:0});await load()}catch(e){setError(e.message)}}
 async function remove(id){try{await request('/students/'+id,{method:'DELETE'});await load()}catch(e){setError(e.message)}}
 return <><h2>Live student management</h2><form onSubmit={save}>{Object.keys(form).map(n=><label key={n}>{n}<input required type={n==='marks'?'number':n==='email'?'email':'text'} min={n==='marks'?0:undefined} max={n==='marks'?100:undefined} value={form[n]} onChange={e=>setForm({...form,[n]:e.target.value})}/></label>)}<button>{id?'Update':'Register'}</button></form>
 <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)}/>{loading&&<p>Loading…</p>}{error&&<p role="alert">{error}</p>}
 {rows.filter(s=>s.studentName.toLowerCase().includes(q.toLowerCase())).map(s=><article key={s.studentId}>{s.studentName} · {s.marks} <button onClick={()=>{setId(s.studentId);setForm({studentName:s.studentName,department:s.department,email:s.email,marks:s.marks})}}>Edit</button><button onClick={()=>remove(s.studentId)}>Delete</button></article>)}</>}
export default function App(){return <Preferences><Header/><main><PreferenceToggle/><Routes><Route path="/" element={<Welcome/>}/><Route path="/students" element={<StudentLayout/>}><Route index element={<LoggedStudents/>}/><Route path=":id" element={<StudentDetails/>}/></Route><Route path="/courses" element={<LoggedCourses/>}/><Route path="/practice" element={<><Practice/><LifecycleDemo/><Registration/><Registration controlled={false}/></>}/><Route path="/live" element={<Live/>}/><Route path="/manage/courses" element={<ServiceManager kind="courses"/>}/><Route path="/manage/marks" element={<ServiceManager kind="marks"/>}/><Route path="/about" element={<p>React composition and REST integration exercises.</p>}/></Routes></main><Footer/></Preferences>}

function StudentLayout(){return <section className='route-view'><h2>Students</h2><Outlet/></section>}
