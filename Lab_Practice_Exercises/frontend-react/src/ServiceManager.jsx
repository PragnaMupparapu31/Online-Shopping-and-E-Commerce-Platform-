import React,{useEffect,useState} from 'react';
export default function ServiceManager({kind}){
 const [rows,setRows]=useState([]),[form,setForm]=useState({}),[id,setId]=useState(null),[error,setError]=useState(''),[loading,setLoading]=useState(false);
 const fields=kind==='courses'?['title']:['studentId','score'];
 async function call(path='',method='GET',body){const r=await fetch('/service-api/'+kind+path,{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});if(!r.ok)throw Error('HTTP '+r.status);return r.status===204?null:r.json()}
 async function load(){setLoading(true);try{setRows(await call());setError('')}catch(e){setError(e.message)}finally{setLoading(false)}}
 useEffect(()=>{setForm({});setId(null);load()},[kind]);
 async function save(e){e.preventDefault();let body={...form};if(kind==='marks'){body.studentId=Number(body.studentId);body.score=Number(body.score)}try{await call(id?'/'+id:'',id?'PUT':'POST',body);setForm({});setId(null);await load()}catch(e){setError(e.message)}}
 async function remove(key){try{await call('/'+key,'DELETE');await load()}catch(e){setError(e.message)}}
 return <><h2>{kind==='courses'?'Course':'Marks'} management</h2><form onSubmit={save}>{fields.map(f=><label key={f}>{f}<input required type={f==='title'?'text':'number'} min={f==='score'?0:f==='studentId'?1:undefined} max={f==='score'?100:undefined} value={form[f]??''} onChange={e=>setForm({...form,[f]:e.target.value})}/></label>)}<button>{id?'Update':'Create'}</button><button type="button" onClick={()=>{setId(null);setForm({})}}>Clear</button></form>
 {loading&&<p>Loading…</p>}{error&&<p role="alert">{error}</p>}{rows.map(r=><article key={r.id}><pre>{JSON.stringify(r,null,2)}</pre><button onClick={()=>{setId(r.id);setForm(r)}}>Edit</button><button onClick={()=>remove(r.id)}>Delete</button></article>)}</>
}