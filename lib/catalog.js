// Plans from plans.js with the prices saved in the admin panel.
import {db} from './db';
import {services,tlds,findPlan as find} from './plans';
export const prices=()=>Object.fromEntries(db().prepare('SELECT * FROM prices').all().map(r=>[r.id,r.price]));
export function getServices(){const o=prices();return Object.fromEntries(Object.entries(services).map(([k,s])=>[k,{...s,plans:s.plans.map(p=>({...p,price:o[p.id]??p.price})).sort((a,b)=>a.price-b.price)}]))}
export function getTlds(){const o=prices();return Object.fromEntries(Object.entries(tlds).map(([t,v])=>[t,o['tld:'+t]??v]))}
export function findPlan(id){const p=find(id);if(!p)return null;const key=p.id.startsWith('domain:')?'tld:'+p.id.split('.').pop():p.id;return {...p,price:prices()[key]??p.price}}
