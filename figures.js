/* Exercise drawings and the muscle map. FIG.draw(name,t): t=0 first position, t=1 second. */
const FIG=(()=>{
const TOR=50,UA=26,FA=25,TH=38,SH=38,FLOOR=182;
/* pose: hip x,y / trunk lean in degrees (0 upright, 90 forward, -90 on the back) / hand from shoulder / foot. f = far side, o = weight offset from hand */
const p=(x,y,a,h,f,o={})=>({x,y,a,h,f,hf:h,ff:[f[0]-7,f[1]],tn:[13,3],tf:[13,3],o:[0,0],...o});
const stand=(h,o)=>p(100,100,0,h,[101,176],o);
const BENCH=[16,132,106];
const M={
'Goblet squat':{w:'kb',o:[0,0],c:['Stand tall','Sit down'],P:[stand([17,16]),p(85,142,27,[17,14],[100,176])]},
'Dumbbell bench press':{w:'db',b:BENCH,c:['Arms long','Lower to chest'],P:[p(95,120.4,-90,[1,-51.2],[136,176]),p(95,120.4,-90,[16,-19],[136,176])]},
'One-arm row':{w:'db1',b:[112,140,70],c:['Arm long','Pull to hip'],P:[p(70,104,78,[0,51.3],[76,176],{hf:[8,46],ff:[52,176]}),p(70,104,78,[-30,22],[76,176],{hf:[8,46],ff:[52,176]})]},
'Romanian deadlift':{w:'db',c:['Stand tall','Push hips back'],P:[stand([7,50]),p(80,104,64,[-9,49],[100,176])]},
'Plank':{c:['Hold this line'],P:[p(100,160,82,[25,26],[23,164.5],{tn:[4,11],tf:[4,11]})]},
'Reverse lunge':{w:'db',c:['Stand tall','Step back, lower'],P:[p(121,100,0,[1,50.2],[122,176]),p(110,104,2,[1,50.2],[122,176],{ff:[80,166],tf:[10,14]}),p(100,111,3,[1,50.2],[122,176],{ff:[55,164],tf:[8.500,16.500]}),p(96.500,119,4,[1,50.2],[122,176],{ff:[50,165],tf:[8,17]}),p(95,126.500,4,[1,50.2],[122,176],{ff:[50,165],tf:[8,17]}),p(94,133,4,[1,50.2],[122,176],{ff:[50,165],tf:[8,17]})]},
'Split squat':{c:['Long step, stand tall','Lower straight down'],P:[p(93,104,2,[12,40],[122,176],{ff:[50,165],tf:[8,17]}),p(93,133,2,[12,40],[122,176],{ff:[50,165],tf:[8,17]})]},
'Seated shoulder press':{w:'db',b:[62,138,56],c:['Weights at shoulders','Press overhead'],P:[p(90,126.5,0,[6,-6],[124,176]),p(90,126.5,0,[1,-50.7],[124,176])]},
'Bent-over row':{w:'db',c:['Arms long','Pull to waist'],P:[p(76,106,66,[4,50.4],[96,176]),p(76,106,66,[-27,20],[96,176])]},
'Hip thrust':{w:'hip',b:[16,138,56],c:['Hips low','Drive hips up'],P:[p(101,156,-50,[38,24],[142,176]),p(107,131.5,-86,[44,-6],[142,176])]},
'Dead bug':{c:['Arms and knees up','Lower opposite sides'],P:[p(100,170.4,-90,[0,-50],[138,134],{ff:[136,136],tn:[3,-13],tf:[3,-13]}),p(100,170.4,-90,[-48,-13],[138,134],{hf:[0,-50],ff:[175.300,162],tn:[3,-13],tf:[3,-13]})]},
'Step-up':{w:'db',box:[106,156,70],c:['Whole foot on','Stand up on it'],P:[p(94,102,14.500,[1,50.2],[128,150],{ff:[86,176]}),p(112,100,24,[1,50.2],[128,150],{ff:[86,167.600],tf:[10,12]}),p(121,92,20,[1,50.2],[128,150],{ff:[91,137],tf:[11,9]}),p(126,83,12,[1,50.2],[128,150],{ff:[115,143]}),p(128,75,0,[1,50.2],[128,150],{ff:[122,150]})]},
'Bulgarian split squat':{w:'db',b:[4,142,56],c:['Back foot up','Lower straight down'],P:[p(100,104,4,[1,50.2],[118,176],{ff:[57,138.5],tf:[-13,1.3]}),p(94,136,10,[1,50.2],[118,176],{ff:[57,138.5],tf:[-13,1.3]})]},
'Floor press':{w:'db',c:['Arms long','Upper arms touch floor'],P:[p(108,170.4,-90,[0,-50],[148,176]),p(108,170.4,-90,[15,-13],[148,176])]},
'Push-up':{c:['Arms straight','Lower as one line'],P:[p(99.200,146.4,71.2,[-1,47],[26,164.5],{tn:[4,11],tf:[4,11]}),p(103.700,164,85.400,[-10,16],[26,164.5],{tn:[4,11],tf:[4,11]})]},
'Dumbbell pullover':{w:'db1',both:1,b:BENCH,c:['Above your chest','Reach back'],P:[p(95,120.4,-90,[2,-45.5],[136,176]),p(95,120.4,-90,[-43,-15],[136,176])]},
'Biceps curl':{w:'db',c:['Arms long','Curl up'],P:[stand([8,49.4]),stand([15,6])]},
'Triceps extension':{w:'dbv',both:1,c:['Arms long overhead','Bend at the elbows'],P:[stand([-7,-53]),stand([-19,-43]),stand([-24,-29]),stand([-19,-17])]},
'Lateral raise':{w:'db',front:1,c:['Arms at your sides','Raise to shoulder height'],P:[{h:[4,49]},{h:[49,3]}]},
'Calf raise':{w:'db',c:['Heels down','Rise and pause'],P:[stand([1,50.2]),p(104.500,96,0,[1,50.2],[104.300,170],{tn:[11,8.200],tf:[11,8.200]}),p(109,91,0,[1,50.2],[108,165],{tn:[9.200,13.100],tf:[9.200,13.100]})]},
'Suitcase carry':{w:'kb',one:1,cyc:1,c:['Walk tall','Shoulders level'],P:[p(100,102.80,0,[1,50.2],[116,176],{hf:[9.5,47.9],ff:[77,170],tn:[13,1.500],tf:[11,8.500]}),p(100,101.50,0,[1,50.2],[106.25,176],{hf:[6.9,48.4],ff:[84,167.5],tn:[13,3],tf:[11,8]}),p(100,100.20,0,[1,50.2],[96.5,176],{hf:[0.5,49.5],ff:[98,170.5],tn:[13,3],tf:[12.500,4]}),p(100,101.50,0,[1,50.2],[86.75,174.5],{hf:[-5.9,48.4],ff:[109,174.5],tn:[12.500,5],tf:[13,2]}),p(100,102.80,0,[1,50.2],[77,170],{hf:[-8.5,47.9],ff:[116,176],tn:[11,8.500],tf:[13,1.500]}),p(100,101.50,0,[1,50.2],[84,167.5],{hf:[-5.9,48.4],ff:[106.25,176],tn:[11,8],tf:[13,3]}),p(100,100.20,0,[1,50.2],[98,170.5],{hf:[0.5,49.5],ff:[96.5,176],tn:[12.500,4],tf:[13,3]}),p(100,101.50,0,[1,50.2],[109,174.5],{hf:[6.9,48.4],ff:[86.75,174.5],tn:[13,2],tf:[12.500,5]}),p(100,102.80,0,[1,50.2],[116,176],{hf:[9.5,47.9],ff:[77,170],tn:[13,1.500],tf:[11,8.500]})]},
'Side plank':{fl:8,c:['Elbow under shoulder','Lift your hips'],P:[p(103,172,66,[8,27],[27,177],{hf:[2,-50],ff:[27,174]}),p(99,161,81,[8,26],[24,175],{hf:[2,-50],ff:[24,172]})]},
'Glute bridge':{c:['Hips on the floor','Drive hips up'],P:[p(98,170.4,-90,[50,8.5],[133,176]),p(96,156,-114,[50,8.5],[133,176])]},
'Kettlebell deadlift':{w:'kb',c:['Hips back, flat back','Stand tall'],P:[p(74,128.5,62,[-14,48],[98,176]),stand([5,50])]},
'Kettlebell clean':{w:'kb',one:1,c:['Hinge and grip','Swing back, snap hips','Settle at shoulder'],P:[p(74,126,62,[-2,49],[98,176]),p(72,112,68,[-37,32],[98,176],{o:[-12,-3]}),p(84,105,36,[-4,50],[99,176]),p(97,100.500,8,[20,38],[100,176]),stand([12,12],{hf:[2,50]}),stand([10,-2],{o:[4,0],hf:[2,50]})]},
'Kettlebell overhead press':{w:'kb',one:1,c:['Start at shoulder','Press straight up'],P:[stand([10,-2],{hf:[2,50]}),stand([9,-15],{hf:[2,50]}),stand([5,-33],{hf:[2,50]}),stand([1,-50],{hf:[2,50]})]},
'Kettlebell halo':{w:'kb',front:1,c:['Hold at your chest','Behind your head, then round'],P:[{q:[100,78]},{q:[129,32]},{q:[100,34]}]},
'Kettlebell swing':{w:'kb',c:['Hips back','Snap hips forward'],P:[p(72,112,68,[-37,32],[98,176],{o:[-12,-3]}),p(79,108,50,[-24,41],[98,176]),p(91,102.500,24,[2,47],[99,176]),p(98,100.500,7,[34,34],[100,176]),stand([49,8],{o:[15,-12]})]},
'Hammer curl':{w:'db',c:['Arms long','Curl up, palms in'],P:[stand([8,49.4]),stand([30,30]),stand([15,6])]},
'Dumbbell thruster':{w:'db',c:['Weights at shoulders, sit down','Stand, then press'],P:[p(85,142,24,[13,4],[100,176]),p(92,121,14,[13,4],[100,176]),stand([13,4]),stand([1,-50.7])]},
'Goblet reverse lunge':{w:'kb',o:[0,0],c:['Stand tall','Step back, lower'],P:[p(121,100,0,[17,16],[122,176]),p(110,104,2,[17,16],[122,176],{ff:[80,166],tf:[10,14]}),p(100,111,3,[17,16],[122,176],{ff:[55,164],tf:[8.500,16.500]}),p(96.500,119,4,[17,16],[122,176],{ff:[50,165],tf:[8,17]}),p(95,126.500,4,[17,16],[122,176],{ff:[50,165],tf:[8,17]}),p(94,133,4,[17,16],[122,176],{ff:[50,165],tf:[8,17]})]},
'Single-leg deadlift':{w:'db',c:['Stand tall','Tip forward, leg behind'],P:[p(100,100,0,[7,50],[101,176],{ff:[88,170],tf:[11,9]}),p(94,101,36,[2,50.5],[101,176],{ff:[50,152],tf:[5,14]}),p(88,104,70,[0,50.6],[101,176],{ff:[19,124],tf:[0,14]})]},
'Triceps kickback':{w:'db',c:['Elbows bent, arms still','Straighten behind you'],P:[p(76,106,62,[-9,33],[96,176]),p(76,106,62,[-47,22],[96,176])]},
'Single-leg calf raise':{w:'db1',c:['Heel down','Rise and pause'],P:[p(100,100,0,[1,50.2],[101,176],{ff:[76,164],tf:[7,13]}),p(104.500,96,0,[1,50.2],[104.300,170],{tn:[11,8.200],ff:[80,160],tf:[7,13]}),p(109,91,0,[1,50.2],[108,165],{tn:[9.200,13.100],ff:[84,155],tf:[7,13]})]},
'Farmer carry':{w:'db',cyc:1,c:['Walk tall','Shoulders level'],P:[p(100,102.80,0,[1,50.2],[116,176],{hf:[9.5,47.9],ff:[77,170],tn:[13,1.500],tf:[11,8.500]}),p(100,101.50,0,[1,50.2],[106.25,176],{hf:[6.9,48.4],ff:[84,167.5],tn:[13,3],tf:[11,8]}),p(100,100.20,0,[1,50.2],[96.5,176],{hf:[0.5,49.5],ff:[98,170.5],tn:[13,3],tf:[12.500,4]}),p(100,101.50,0,[1,50.2],[86.75,174.5],{hf:[-5.9,48.4],ff:[109,174.5],tn:[12.500,5],tf:[13,2]}),p(100,102.80,0,[1,50.2],[77,170],{hf:[-8.5,47.9],ff:[116,176],tn:[11,8.500],tf:[13,1.500]}),p(100,101.50,0,[1,50.2],[84,167.5],{hf:[-5.9,48.4],ff:[106.25,176],tn:[11,8],tf:[13,3]}),p(100,100.20,0,[1,50.2],[98,170.5],{hf:[0.5,49.5],ff:[96.5,176],tn:[12.500,4],tf:[13,3]}),p(100,101.50,0,[1,50.2],[109,174.5],{hf:[6.9,48.4],ff:[86.75,174.5],tn:[13,2],tf:[12.500,5]}),p(100,102.80,0,[1,50.2],[116,176],{hf:[9.5,47.9],ff:[77,170],tn:[13,1.500],tf:[11,8.500]})]},
'Kettlebell row':{w:'kb',c:['Arms long, flat back','Pull to belly button'],P:[p(76,106,62,[4,50],[96,176]),p(76,106,62,[-12,20],[96,176])]},
'Kettlebell dead bug':{w:'kb',c:['Knees over hips','Lower one leg'],P:[p(100,170.4,-90,[0,-48],[138,134],{ff:[136,136],tn:[3,-13],tf:[3,-13]}),p(100,170.4,-90,[0,-48],[175.300,162],{ff:[136,136],tn:[3,-13],tf:[3,-13]})]},
'Kettlebell march':{w:'kb',one:1,c:['Stand tall','Lift one knee, no leaning'],P:[p(100,100,0,[1,50.2],[101,176],{ff:[97,176],hf:[4,49]}),p(100,100,0,[1,50.2],[101,176],{ff:[122,142],hf:[4,49],tf:[13,2]})]},
/* warm-up only, no equipment */
'March on the spot':{c:['Lift one knee','Then the other'],P:[p(100,100,0,[-10,41],[124,144],{ff:[96,176],hf:[24,30],tn:[13,1]}),stand([4,46],{f:[99,176],ff:[96,176]}),p(100,100,0,[24,30],[99,176],{ff:[121,144],hf:[-10,41],tf:[13,1]})]},
'Well done':{front:1,c:['',''],P:[{h:[13,14]},{h:[15,2]}]},
'Breathe':{w:'kb',one:1,c:['',''],P:[stand([1,50],{hf:[2,49]}),p(100,99.7,-1.5,[2,49.6],[101,176],{hf:[4,48.4]})]},
'Walk':{cyc:1,c:['',''],P:[p(100,102.80,2,[-14.0,46.9],[116,176],{hf:[15.0,46.9],ff:[77,170],tn:[13,1.500],tf:[11,8.500]}),p(100,101.50,2,[-9.8,47.7],[106.25,176],{hf:[10.8,47.7],ff:[84,167.5],tn:[13,3],tf:[11,8]}),p(100,100.20,2,[0.5,49.5],[96.5,176],{hf:[0.5,49.5],ff:[98,170.5],tn:[13,3],tf:[12.500,4]}),p(100,101.50,2,[10.8,47.7],[86.75,174.5],{hf:[-9.8,47.7],ff:[109,174.5],tn:[12.500,5],tf:[13,2]}),p(100,102.80,2,[15.0,46.9],[77,170],{hf:[-14.0,46.9],ff:[116,176],tn:[11,8.500],tf:[13,1.500]}),p(100,101.50,2,[10.8,47.7],[84,167.5],{hf:[-9.8,47.7],ff:[106.25,176],tn:[11,8],tf:[13,3]}),p(100,100.20,2,[0.5,49.5],[98,170.5],{hf:[0.5,49.5],ff:[96.5,176],tn:[12.500,4],tf:[13,3]}),p(100,101.50,2,[-9.8,47.7],[109,174.5],{hf:[10.8,47.7],ff:[86.75,174.5],tn:[13,2],tf:[12.500,5]}),p(100,102.80,2,[-14.0,46.9],[116,176],{hf:[15.0,46.9],ff:[77,170],tn:[13,1.500],tf:[11,8.500]})]},
'Overhead reach':{front:1,c:['Arms by your sides','Sweep up overhead'],P:[{h:[4,49]},{h:[49,3]},{h:[10,-49]}]},
'Bodyweight squat':{c:['Stand tall','Sit back, arms forward'],P:[stand([4,49]),p(82,140,30,[49,-1],[100,176])]},
/* mobility */
'Hip flexor stretch':{c:['Kneel tall','Tuck, then ease forward'],P:[p(86,138,2,[28,42],[126,176],{ff:[46,174],tf:[-12,3]}),p(110,146,-4,[20,46],[132,176],{ff:[46,174],tf:[-12,3]})]},
'Downward dog':{c:['Knees soft','Press hips up and back'],P:[p(98,116,122,[37,34],[64,171],{tn:[10,11],tf:[10,11]}),p(92,106,130,[33,38.5],[63,176])]},
'Child\'s pose':{c:['Sit on your heels','Fold and reach'],P:[p(60,151,12,[22,42],[54,174],{tn:[-12,3],tf:[-12,3]}),p(58,152,100,[46,14],[54,174],{tn:[-12,3],tf:[-12,3]})]},
'Knee to chest':{c:['Lie flat, knees bent','Hug one knee in'],P:[p(100,170.4,-90,[50,2],[146,176],{ff:[148,176]}),p(100,170.4,-90,[37,-32],[122,143],{ff:[148,176],hf:[36,-16],tn:[12,2]})]},
'Forward fold':{c:['Stand tall','Fold, knees soft'],P:[stand([4,49]),p(84,106,116,[-6,40],[100,176])]}
};
const ik=(a,b,l1,l2,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,m=l1+l2-.3;if(d>m){dx*=m/d;dy*=m/d;d=m}if(d<Math.abs(l1-l2)+.5)d=Math.abs(l1-l2)+.5;
 const u=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-u*u)),n=Math.hypot(dx,dy);dx/=n;dy/=n;return[[a[0]+dx*u+s*h*dy,a[1]+dy*u-s*h*dx],[a[0]+dx*d,a[1]+dy*d]]};
const L=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>L(v,b[i],t)):a+(b-a)*t;
const pol=(a,b,t)=>{const r=L(Math.hypot(...a),Math.hypot(...b),t),q=Math.atan2(a[1],a[0]);let d=Math.atan2(b[1],b[0])-q;d=((d+3*Math.PI)%(2*Math.PI))-Math.PI;return[r*Math.cos(q+d*t),r*Math.sin(q+d*t)]};
const at=(m,t)=>{const N=m.P.length-1;if(N<1)return[m.P[0],m.P[0],0];const s=Math.min(N-1,Math.floor(t*N));return[m.P[s],m.P[s+1],t*N-s]};
const n=v=>v.toFixed(1),ln=(pts,w,c)=>`<path d="M${pts.map(q=>n(q[0])+' '+n(q[1])).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const SK='#c08058',SK2='#94603f',SHIRT='var(--shirt)',PANT='var(--band)',PANT2='var(--band2)',IRON='var(--iron)';
const bench=b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="9" rx="4" fill="var(--bench)"/><path d="M${b[0]+10} ${b[1]+9}V${FLOOR}M${b[0]+b[2]-10} ${b[1]+9}V${FLOOR}" stroke="var(--bench)" stroke-width="5"/>`;
const db=(q,k)=>`<g transform="translate(${n(q[0])} ${n(q[1])})"><rect x="-12" y="-3" width="24" height="6" fill="var(--bar)"/><rect x="-17" y="-9" width="10" height="18" rx="3" fill="${k?'var(--iron2)':IRON}"/><rect x="7" y="-9" width="10" height="18" rx="3" fill="${k?'var(--iron2)':IRON}"/></g>`;
const kb=q=>`<g transform="translate(${n(q[0])} ${n(q[1])})"><path d="M-6 9C-10 -4 10 -4 6 9" fill="none" stroke="${IRON}" stroke-width="4"/><circle cy="16" r="11" fill="${IRON}"/><path d="M-6 12a8 8 0 0 1 5-4" stroke="var(--bar)" stroke-width="2" fill="none"/></g>`;
const leg=(h,f,t,c,k)=>{const[kn,an]=ik(h,f,TH,SH,1);return ln([kn,an],10,c)+ln([h,L(h,kn,.78)],15,k)+ln([L(h,kn,.7),kn],11,c)+ln([an,[an[0]+t[0],an[1]+t[1]]],8,'var(--shoe)')};
function side(m,T){const[A,B,t]=at(m,T),o={};for(const k of['x','y','a','f','ff','tn','tf','o'])o[k]=L(A[k],B[k],t);for(const k of['h','hf'])o[k]=pol(A[k],B[k],t);
 const r=o.a*Math.PI/180,u=[Math.sin(r),-Math.cos(r)],hip=[o.x,o.y],sh=[hip[0]+u[0]*TOR,hip[1]+u[1]*TOR],hd=[sh[0]+u[0]*18,Math.min(171,sh[1]+u[1]*18)],fwd=[-u[1],u[0]];
 const arm=(h,c,fl=FA)=>{const[e,w]=ik(sh,[sh[0]+h[0],sh[1]+h[1]],UA,fl,-1);return[ln([sh,e,w],8.5,c)+ln([sh,L(sh,e,.45)],11,c===SK?'var(--sleeve)':SHIRT),w]};
 const[a2,w2]=arm(o.hf,SK2),[a1,w1]=arm(o.h,SK,m.fl),q=[w1[0]+o.o[0],w1[1]+o.o[1]],W=m.w;
 return(m.b?bench(m.b):'')+(m.box?`<rect x="${m.box[0]}" y="${m.box[1]}" width="${m.box[2]}" height="${FLOOR-m.box[1]}" rx="4" fill="var(--bench)"/>`:'')+leg(hip,o.ff,o.tf,SK2,PANT2)+(W==='db'?db(w2,1):'')+a2+ln([sh,[sh[0]+u[0]*8,sh[1]+u[1]*8]],8,SK)+ln([hip,sh],19,SHIRT)
 +`<circle cx="${n(hd[0])}" cy="${n(hd[1])}" r="10.5" fill="${SK}"/><path d="M${n(hd[0]+u[0]*10.5+fwd[0]*3)} ${n(hd[1]+u[1]*10.5+fwd[1]*3)}A10.5 10.5 0 0 ${1-1} ${n(hd[0]-fwd[0]*10.5)} ${n(hd[1]-fwd[1]*10.5)}L${n(hd[0]+fwd[0]*1)} ${n(hd[1]+fwd[1]*1)}Z" fill="#2b1a12" stroke="#2b1a12" stroke-width="2" stroke-linejoin="round"/>`
 +leg(hip,o.f,o.tn,SK,PANT)+(W==='hip'?db([hip[0]+3,hip[1]-14]):'')+(W==='kb'?kb(q):'')+a1+(W==='db'||W==='db1'?db(q):W==='dbv'?`<g transform="rotate(90 ${n(q[0])} ${n(q[1])})">${db(q)}</g>`:'')}
function front(m,T){const[A,B,t]=at(m,T),s=[[84,54],[116,54]],q0=()=>(w[0][0]+w[1][0])/2;let w;
 if(A.q){const c=[100,40],r=pol([A.q[0]-c[0],A.q[1]-c[1]],[B.q[0]-c[0],B.q[1]-c[1]],t),q=[c[0]+r[0],c[1]+r[1]];w=[[q[0]-4,q[1]],[q[0]+4,q[1]]]}
 else{const h=pol(A.h,B.h,t);w=[[84-h[0],54+h[1]],[116+h[0],54+h[1]]]}
 const arms=w.map((h,i)=>{const[e,k]=ik(s[i],h,UA,FA,(h[1]<54&&A.q?-1:1)*(i?1:-1));return ln([s[i],e,k],8.5,SK)+ln([s[i],L(s[i],e,.45)],12,'var(--sleeve)')});
 const legs=[-1,1].map(i=>ln([[100+i*9,104],[100+i*12,142]],15,PANT)+ln([[100+i*12,140],[100+i*13,174]],10,SK)+ln([[100+i*13,178],[100+i*18,179]],8,'var(--shoe)')).join('');
 const bell=A.q?`<g transform="rotate(180 ${n(q0())} ${n(w[0][1]+1)})">${kb([q0(),w[0][1]+1])}</g>`:'',back=A.q&&T>.72;
 return legs+(back?bell+arms.join(''):'')+ln([[100,50],[100,38]],9,SK)+`<path d="M82 50h36l-6 56h-24z" fill="${SHIRT}" stroke="${SHIRT}" stroke-width="8" stroke-linejoin="round"/><circle cx="100" cy="30" r="11" fill="${SK}"/><path d="M89 29a11 11 0 0 1 22 0q-11-7-22 0z" fill="#2b1a12"/>`+(back?'':bell+arms.join(''))+(A.q?'':w.map(q=>db(q)).join(''))}
const draw=(name,t)=>{const m=M[name];return m?`<path d="M-600 ${FLOOR}H800V200H-600z" fill="var(--floor)"/>`+(m.front?front:side)(m,t):''};
const svg=(name,t=0,x='')=>M[name]?`<svg viewBox="0 -22 200 218" ${x} role="img" aria-label="${name}: ${m1(name,t)}">${draw(name,t)}</svg>`:'';
const m1=(k,t)=>t<.5?M[k].c[0]:M[k].c.at(-1);
/* ---- muscle map: right half shapes, mirrored about x=50 ---- */
const el=(x,y,a,b,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})"/>`,pa=d=>`<path d="${d}"/>`;
const F={chest:pa('M51 41C58 38 65 40 66 46C65 54 57 57 51 54z'),shoulders:el(70,42,6,7,-20),biceps:el(74.5,58,4,8.5,-8),forearms:el(79,79,3.8,11,-8),abs:pa('M51 58h7v8h-7zM51 67.500h7v8h-7zM51 77h7v8h-7zM51 86.500h6l-3 9h-3z'),obliques:pa('M60 58C64 60 65 66 63.500 74L64 88 59.500 92z'),traps:pa('M54 31C56 35 61 36 66 37L54 39z'),quads:pa('M52.500 106C56 100 65 98 67.500 104C69 118 67 134 63 141C58 143 55 139 54.500 132z'),shin:el(60.500,163,3.600,13,3)};
const K={traps:pa('M50.500 28L54 30C55 35 61 37 66 38L56 45 50.500 60z'),shoulders:el(70,42,6,7,-20),upperback:pa('M58 46L66 43 67 52 56 60 52.500 60z'),lats:pa('M53 62L67 54C67 64 64 74 59 80L52.500 74z'),triceps:el(74.500,58,4,9,-8),forearms:el(79,79,3.800,11,-8),lowerback:pa('M51 77L58 82 61 91 51 93z'),obliques:pa('M61 80L64.500 74 65 90 62.500 90z'),glutes:pa('M51 96C57 92 67 94 68 102C68 111 58 114 51 111z'),hams:pa('M53 115C58 117 64 115 68 111C69 124 66 136 63 142C59 143 56 141 55 136z'),calves:pa('M56.500 147C60 144 65 146 66 153C66 163 63 171 60.500 175C57 170 55 158 56.500 147z')};
const BODY='M50 4C58 4 60 11 59 18C58 23 57 25 55.500 27L56 32C62 35 72 34 76 40C79 46 78 54 80 62C82 72 85 84 86 96C87 102 84 106 82 104C80 96 75 84 72 72L68 56C67 66 65 74 66 86C70 98 71 112 69 128C68 136 67 142 67.500 150C68 162 65 172 64 182C68 187 66 190 60 190C56 190 56 186 57 182C55 170 54 158 55 148C53 134 52 122 50 108z';
const NAME={chest:'Chest',shoulders:'Shoulders',triceps:'Triceps',biceps:'Biceps',forearms:'Forearms and grip',abs:'Abs',obliques:'Side abs',traps:'Traps',upperback:'Upper back',lats:'Lats',lowerback:'Lower back',glutes:'Glutes',quads:'Front thighs',hams:'Hamstrings',calves:'Calves'};
const half=(S,main,also)=>{const g=`<path d="${BODY}" fill="var(--body)"/>`+Object.entries(S).map(([k,d])=>`<g fill="${main.includes(k)?'var(--band)':also.includes(k)?'var(--also)':'var(--mus)'}">${d}</g>`).join('');return g+`<g transform="matrix(-1 0 0 1 100 0)">${g}</g>`};
const map=(main=[],also=[])=>`<svg class="map" viewBox="0 0 210 208" role="img" aria-label="Body map. Main muscles: ${main.map(k=>NAME[k]).join(', ')||'none'}. Also working: ${also.map(k=>NAME[k]).join(', ')||'none'}.">${half(F,main,also)}<g transform="translate(110)">${half(K,main,also)}</g><text x="50" y="205" text-anchor="middle">Front</text><text x="160" y="205" text-anchor="middle">Back</text></svg>`;
return{M,has:k=>!!M[k],two:k=>M[k]?.P.length>1,cap:k=>[M[k].c[0],M[k].c.at(-1)],caps:k=>M[k].c,cyc:k=>!!M[k]?.cyc,draw,svg,map,NAME,names:Object.keys(M)}})();
