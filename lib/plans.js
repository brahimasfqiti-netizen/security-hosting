// Prices in USD per month. Edit these, the location and the promo code to match your real offers.
export const RATE=1;
export const LOCATION={name:'Germany',flag:'de'};
export const PROMO={code:'SECURE15',percent:15,min:5};
const p=(id,name,price,ram,cpu,disk,icon,use,popular)=>({id,name,price,icon,use,popular,specs:{RAM:ram+' GB',CPU:cpu,NVMe:disk+' GB'}});
export const services={
 minecraft:{title:'Minecraft',text:'Java servers with plugins and modpacks.',perks:['Plugins and modpacks','DDoS protection','Instant setup'],plans:[
  p('mc-coal','Coal',4,4,'150%',20,'coal','For you and friends'),p('mc-copper','Copper',8,8,'250%',35,'ingot','Small communities',true),p('mc-iron','Iron',12,12,'350%',50,'ingot','Plugin servers'),p('mc-gold','Gold',24,24,'600%',100,'ingot','Large modpacks'),p('mc-diamond','Diamond',32,32,'800%',150,'gem','Big public servers')]},
 fivem:{title:'FiveM',text:'High performance GTA V roleplay servers with OneSync and custom resources.',perks:['OneSync Infinity','DDoS protection','Custom resources support','Fast NVMe'],plans:[
  p('fm-starter','Starter',8,8,'200%',40,'coal','Small RP servers'),p('fm-pro','Pro',16,16,'400%',80,'ingot','Popular cities',true),p('fm-elite','Elite',24,24,'600%',120,'ingot','Large communities'),p('fm-legend','Legend',40,40,'900%',200,'gem','Massive public servers')]},
 rust:{title:'Rust',text:'Optimized Rust servers with high player slots and low latency.',perks:['Oxide / Carbon support','DDoS protection','High tickrate','Fast wipe setup'],plans:[
  p('rs-starter','Starter',10,8,'250%',50,'coal','Friends & small groups'),p('rs-pro','Pro',18,16,'450%',100,'ingot','Clan servers',true),p('rs-elite','Elite',28,24,'650%',150,'ingot','Big wipes'),p('rs-legend','Legend',45,40,'900%',250,'gem','Public high-pop')]},
 discord:{title:'Discord Bots',text:'Node.js, Python and Java bots, online all day.',perks:['DDoS protection','Node.js, Python, Java'],plans:[
  p('bot-spark','Spark',1,1,'75%',5,'bot','Single-server bots'),p('bot-pulse','Pulse',2,2,'100%',10,'bot','Several bots',true),p('bot-boost','Boost',4,4,'150%',15,'bot','Larger bots'),p('bot-surge','Surge',8,8,'250%',25,'bot','Heavy bots'),p('bot-titan','Titan',16,16,'400%',40,'bot','Bot networks'),p('bot-apex','Apex',24,24,'600%',60,'bot','Maximum power')]},
 vps:{title:'VPS',text:'Virtual servers with full root access.',perks:['Full root access','Linux','DDoS protection'],plans:[
  p('vps-scout','Scout',4,4,'2 vCPU',50,'coal','Websites and tests'),p('vps-guard','Guardian',8,8,'4 vCPU',100,'ingot','Growing projects',true),p('vps-titan','Titan',16,16,'6 vCPU',200,'gem','Heavy workloads')]}};
export const free=[p('f-2','F-2',0,2,'1 vCore',10,'coal','5 invites or 1 boost'),p('f-4','F-4',0,4,'2 vCores',20,'ingot','10 invites or 2 boosts',true),p('f-8','F-8',0,8,'3 vCores',30,'gem','20 invites or 3 boosts')];
export const tlds={};
export function findPlan(id=''){
 const m=id.match(/^ram:(\d{1,2})$/);
 if(m){const gb=Number(m[1]);return gb>=2&&gb<=64?{id,name:`Custom ${gb} GB`,price:gb*RATE,specs:{RAM:gb+' GB'}}:null}
 return Object.values(services).flatMap(s=>s.plans).find(x=>x.id===id)||null;
}
