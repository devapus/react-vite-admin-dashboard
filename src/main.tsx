import React,{useMemo,useState} from 'react'; import {createRoot} from 'react-dom/client';
import {orders,filterOrders,revenue} from './data'; import './style.css';
const fmt=(n:number)=>'₦'+n.toLocaleString('en-NG');
const Icon=({d}:{d:string})=><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={d}/></svg>;
function Charts(){
 const paid=orders.filter(o=>o.status==='paid').length,pending=orders.filter(o=>o.status==='pending').length,failed=orders.filter(o=>o.status==='failed').length;
 const total=orders.length; const p1=paid/total*360,p2=pending/total*360;
 const days=['28 Dec','29 Dec','30 Dec']; const vals=days.map((_,i)=>orders.filter(o=>o.date===`2026-12-${28+i}`&&o.status==='paid').reduce((a,o)=>a+o.amount,0));
 const max=Math.max(...vals,1); const pts=vals.map((v,i)=>`${20+i*110},${110-(v/max)*90}`).join(' ');
 return <section className="charts">
  <article className="panel"><h2>Order status</h2><div className="pieWrap">
   <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="Pie chart of order status">
    <circle cx="70" cy="70" r="54" fill="none" stroke="#e5e7eb" strokeWidth="22"/>
    <circle cx="70" cy="70" r="54" fill="none" stroke="#6b2bff" strokeWidth="22" strokeDasharray={`${paid/total*339} 339`} transform="rotate(-90 70 70)"/>
    <circle cx="70" cy="70" r="54" fill="none" stroke="#f59e0b" strokeWidth="22" strokeDasharray={`${pending/total*339} 339`} strokeDashoffset={-paid/total*339} transform="rotate(-90 70 70)"/>
    <circle cx="70" cy="70" r="54" fill="none" stroke="#dc2626" strokeWidth="22" strokeDasharray={`${failed/total*339} 339`} strokeDashoffset={-(paid+pending)/total*339} transform="rotate(-90 70 70)"/>
   </svg><ul className="legend"><li><i className="dot purple"/>Paid<strong>{paid}</strong></li><li><i className="dot amber"/>Pending<strong>{pending}</strong></li><li><i className="dot red"/>Failed<strong>{failed}</strong></li></ul></div></article>
  <article className="panel"><h2>Paid revenue by day</h2><div className="bars">{vals.map((v,i)=>
   <div className="barCol" key={days[i]}><span>{fmt(v)}</span><div className="bar" style={{height:`${Math.max(8,v/max*120)}px`}}/><small>{days[i]}</small></div>)}</div></article>
  <article className="panel"><h2>Revenue trend</h2>
   <svg viewBox="0 0 260 130" className="line" role="img" aria-label="Line chart of paid revenue trend">
    <line x1="20" y1="110" x2="240" y2="110" stroke="currentColor" opacity=".2"/>
    <polyline points={pts} fill="none" stroke="#6b2bff" strokeWidth="3" strokeLinecap="round"/>
    {vals.map((v,i)=><circle key={i} cx={20+i*110} cy={110-(v/max)*90} r="4" fill="#6b2bff"/>)}
   </svg><div className="axis">{days.map(d=><small key={d}>{d}</small>)}</div></article>
 </section>;}
function App(){const [q,setQ]=useState(''); const [status,setStatus]=useState('all'); const [dark,setDark]=useState(false);
 const rows=useMemo(()=>filterOrders(orders,q,status),[q,status]);
 return <div className={dark?'shell dark':'shell'}><main>
 <header><div><h1>Admin Dashboard</h1><p>Orders overview</p></div>
 <button className="toggle" onClick={()=>setDark(!dark)} aria-label="Toggle dark mode"><Icon d={dark?'M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z':'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z'}/>{dark?'Light':'Dark'}</button></header>
 <section className="cards">
  <article><span><Icon d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>Revenue</span><strong>{fmt(revenue(orders))}</strong><small>Paid orders</small></article>
  <article><span><Icon d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0"/>Orders</span><strong>{orders.length}</strong><small>All statuses</small></article>
  <article><span><Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v6l4 2"/>Pending</span><strong>{orders.filter(o=>o.status==='pending').length}</strong><small>Awaiting payment</small></article>
 </section>
 <Charts/>
 <section className="panel tablePanel"><div className="tools">
  <label>Search<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Customer, product, ID"/></label>
  <label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All</option><option>paid</option><option>pending</option><option>failed</option></select></label></div>
 <table><thead><tr><th>ID</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
 <tbody>{rows.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.product}</td><td>{fmt(o.amount)}</td><td><span className={o.status}>{o.status}</span></td><td>{o.date}</td></tr>)}</tbody></table>
 {rows.length===0&&<p>No orders match.</p>}</section></main></div>;}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
