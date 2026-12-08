(() => {
const root=document.documentElement, journey=document.querySelector('.journey'), stage=document.querySelector('.stage'), shots=[...document.querySelectorAll('.shot')], nav=document.querySelector('#chapters');
if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
root.classList.add('enhanced');
const names=['Origin','Harvest','Checks','Buyer','Paperwork','Shipment','Opportunity'];
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)); const smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
const obj=(s,q)=>shots[s].querySelector(q);const set=(el,transform,opacity=1)=>{el.style.transform=transform;el.style.opacity=opacity};
const path=document.querySelector('#signature');const len=path.getTotalLength();path.style.strokeDasharray=len;
const range=()=>journey.offsetHeight-stage.offsetHeight-stage.offsetTop+journey.offsetTop; // use sticky travel distance below
const distance=()=>journey.offsetHeight-stage.offsetHeight-parseFloat(getComputedStyle(journey).paddingTop);
const buttons=names.map((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=String(i+1).padStart(2,'0');b.setAttribute('aria-label',name);b.onclick=()=>window.scrollTo({top:journey.offsetTop+distance()*i/(shots.length-1),behavior:'smooth'});nav.append(b);return b});
let pending=false;
function draw(){pending=false;const p=clamp((window.scrollY-journey.offsetTop)/Math.max(1,distance()));const t=p*(shots.length-1);const current=Math.min(shots.length-1,Math.floor(t+0.5));
shots.forEach((shot,i)=>{const d=Math.abs(t-i);const alpha=1-smooth(clamp((d-.30)/.40));shot.style.opacity=alpha;shot.classList.toggle('active',i===current);shot.inert=i!==current;shot.setAttribute('aria-hidden',String(i!==current));shot.firstElementChild.style.transform=`scale(${1.06+clamp(t-i+.5)*.13}) translateX(${(t-i)*-1.5}%)`;buttons[i].setAttribute('aria-current',String(i===current));});
const local=i=>clamp(t-i+.5);let a=local(0);set(obj(0,'.seed'),`scale(${1+a})`,1-smooth(a*3));set(obj(0,'.tree'),`scale(${.04+.96*smooth(a)})`,smooth(a*4));
a=local(1);set(obj(1,'.basket'),`translateY(${(1-a)*35}%) rotate(${(1-a)*-8}deg)`,smooth(a*4));[...shots[1].querySelectorAll('.fruit')].forEach((fruit,i)=>{const fall=smooth(clamp(a*1.6-i*.18));set(fruit,`translateY(${fall*43}vh) rotate(${fall*270}deg)`,1-smooth((fall-.8)*5))});
a=local(2);set(obj(2,'.parcel'),`translate(${(1-a)*32}%,${(1-a)*20}%) scale(${.6+a*.4}) rotate(${(1-a)*-12}deg)`,smooth(a*4));
a=local(3);set(obj(3,'.listing'),`translateY(${(1-a)*24}%) scale(${.85+a*.15})`,smooth(a*3));
a=local(4);set(obj(4,'.paper'),`translateY(${(1-a)*28}%) rotate(${(1-a)*9}deg)`,smooth(a*4));path.style.strokeDashoffset=len*(1-smooth(clamp((a-.2)/.65)));
a=local(5);set(obj(5,'.cargo'),`translate(${a*-7}vw,${a*25}vh)`,1-smooth((a-.85)/.15));
document.querySelector('#progress').style.transform=`scaleX(${p})`;document.querySelector('#count').textContent=`${String(current+1).padStart(2,'0')} / 07`;
}
function request(){if(!pending){pending=true;requestAnimationFrame(draw)}}addEventListener('scroll',request,{passive:true});addEventListener('resize',request);draw();
})();
