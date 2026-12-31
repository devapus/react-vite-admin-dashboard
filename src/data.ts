export type Status='paid'|'pending'|'failed';
export interface Order{id:string;customer:string;product:string;amount:number;status:Status;date:string}
export const orders:Order[]=[
 {id:'ORD-1001',customer:'Adaeze O.',product:'Logistics plan',amount:180000,status:'paid',date:'2026-12-28'},
 {id:'ORD-1002',customer:'Tunde B.',product:'Music distribution',amount:95000,status:'pending',date:'2026-12-29'},
 {id:'ORD-1003',customer:'Mariam S.',product:'Web hosting',amount:45000,status:'paid',date:'2026-12-29'},
 {id:'ORD-1004',customer:'Chidi E.',product:'Support retainer',amount:220000,status:'failed',date:'2026-12-30'},
 {id:'ORD-1005',customer:'Funke A.',product:'Logistics plan',amount:180000,status:'paid',date:'2026-12-30'}];
export function filterOrders(list:Order[],q:string,status:string){const s=q.trim().toLowerCase();
 return list.filter(o=>(status==='all'||o.status===status)&&(!s||`${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(s)));}
export function revenue(list:Order[]){return list.filter(o=>o.status==='paid').reduce((a,o)=>a+o.amount,0);}
