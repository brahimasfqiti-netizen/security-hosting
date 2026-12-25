// Moving background for the game pages.
export default function Scene({kind}){
 if(kind!=='minecraft'&&kind!=='rust')return null;
 const img={backgroundImage:`url(/art/${kind}.jpg)`};
 return <div className={'scene '+kind} aria-hidden="true">
  <div className="backdrop" style={img}/>
  <div className="banner"><div style={img}/>
   {Array.from({length:28},(_,i)=><i key={i} style={{left:(i*37)%100+'%',animationDelay:-(i*.7)+'s',animationDuration:6+(i%7)+'s',width:4+(i%4)*3,height:4+(i%4)*3}}/>)}
  </div>
 </div>;
}
