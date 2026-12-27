/* The exercise figure: a character built from simple lofted shapes on a posed skeleton, painted flat. */
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),K=.01142,HK=.0102,D=Math.PI/180;
/* what the flat drawing cannot say: hand width (hx), stance (sx), toes out, elbow flare (ep), palm turn (tw), camera angle (az), head pitch (hp) */
const E={
'Goblet squat':{hx:.05,sx:.2,toe:24,ep:.35,head:[0,-15],G:'horns',C:[[0,.05,.168],[0,.03,.11]],tilt:[10,10],az:34},
'Dumbbell bench press':{hx:[.25,.37],ep:.8,th:[1,0,0],sx:.2,head:[-6,-6],az:36,el:20},
'One-arm row':{hx:[.27,.31],sx:.14,az:28,flatL:1,head:[-14,-14]},
'Romanian deadlift':{h:[[13,49.2],[-6,49.6]],hx:.30,th:[1,0,.2],sx:.13,az:28},
'Plank':{hx:.19,az:30,hp:-8,flat:1,toes:1},
'Reverse lunge':{hx:.315,toes:1,lift:[0,.07,.015,0,0,0],az:20},
'Split squat':{G:'hips',hx:.19,ep:1.4,toes:1,az:20},
'Seated shoulder press':{hx:[.38,.28],ep:1,th:[1,0,0],sx:.2,az:68},
'Bent-over row':{h:[[4,50.4],null],hx:[.29,.30],th:[.05,0,1],sx:.13,az:28},
'Hip thrust':{G:'ends',off:[[.055,.303],[-.08,.182]],head:[5,38],sx:.17,ep:[1.9,1],az:48,el:24},
'Dead bug':{hx:.18,az:32,el:18,th:[.2,0,1]},
'Step-up':{hx:.315,az:16},
'Bulgarian split squat':{hx:.315,az:20},
'Floor press':{h:[[1,-51.2],[14,-13.9]],hx:[.25,.38],ep:.8,th:[1,0,0],sx:.17,az:36,el:18},
'Push-up':{hx:[.36,.36],ep:[.42,.4],flat:1,toes:1,az:32,hp:-10},
'Dumbbell pullover':{G:'cradle',hx:.07,sx:.2,ep:.5,head:[-6,-6],az:34,el:24},
'Biceps curl':{hx:[.30,.25],th:[-1,0,0],az:48},
'Triceps extension':{G:'cradle',rch:.035,hx:.08,ep:.45,az:40},
'Lateral raise':{sx:.13,P:[[.06,-.5,.03],[.5,-.02,.10]],pole:{R:[[-.3,0,-1],[0,.35,-1]],L:[[.3,0,-1],[0,.35,-1]]},th:[.42,0,.9],ep:.1,az:74},
'Calf raise':{hx:.30,toes:1,az:12,el:4},
'Suitcase carry':{hx:.33,az:42,soft:.988},
'Side plank':{az:14,el:10},
'Glute bridge':{h:[[48.5,8.5],[48.85,8.5]],ep:.05,hx:.29,sx:.15,az:30,el:12,flat:1},
'Kettlebell deadlift':{h:[[-2.5,45.7],[12,46.5]],hx:.041,sx:.21,toe:16,two:1,az:44},
'Kettlebell clean':{h:[[0,48],[-32,34],[1,45.5],[9,35.500],[15.4,18.6],[14,3]],LP:[[.07,-.50,.02],[.09,-.47,-.14],[.08,-.5,-.08],[.06,-.5,-.04],[.05,-.5,.0],[.05,-.5,.03]],hx:[.04,.03,.03,.12,.25,.23],sx:.2,toe:14,th:[[1,0,0],[1,0,0],[1,0,0],[1,0,0],[.78,.61,-.63],[.5,0,-.85]],kd:[[0,-1,0],[0,-.5,-1],[0,-1,-.1],[0,-1,.35],[-.05,-.7,-.07],[-.79,.175,-.588]],level:[1,1,1,.6,0,0],az:44},
'Kettlebell overhead press':{h:[[14,3],[15,-11],[11,-29],[0,-51]],LP:[[.05,-.5,.03],[.05,-.5,.03],[.05,-.5,.03],[.05,-.5,.03]],hx:[.23,.28,.30,.21],sx:.15,ep:[.25,.8,.8,.3],th:[[.5,0,-.85],[.7,0,-.7],[.9,0,-.45],[.95,0,-.3]],rack:2,az:72},
'Kettlebell halo':{P:[[-.1,-.1,.2],[-.1,.2,.05],[-.1,.15,-.2]],sx:.15,G:'horns',ring:[[0,-.13,.26],[90,.15,.30],[180,.17,.25]],pole:{R:[[-.5,-.9,0],[-1,-.5,0],[-.8,.5,.8]],L:[[.5,-.9,0],[.7,-.4,1],[1.1,.3,.8]]},tilt:[20,95,180],ep:[.5,1.7,.8],az:60,el:23},
'Kettlebell swing':{h:[[-36.5,30.3],[-24,40.8],[2,47.4],[34,33],[46.8,7.5]],hx:.041,sx:.22,toe:16,two:1,kd:[[0,-.5,-1],[0,-1,-.75],[0,-1,-.05],[0,-1,.8],[0,-.25,1]],az:36},
'Hammer curl':{hx:[.32,.31,.28],th:[[0,0,1],[0,1,.15],[0,.25,-1]],az:48},
'Dumbbell thruster':{hx:[.27,.27,.27,.25],th:[[.35,0,-1],[.35,0,-1],[.35,0,-1],[.5,0,-1]],ep:[.35,.35,.35,.5],sx:.19,toe:20,head:[0,-15],az:40},
'Goblet reverse lunge':{hx:.05,toes:1,lift:[0,.07,.015,0,0,0],ep:.35,G:'horns',C:[[0,.05,.168],[0,.05,.168]],tilt:[10,10],az:26},
'Single-leg deadlift':{hx:.29,th:[.3,0,1],sx:.075,head:[0,-20],az:26},
'Triceps kickback':{hx:[.26,.26],th:[[0,0,1],[0,-1,.15]],ep:.05,sx:.13,az:28},
'Single-leg calf raise':{hx:.29,sx:.07,az:22,el:5},
'Farmer carry':{hx:.33,az:42,soft:.988},
'Kettlebell row':{h:[[4,49],[-12,20]],hx:.041,sx:.14,ep:[.3,.9],two:1,az:36},
'Kettlebell dead bug':{hx:.05,az:32,el:18,ep:.3,G:'horns',C:[[0,.425,.26],[0,.425,.26]],tilt:[0,0]},
'Kettlebell march':{hx:.33,sx:.09,az:52,soft:.992},
'March on the spot':{soft:.992,hx:.29,ep:.7,az:60},
'Well done':{sx:.13,az:68,P:[[.2,.33,.1],[.15,.44,.05]],LP:[[.1,-.49,.04],[.11,-.48,.03]],fist:'R',pole:{R:[[-1,-.3,.2],[-1,-.2,.2]],L:[[.3,0,-1],[.3,0,-1]]},th:[-.6,0,-.8],ep:.3},
'Breathe':{hx:.32,sx:.12,az:60},
'Walk':{hx:.27,ep:.4,sx:.08,az:48,soft:.986},
'Overhead reach':{sx:.13,P:[[.09,-.5,.03],[.5,-.02,.08],[.13,.5,.02]],pole:{R:[[-.3,0,-1],[0,-.2,-1],[-1,0,-.4]],L:[[.3,0,-1],[0,-.2,-1],[1,0,-.4]]},th:[.42,0,.9],ep:.1,az:74},
'Bodyweight squat':{hx:.19,sx:.2,toe:24,ep:.35,head:[0,-15],az:34},
'Zwift ride':{bike:1,az:28,el:9},
'Outdoor ride':{bike:1,road:1,az:28,el:9},
'body':{body:1,az:90,el:4}};
const SK=[["Pelvis","",[0,0.94687,-0.00243],[0.51298,0.48667,0.51298,0.48667]],["Spine_Lower","Pelvis",[0.14424,-0.0199,0],[0,0,0,1]],["Spine_Upper","Spine_Lower",[0.05695,-0.01187,0],[0,0,0,1]],["Neck","Spine_Upper",[0.35655,0.01988,0],[0,0,0,1]],["Head","Neck",[0.09797,0.02685,0],[0,0,0.03553,0.99937]],["Clavicle_R","Spine_Upper",[0.28207,0.03554,-0.02309],[0.00939,0.75761,-0.02625,0.65211]],["Thigh_R","Pelvis",[0,0,-0.10848],[0.06444,0.99711,0.00048,0.04034]],["Shin_R","Thigh_R",[0.43442,0,0],[-0.00048,-0.01915,-0.05146,0.99849]],["Foot_R","Shin_R",[0.44611,0,0],[-0.0001,0.07901,0.67845,0.73039]],["UpperArm_R","Clavicle_R",[0.19955,0.0,0.0],[-0.00616,0.3363,0.00896,0.94169]],["ForeArm_R","UpperArm_R",[0.25784,0,0],[-0.63672,-0.29208,0.2632,0.66333]],["Hand_R","ForeArm_R",[0.26235,0,0],[0.0009,-0.03983,0.02262,0.99895]],["Fingers_Proximal_R","Hand_R",[0.11337,0,0],[0.01365,0.0735,0.1821,0.98043]],["Fingers_Distal_R","Fingers_Proximal_R",[0.03796,0,0],[-0.00972,-0.01991,0.08657,0.996]],["Thumb_R","Hand_R",[0.04185,0.00322,0.02697],[-0.10461,-0.31142,0.30076,0.89533]],["Clavicle_L","Spine_Upper",[0.28207,0.03554,0.02309],[-0.00939,-0.75761,-0.02625,0.65211]],["Thigh_L","Pelvis",[0,0,0.10848],[0.06444,0.99711,-0.00048,-0.04034]],["Shin_L","Thigh_L",[0.43442,0,0],[0.00048,0.01915,-0.05146,0.99849]],["Foot_L","Shin_L",[0.44611,0,0],[0.0001,-0.07901,0.67845,0.73039]],["UpperArm_L","Clavicle_L",[0.19955,0.0,0.0],[0.00616,-0.3363,0.00896,0.94169]],["ForeArm_L","UpperArm_L",[0.25784,0,0],[0.63672,0.29208,0.2632,0.66333]],["Hand_L","ForeArm_L",[0.26235,0,0],[-0.0009,0.03983,0.02262,0.99895]],["Fingers_Proximal_L","Hand_L",[0.11337,0,0],[-0.01365,-0.0735,0.1821,0.98043]],["Fingers_Distal_L","Fingers_Proximal_L",[0.03796,0,0],[0.00972,0.01991,0.08657,0.996]],["Thumb_L","Hand_L",[0.04185,0.00322,-0.02697],[0.10461,0.31142,0.30076,0.89533]]];
export async function create(canvas,{size}={}){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!size});R.toneMapping=T.NoToneMapping;
 const sc=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,40),root=new T.Group(),B={};sc.add(root);
 for(const[n,p,t,q]of SK){const o=new T.Object3D();o.name=n;o.position.set(...t);o.quaternion.set(...q);(B[p]??root).add(o);B[n]=o}
 root.updateMatrixWorld(true);
 /* ---- rest pose measurements ---- */
 const wp=o=>o.getWorldPosition(V()),wq=o=>o.getWorldQuaternion(new T.Quaternion()),rest={};for(const k in B)rest[k]={p:wp(B[k]),q:wq(B[k]),l:B[k].position.clone(),lq:B[k].quaternion.clone()};
 const frame=(d,r)=>{const x=d.clone().normalize(),y=r.clone().addScaledVector(x,-r.dot(x)).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y)))};
 const RF={};for(const s of['R','L']){for(const[a,b,r]of[['Thigh','Shin',1],['Shin','Foot',1],['UpperArm','ForeArm',-1],['ForeArm','Hand',-1]])RF[a+s]=frame(rest[b+'_'+s].p.clone().sub(rest[a+'_'+s].p),V(0,0,r)).invert();RF['Hand'+s]=frame(rest['Fingers_Proximal_'+s].p.clone().sub(rest['Hand_'+s].p),V(0,0,-1)).invert()}
 const len=(a,b)=>rest[a].p.distanceTo(rest[b].p),LU=len('UpperArm_R','ForeArm_R'),LF=len('ForeArm_R','Hand_R'),LT=len('Thigh_R','Shin_R'),LS=len('Shin_R','Foot_R'),SX=Math.abs(rest.UpperArm_R.p.x),ANK=rest.Foot_R.p.y;
 const setW=(b,q)=>{const p=b.parent.getWorldQuaternion(new T.Quaternion()).invert();b.quaternion.copy(p.multiply(q));b.updateMatrixWorld(true)};
 const orient=(n,s,dir,pole,tw=0)=>{const q=frame(dir,pole);if(tw)q.premultiply(new T.Quaternion().setFromAxisAngle(dir.clone().normalize(),tw));q.multiply(RF[n+s]).multiply(rest[n+'_'+s].q);setW(B[n+'_'+s],q)};
 const ik=(S,Tg,a,b,pole,soft)=>{const d=Tg.clone().sub(S);let L=d.length();if(soft){const m=(a+b)*.998,k=m*.987;if(L>k)L=k+(m-k)*(1-Math.exp((k-L)/(m-k)))}d.normalize();L=Math.min(Math.max(L,Math.abs(a-b)+.02),(a+b)*.998);const u=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(0,a*a-u*u)),p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return{j:S.clone().addScaledVector(d,u).addScaledVector(p,h),e:S.clone().addScaledVector(d,L)}};

 /* ---- paint: one light, two tones per colour ---- */
 const PAL={skin:['#ffb892','#f39c75'],skinF:['#f5a981','#e58d67'],top:['#ff4b1f','#dc3410'],slv:['#ff4b1f','#dc3410'],slvF:['#ee4217','#cf2e0c'],topF:['#ee4217','#cf2e0c'],trim:['#c92b08','#b02405'],sho:['#26305f','#1b2349'],shoF:['#212a55','#181f42'],hem:['#8ea6ec','#7a92da'],shoe:['#26305f','#1b2349'],sole:['#d3def9','#b4c4ee'],sock:['#9fb3f0','#8398df'],hair:['#232a50','#181d3c'],ink:['#1c2244','#1c2244'],kit:['#b9c2d3','#7f8aa5'],kitF:['#a2acc0','#717c97'],steel:['#26305f','#1b2349'],pad:['#4a5aa8','#37458a'],leg:['#8396c8','#6b7fb5'],nose:['#fbac85','#e98e68']};
 const LV={value:V(-.70,.50,.52).normalize()},FM={};for(const k in PAL)FM[k]=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{L:LV,a:{value:new T.Color(PAL[k][0])},b:{value:new T.Color(PAL[k][1])},sp:{value:/kit/.test(k)?1:0},th:{value:/nose/.test(k)?-.12:/slv/.test(k)?-.10:.04}},vertexShader:'centroid varying vec3 vN,vP;void main(){vN=normalize(normalMatrix*normal);vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 L,a,b;uniform float sp,th;centroid varying vec3 vN,vP;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float d=dot(n,L),w=fwidth(d)*.7+1e-4,l=smoothstep(th-w,th+w,d);vec3 c=mix(b,a,l);
 if(sp>.5){vec3 q=vP*62.,i=floor(q),f=fract(q)-.5;float r=h(i),s=length(f+(vec3(h(i+3.),h(i+7.),h(i+11.))-.5)*.45),e=fwidth(s)+1e-3;c=mix(c,r>.5?vec3(.16,.2,.38):vec3(.93,.95,1.),step(.80,r+step(r,.12))*(1.-smoothstep(.17-e,.17+e,s))*.85);}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`});
 /* shirt and shorts: body and sleeves are separate shapes but one cloth, so a sleeve takes over the body's shading where the two meet */
 const mat4=()=>new T.Matrix4(),CL={shirt:{M:{value:mat4()},iM:{value:mat4()}},short:{M:{value:mat4()},iM:{value:mat4()}}};
 FM.frame=FM.top;
 for(const[k,c,own]of[['top','shirt',1],['slv','shirt',0],['slvF','shirt',0]])FM[k]=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...FM[k].uniforms,...CL[c],th:{value:k==='top'?-.10:.04}},vertexShader:'centroid varying vec3 vN,vW;void main(){vN=normalize(normalMatrix*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`uniform vec3 L,a,b;uniform float th;uniform mat4 M,iM;centroid varying vec3 vN,vW;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 p=(iM*vec4(vW,1.)).xyz,c=${c==='shirt'?'vec3(p.x/.195,max(0.,p.y-1.37)/.125,(p.z-.006)/.122)':'vec3(p.x/.172,min(0.,p.y-.93)/.085,(p.z+.003)/.111)'},g=${c==='shirt'?'c/vec3(.195,.125,.122)':'c/vec3(.172,.085,.111)'};float dT=(length(c)-1.)*.13;
 vec3 nT=normalize(mat3(viewMatrix)*mat3(M)*g),s=${own?'nT':'mix(n,nT,exp(-max(dT,0.)/.032))'};float h=${own?'th':'mix(-.8,th,exp(-max(dT,0.)/.032))'};
 float d=dot(normalize(s),L),w=fwidth(d)*.7+1e-4;gl_FragColor=vec4(mix(b,a,smoothstep(h-w,h+w,d)),1.);
 #include <colorspace_fragment>
}`});
 const RM=k=>mat4().compose(rest[k].p,rest[k].q,V(1,1,1)).invert(),RU=RM('Spine_Upper'),RP=RM('Pelvis');
 function wrap_(){root.updateMatrixWorld(true);const a=CL.shirt,b=CL.short;a.M.value.multiplyMatrices(B.Spine_Upper.matrixWorld,RU);b.M.value.multiplyMatrices(B.Pelvis.matrixWorld,RP);for(const c of[a,b])c.iM.value.copy(c.M.value).invert();}
 /* ---- shapes ---- */
 const cr=(rows,u)=>{const n=rows.length,k=Math.max(0,Math.min(n-2,rows.findIndex(r=>r[0]>u)-1<0&&u>=rows[n-1][0]?n-2:rows.findIndex(r=>r[0]>u)-1)),p1=rows[k],p2=rows[k+1],p0=rows[k-1]??p1,p3=rows[k+2]??p2,h=p2[0]-p1[0]||1,t=(u-p1[0])/h;return p1.map((a,i)=>{if(!i)return u;const m1=(p2[i]-p0[i])/((p2[0]-p0[0])||1)*h,m2=(p3[i]-p1[i])/((p3[0]-p1[0])||1)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2[i]+(t3-t2)*m2})};
 const skin_=(rings,NS)=>{const ps=[],ii=[];for(const r of rings)for(const p of r)ps.push(p.x,p.y,p.z);for(let a=0;a<rings.length-1;a++)for(let k=0;k<NS;k++){const p=a*NS+k,q=a*NS+(k+1)%NS;ii.push(p,q,p+NS,q,q+NS,p+NS)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ii);g.computeVertexNormals();return g};
 const se=(a,e)=>{const c=Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.abs(c)**(2/e),Math.sign(s)*Math.abs(s)**(2/e)]};
 /* rows: [t along A to Z, half width, half depth, sideways, forward]; round or flat ends */
 function loft(A,Z,rows,{c0=1,c1=1,e=2,NS=40,NR=26}={}){rows=rows.map(r=>[r[0],r[1],r[2],r[3]||0,r[4]||0]);const y=Z.clone().sub(A),L=y.length();y.normalize();const z=V(0,0,1).addScaledVector(y,-y.z).normalize(),x=V().crossVectors(y,z),rings=[],u0=rows[0][0],u1=rows.at(-1)[0],ring=(u,k,r)=>{const o=A.clone().addScaledVector(y,u).addScaledVector(x,r[3]||0).addScaledVector(z,r[4]||0),q=[];for(let i=0;i<NS;i++){const[c,s]=se(i/NS*Math.PI*2,e);q.push(o.clone().addScaledVector(x,c*r[1]*k).addScaledVector(z,s*r[2]*k))}rings.push(q);for(let i=0;i<NS;i++){const a=i/NS*Math.PI*2;NN.push(x.clone().multiplyScalar(Math.cos(a)/Math.max(.02,r[1])).addScaledVector(z,Math.sin(a)/Math.max(.02,r[2])).normalize().multiplyScalar(Math.sqrt(Math.max(0,1-tip*tip))).addScaledVector(y,tip))}};let tip=0;const NN=[];
  const a=cr(rows,u0),b=cr(rows,u1);if(c0)for(let i=0;i<8;i++){const t=(1-i/8)*Math.PI/2;tip=-Math.sin(t);ring(u0*L-Math.sin(t)*Math.min(a[1],a[2])*c0,Math.cos(t)+.001,a)}else ring(u0*L,.001,a);tip=0;
  for(let i=0;i<=NR;i++){const u=u0+(u1-u0)*i/NR;ring(u*L,1,cr(rows,u))}
  if(c1)for(let i=1;i<=8;i++){const t=i/8*Math.PI/2;tip=Math.sin(t);ring(u1*L+Math.sin(t)*Math.min(b[1],b[2])*c1,Math.cos(t)+.001,b)}else ring(u1*L,.001,b);const g=skin_(rings,NS),na=new Float32Array(NN.length*3);NN.forEach((n,i)=>{na[i*3]=-n.x;na[i*3+1]=-n.y;na[i*3+2]=-n.z});g.setAttribute('normal',new T.BufferAttribute(na,3));return g}
 const put=(g,m,b)=>{const o=new T.Mesh(g,FM[m]);sc.add(o);o.updateMatrixWorld(true);B[b].attach(o);o.frustumCulled=false;return o},Y=y=>V(0,y,0);
 /* torso, hips, neck */
 put(loft(Y(0),Y(1),[[.930,.198,.130,0,.002],[.98,.192,.126,0,.002],[1.04,.181,.118,0,.001],[1.12,.171,.109,0,.000],[1.22,.180,.114,0,.003],[1.32,.194,.121,0,.008],[1.395,.196,.110,0,.010],[1.44,.152,.087,0,.012],[1.475,.092,.066,0,.016],[1.492,.070,.060,0,.020]],{c0:.05,c1:.2,e:2.35,NR:44}),'top','Spine_Upper');
 put(loft(Y(0),Y(1),[[1.468,.083,.069,0,.017],[1.488,.074,.0635,0,.0215],[1.497,.067,.060,0,.024]],{c0:0,c1:0,NR:3}),'trim','Spine_Upper');
 put(loft(Y(0),Y(1),[[.850,.120,.092,0,-.004],[.91,.172,.112,0,-.004],[.96,.170,.108,0,.000],[1.0,.156,.100,0,.002]],{c0:.6,c1:0,e:2.3}),'sho','Pelvis');
 put(loft(rest.Neck.p.clone().add(V(0,-.05,-.004)),rest.Head.p.clone().add(V(0,.05,.004)),[[0,.053,.053],[1,.051,.054]]),'skin','Neck');
 const SH={},ZB=.205;function bend(S,a){const G=SH[S];if(Math.abs(G.userData.b-a)<.004)return;G.userData.b=a;for(const o of G.children){const P=o.userData.p,q=o.geometry.attributes.position,A=q.array;for(let i=0;i<P.length;i+=3){const z=P[i+2]-ZB,k=Math.max(0,Math.min(1,z/.05+.6)),t=a*k*k*(3-2*k),c=Math.cos(t),n=Math.sin(t),y=P[i+1],on=k>0;A[i+1]=on?y*c+z*n:y;A[i+2]=on?ZB-y*n+z*c:P[i+2]}q.needsUpdate=true;o.geometry.computeVertexNormals()}}
 for(const S of['R','L']){const F=S==='L'?'F':'',sg=S==='R'?-1:1,U=rest['UpperArm_'+S].p,E_=rest['ForeArm_'+S].p,H=rest['Hand_'+S].p,Th=rest['Thigh_'+S].p,Kn=rest['Shin_'+S].p,An=rest['Foot_'+S].p;
  put(loft(V(sg*.045,1.432,.016),U.clone().add(V(-sg*.004,.004,0)),[[0,.052,.056],[.5,.056,.062],[1,.060,.064]],{c0:.6,c1:.9}),'slv'+F,'Clavicle_'+S);
  put(loft(U,E_,[[0,.054,.054],[.35,.050,.053,0,.003],[.7,.045,.046,0,.002],[1,.041,.041]]),'skin'+F,'UpperArm_'+S);
  put(loft(U,E_,[[0,.062,.064],[.2,.0625,.065],[.46,.061,.063]],{c1:0,c0:1}),'slv'+F,'UpperArm_'+S);
  put(loft(U,E_,[[.45,.0622,.0642],[.50,.062,.064]],{c0:0,c1:0,NR:3}),'trim','UpperArm_'+S);
  put(loft(E_,H,[[0,.041,.041],[.10,.044,.044],[.28,.047,.046],[.60,.037,.036],[1,.0265,.0265]],{c1:.4}),'skin'+F,'ForeArm_'+S);
  put(loft(Th,Kn,[[.34,.079,.084,0,.003],[.45,.077,.082,0,.004],[.8,.061,.063,0,.002],[1,.054,.055]]),'skin'+F,'Thigh_'+S);
  put(loft(Th,Kn,[[.02,.077,.087,0,-.002],[.22,.092,.102],[.54,.090,.095,0,.002]],{c1:0,c0:.9}),'sho'+F,'Thigh_'+S);
  put(loft(Th,Kn,[[.538,.0912,.0962,0,.002],[.575,.0908,.0958,0,.002]],{c0:0,c1:0,NR:3}),'hem','Thigh_'+S);
  put(loft(Kn,An,[[0,.054,.055],[.16,.0545,.0575,0,-.003],[.36,.0555,.0615,0,-.009],[.60,.045,.050,0,-.007],[.85,.034,.036,0,-.001],[1,.033,.035]]),'skin'+F,'Shin_'+S);
  put(loft(Kn,An,[[.80,.0385,.041,0,-.002],[1,.037,.040]],{c0:.12,c1:0,NR:4}),'sock','Shin_'+S);
  /* shoe */
  const G=new T.Group(),hx=sg*0.196,tx=sg*0.210,Ln=.30;G.position.set(hx,0,-.066);G.rotation.y=Math.atan2(tx-hx,.24);
  const sec=[[0,.022,.080],[.05,.037,.112],[.18,.041,.122],[.30,.042,.116],[.44,.044,.098],[.58,.048,.080],[.72,.051,.068],[.84,.049,.061],[.93,.040,.055],[1,.020,.044]],rg=[],N=48;for(let i=0;i<=40;i++){const u=i/40,[,w,h]=cr(sec,u),q=[];for(let k=0;k<N;k++){const a=k/N*Math.PI*2,c=Math.cos(a),n=Math.sin(a);q.push(V(Math.sign(c)*Math.abs(c)**.75*w,n>0?.018+n**.7*(h-.018):.018+n*.004,u*Ln))}rg.push(q)}
  const cp=(q,z)=>{const c=q.reduce((a,p)=>a.add(p),V()).multiplyScalar(1/N);return[.9,.6,.001].map((k,i)=>q.map(p=>c.clone().lerp(p,k).setZ(p.z+z*(i+1)*.004)))};G.add(new T.Mesh(skin_([...cp(rg[0],-1).reverse(),...rg,...cp(rg.at(-1),1)],N),FM.shoe));
  const so=[];for(const[y,k]of[[-.001,.001],[-.001,.97],[.004,1.03],[.017,1.03],[.021,.98],[.021,.001]]){const q=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,u=.5-.5*Math.cos(a),w=cr(sec,u)[1]*.96+.004,cx=.5+(u-.5)*(k>.5?k*.99:k);q.push(V(Math.sign(Math.sin(a)||1)*w*(k>.5?k:k)*Math.min(1,Math.abs(Math.sin(a))*3+.0),y,cx*Ln))}so.push(q)}G.add(new T.Mesh(skin_(so,N),FM.sole));
  G.children.forEach(o=>{o.userData.p=o.geometry.attributes.position.array.slice()});SH[S]=G;G.userData.b=0;
  sc.add(G);G.updateMatrixWorld(true);B['Foot_'+S].attach(G)}
 /* head: sections by height, then hair grown from a drawn hairline */
 const HS=[[0,.026,.030,0,.030],[.018,.044,.052,0,.020],[.050,.062,.075,0,.008],[.092,.072,.088,0,.002],[.135,.0755,.094,0,-.002],[.180,.0725,.092,0,-.004],[.216,.058,.074,0,-.006],[.238,.034,.044,0,-.006],[.246,.004,.006,0,-.006]],H0=V(0,1.527,.052);
 {const G=new T.Group();G.position.copy(H0);const HP=(th,y,o=0)=>{const r=cr(HS,y),c=Math.sin(th),s=Math.cos(th),k=(Math.abs(c)**2.15+Math.abs(s)**2.15)**(-1/2.15);return V(c*k*(r[1]+o),y,s*k*(r[2]+o)+r[4])},N=64,rg=[];
  for(let i=0;i<=44;i++){const y=.246*(.5-.5*Math.cos(i/44*Math.PI)),q=[];for(let k=0;k<N;k++)q.push(HP(k/N*Math.PI*2,Math.min(y,.2459)));rg.push(q)}G.add(new T.Mesh(skin_(rg,N),FM.skin));
  /* angle from the face: 0 front, 180 nape */
  const HL=[[0,.190],[28,.190],[46,.184],[60,.160],[72,.118],[80,.104],[89,.106],[97,.140],[108,.150],[120,.128],[136,.076],[156,.060],[180,.058]],hr=[],M=30;
  for(let i=0;i<=M;i++){const q=[];for(let k=0;k<N*2;k++){const th=k/(N*2)*Math.PI*2-Math.PI,ad=Math.abs(th)/D,sw=Math.sin(th),h0=cr(HL,Math.min(179.9,ad))[1]+(ad<58?sw*.008*Math.cos(ad/58*Math.PI/2):0),u=i/M,y=h0+(.2455-h0)*u,fr=Math.max(0,Math.cos(th)),up=Math.min(1,Math.max(0,(y-.12)/.12)),ease=Math.min(1,u*5),rd=Math.sqrt(1-(1-ease)**2),o=(.004+.007*up+.013*up*fr)*rd,p=HP(th,y,o);p.y+=(.016*up*up+.012*up*fr*(1+.35*sw))*rd;q.push(p)}hr.push(q)}{const c=hr.at(-1),m=c.reduce((a,p)=>a.add(p),V()).multiplyScalar(1/c.length);for(const k of[.66,.33,.001])hr.push(c.map(p=>{const q=m.clone().lerp(p,k);q.y+=(1-k*k)*.0025;return q}))}
  G.add(new T.Mesh(skin_(hr,N*2),FM.hair));
  const zf=(x,y)=>{let a=0,b=1.2;for(let i=0;i<24;i++){const m=(a+b)/2;HP(m,y).x<Math.abs(x)?a=m:b=m}return HP(a,y).z},add=(g,m,x,y,dz,rz=0)=>{const o=new T.Mesh(g,FM[m]);o.position.set(x,y,zf(x,y)+dz);o.rotation.z=rz;G.add(o);return o};
  for(const s of[-1,1]){const ey=add(new T.SphereGeometry(.0088,20,14),'ink',s*.030,.126,-.0035);ey.scale.set(.80,1.2,.6);ey.rotation.y=s*.3;const br=new T.CatmullRomCurve3([-.016,-.005,.007,.017].map((d,i)=>{const x=s*(.032+d),y=.1475+[.0,.004,.0045,.0005][i];return V(x,y,zf(x,y)+.0005)}));G.add(new T.Mesh(new T.TubeGeometry(br,16,.0034,8),FM.hair));
   const er=new T.Mesh(new T.SphereGeometry(.021,24,16),FM[s>0?'skinF':'skin']),ep=HP(s*94*D,.118);er.position.set(ep.x+s*.001,.118,ep.z);er.scale.set(.42,1.15,.74);er.rotation.y=s*.35;G.add(er)}
  /* nose: a small wedge */
  const nz=.118,nr=[[0,.0045,.004],[.45,.0072,.011],[.8,.0115,.0175],[1,.0085,.011]],ng=[];for(let i=0;i<=14;i++){const u=i/14,[,w,d]=cr(nr,u),y=nz+.014-u*.044,q=[];for(let k=0;k<20;k++){const a=k/20*Math.PI*2;q.push(V(Math.cos(a)*w,y,zf(0,y)-.004+Math.max(-.2,Math.sin(a))*d))}ng.push(q)}{const c=ng.at(-1);ng.push(c.map(p=>V(p.x*.5,p.y-.0035,p.z-.003)),c.map(p=>V(0,p.y-.004,zf(0,p.y)-.002)))}G.add(new T.Mesh(skin_(ng,20),FM.nose));
  G.scale.setScalar(1.06);sc.add(G);G.updateMatrixWorld(true);B.Head.attach(G)}
 /* hands: x along the handle to the thumb, y along the forearm, z out of the palm. Origin = middle of the handle */
 const HD={};for(const S of['R','L']){const m=FM['skin'+(S==='L'?'F':'')],mk=()=>{const g=new T.Group();g.matrixAutoUpdate=false;sc.add(g);return g},ad=(g,ge,p,r)=>{const o=new T.Mesh(ge,m);o.position.set(...p);if(r)o.rotation.set(...r);g.add(o);return o};
  const palm=(g,p,s)=>{const o=ad(g,new T.SphereGeometry(1,28,20),p);const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){const v=[a.getX(i),a.getY(i),a.getZ(i)].map(c=>Math.sign(c)*Math.abs(c)**.62);a.setXYZ(i,...v)}o.geometry.computeVertexNormals();o.scale.set(...s)};
  const f=mk();palm(f,[0,-.038,-.020],[.040,.040,.019]);{const w=ad(f,new T.SphereGeometry(1,20,16),[0,-.074,-.026]);w.scale.set(.029,.030,.0245)}for(let i=0;i<4;i++){const cv=new T.CatmullRomCurve3([200,160,120,80,40,0,-40,-75].map(a=>V(0,Math.sin((a)*D)*0,0).set(0,Math.cos((a-90)*D)*.0265*0+Math.sin((180-a)*D*0+0)*0,0)));const pts=[];for(let q=0;q<=10;q++){const a=(-90+q*25)*D;pts.push(V(0,Math.cos(a)*.0265,Math.sin(a)*.0265))}ad(f,new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.0112,10),[-.0300+i*.0198,0,0]);ad(f,new T.SphereGeometry(.0112,12,10),[-.0300+i*.0198,pts.at(-1).y,pts.at(-1).z])}
  {const c=new T.CatmullRomCurve3([V(.036,-.052,-.012),V(.046,-.030,.012),V(.034,-.012,.030),V(.012,-.002,.036)]);ad(f,new T.TubeGeometry(c,18,.0118,10),[0,0,0]);ad(f,new T.SphereGeometry(.0118,12,10),[.012,-.002,.036]);ad(f,new T.SphereGeometry(.0118,12,10),[.036,-.052,-.012])}
  const o=mk();palm(o,[0,-.040,-.026],[.039,.044,.0135]);{const w=ad(o,new T.SphereGeometry(1,20,16),[0,-.076,-.028]);w.scale.set(.030,.032,.0215)}for(let i=0;i<4;i++){const l=[.046,.058,.060,.050][i],x=-.0295+i*.0197,c=new T.CatmullRomCurve3([V(x*.95,-.008,-.026),V(x*1.02,l*.5,-.024),V(x*1.06,l,-.018)]);ad(o,new T.TubeGeometry(c,12,.0102,10),[0,0,0]);ad(o,new T.SphereGeometry(.0102,12,10),[x*1.06,l,-.018])}
  {const c=new T.CatmullRomCurve3([V(.028,-.062,-.024),V(.050,-.038,-.018),V(.062,-.010,-.014)]);ad(o,new T.TubeGeometry(c,14,.0112,10),[0,0,0]);ad(o,new T.SphereGeometry(.0112,12,10),[.062,-.010,-.014])}
  const u=mk();palm(u,[0,-.040,-.026],[.039,.044,.0135]);{const w=ad(u,new T.SphereGeometry(1,20,16),[0,-.076,-.028]);w.scale.set(.030,.032,.0215)}
  for(let i=0;i<4;i++){const x=(-.0295+i*.0197)*1.04,l=[.9,1,1.02,.94][i],c=new T.CatmullRomCurve3([V(x,-.010,-.026),V(x,.022*l,-.024),V(x,.047*l,-.008),V(x,.056*l,.018),V(x,.050*l,.040)]);ad(u,new T.TubeGeometry(c,18,.0106,10),[0,0,0]);ad(u,new T.SphereGeometry(.0106,12,10),[x,.050*l,.040])}
  {const c=new T.CatmullRomCurve3([V(.028,-.062,-.024),V(.050,-.040,-.012),V(.058,-.018,.012),V(.056,-.004,.030)]);ad(u,new T.TubeGeometry(c,16,.0114,10),[0,0,0]);ad(u,new T.SphereGeometry(.0114,12,10),[.056,-.004,.030])}
  HD[S]={f,o,u}}
 function hand(S,fist){const sg=S==='R'?-1:1,Rh=wq(B['Hand_'+S]).multiply(rest['Hand_'+S].q.clone().invert()),r0=rest['Fingers_Proximal_'+S].p.clone().sub(rest['Hand_'+S].p).normalize(),th=V(0,0,1).addScaledVector(r0,-r0.z).normalize(),pn=V().crossVectors(th,r0).multiplyScalar(-sg).normalize();if(pn.x*sg>0)pn.negate();
  const d=r0.applyQuaternion(Rh),x=th.applyQuaternion(Rh),z=pn.applyQuaternion(Rh),p=wp(B['Hand_'+S]).addScaledVector(d,.088).addScaledVector(z,.03),M=new T.Matrix4().makeBasis(x,d,z).setPosition(p);for(const k of['f','o','u']){const g=HD[S][k];g.visible=k===(fist?'f':ex?.G==='ends'?'u':'o');g.matrix.copy(M);g.updateMatrixWorld(true)}}
 /* one clean oval on the floor */
 const sh=new T.Mesh(new T.CircleGeometry(1,72).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#cad6f4',depthTest:false,depthWrite:false}));sh.renderOrder=-10;sc.add(sh);const flat=(c,d)=>{const o=new T.Mesh(sh.geometry,new T.MeshBasicMaterial({color:c,depthTest:d,depthWrite:d}));if(!d)o.renderOrder=-9;o.visible=false;sc.add(o);return o},CP=[...Array(10)].map(()=>flat('#a9b9ea',false)),TP=[0,1].map(()=>flat('#2f3c80',true));
 function patch(){let n=0,k=0;const add=(x,z,a,b,r=0)=>{const o=CP[n++];if(!o)return;o.visible=true;o.position.set(x,0,z);o.scale.set(a,1,b);o.rotation.y=r};CP.forEach(o=>o.visible=false);TP.forEach(o=>o.visible=false);if(ex.bike)return;const top=m.b?new T.Box3().setFromObject(bench.children[0]):null;
  for(const S of['R','L']){const G=SH[S];G.updateWorldMatrix(true,false);const a=G.localToWorld(V(0,0,ZB)),h=G.localToWorld(V(0,0,.05)),d=V(0,0,1).applyQuaternion(wq(G)),t=G.userData.b>.05,yaw=Math.atan2(d.x,d.z);if(a.y<.03&&name!=='Side plank'){const c=t?a.clone().add(V(Math.sin(yaw)*.045,0,Math.cos(yaw)*.045)):a.clone().lerp(h,.45);add(c.x,c.z,.066,t?.075:.175,yaw)}
   const g=HD[S].o.visible?HD[S].o:HD[S].f,p=V(0,-.01,0).applyMatrix4(g.matrix);if(p.y<.08)add(p.x,p.z,.062,.105);else if(top&&g===HD[S].o&&Math.abs(p.y-top.max.y)<.06&&Math.abs(p.x)<.16&&p.z>top.min.z&&p.z<top.max.z){const o=TP[k++];o.visible=true;o.position.set(p.x,top.max.y+.001,p.z);o.scale.set(.058,1,.098)}const el=wp(B['ForeArm_'+S]);if(el.y<.07){if(p.y<.08)add((el.x+p.x)/2,(el.z+p.z)/2,.05,.05+Math.hypot(p.x-el.x,p.z-el.z)/2,Math.atan2(p.x-el.x,p.z-el.z));else add(el.x,el.z,.055,.065)}}}
 /* one floor shadow for the whole movement, unless the feet travel */
 const ROAM=['Reverse lunge','Step-up','Suitcase carry','Farmer carry','Goblet reverse lunge','Walk','March on the spot'];let gb=null,gather=null;
 function ground(){patch();let b=new T.Box3();for(const S of['R','L']){for(const[n,h]of[['Foot_',.2],['Hand_',.16],['Shin_',.16],['ForeArm_',.13]]){const p=wp(B[n+S]);if(p.y<h){b.expandByPoint(p);if(/Hand/.test(n))b.expandByPoint(p.clone().add(V(0,0,.13)))}}const q=wp(B['Foot_'+S]).add(V(0,-.05,.17).applyQuaternion(wq(B['Foot_'+S]).multiply(rest['Foot_'+S].q.clone().invert())));if(q.y<.12)b.expandByPoint(q)}for(const n of['Pelvis','Spine_Upper','Head']){const p=wp(B[n]);if(p.y<.3){b.expandByPoint(p);if(n==='Head')b.expandByPoint(p.add(V(0,0,-.16)))}}if(bench.children.length){bench.updateMatrixWorld(true);b.union(new T.Box3().setFromObject(bench))}if(ex.bike){b.expandByPoint(V(-.2,0,-.5));b.expandByPoint(V(.2,0,.85))}if(b.isEmpty())b.expandByPoint(wp(B.Foot_L));if(gather)gather.union(b);else if(gb)b=gb;const c=b.getCenter(V()),s=b.getSize(V());sh.position.set(c.x,0,c.z);sh.scale.set(Math.max(.19,s.x/2*1.12+.13),1,Math.max(.22,s.z/2*1.08+.13))}
 /* ---- equipment ---- */
 const iron=FM.steel,chrome=FM.leg,pad=FM.pad,frameM=FM.leg,grind=FM.kit,grindK=FM.kit,grip_=FM.steel,msh=(g,m)=>new T.Mesh(g,m);
 const hexG=(()=>{const r=.052,h=new T.Shape();for(let k=0;k<6;k++){const a0=k*Math.PI/3,a1=(k+1)*Math.PI/3,p0=[Math.cos(a0)*r,Math.sin(a0)*r],p1=[Math.cos(a1)*r,Math.sin(a1)*r],m=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],A=m(p0,p1,.16),Z=m(p0,p1,.84),nx=[Math.cos(a1+Math.PI/3)*r,Math.sin(a1+Math.PI/3)*r],N=m(p1,nx,.16);if(!k)h.moveTo(...A);h.lineTo(...Z);h.quadraticCurveTo(...p1,...N)}return new T.ExtrudeGeometry(h,{depth:.058,bevelEnabled:true,bevelThickness:.012,bevelSize:.010,bevelSegments:5,curveSegments:6}).translate(0,0,-.029)})();
 const mkDb=gm=>{const G=new T.Group();G.add(msh(new T.CylinderGeometry(.0155,.0155,.14,24).rotateX(Math.PI/2),grip_));for(const s of[-1,1]){const h=msh(hexG,gm);h.position.z=s*.106;const c=msh(new T.CylinderGeometry(.021,.021,.012,24).rotateX(Math.PI/2),chrome);c.position.z=s*.062;G.add(h,c)}return G};
 const mkKb=()=>{const G=new T.Group(),b=msh(new T.SphereGeometry(.098,48,32),grindK);b.position.y=-.155;const cv=new T.CatmullRomCurve3([V(-.052,-.095,0),V(-.086,-.035,0),V(-.070,.000,0),V(0,.006,0),V(.070,.000,0),V(.086,-.035,0),V(.052,-.095,0)]);G.add(b,msh(new T.TubeGeometry(cv,48,.0155,14),grip_));const ba=msh(new T.CylinderGeometry(.052,.058,.016,32),iron);ba.position.y=-.247;G.add(ba);return G};
 const props={R:mkDb(FM.kit),L:mkDb(FM.kitF),kb:mkKb()};const bench=new T.Group();sc.add(props.R,props.L,props.kb,bench);
 function setBench(m){bench.clear();if(m.b){const[x,y,w]=m.b,top=(182-y)*K,z0=(x-100)*K,l=w*K,p=msh(new T.BoxGeometry(m.wide??.3,.075,l,1,1,1),pad);p.position.set(0,top-.0375,z0+l/2);bench.add(p);for(const e of[.12,.88]){const h=top-.075,f=msh(new T.BoxGeometry(.05,h,.05),frameM);f.position.set(0,h/2,z0+l*e);const c=msh(new T.BoxGeometry(.42,.04,.05),frameM);c.position.set(0,.02,z0+l*e);bench.add(f,c)}}
  if(m.box){const[x,y,w]=m.box,h=(182-y)*K,p=msh(new T.BoxGeometry(.7,h,w*K),pad);p.position.set(0,h/2,(x-100+w/2)*K);bench.add(p)}}
 /* bike on a direct-drive trainer */
 const bikeG=new T.Group();sc.add(bikeG);{const paintM=FM.frame,rub=FM.steel;
  const tube=(a,b,ra,rb,mt)=>{const d=b.clone().sub(a),o=msh(new T.CylinderGeometry(rb,ra,d.length(),20),mt);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());bikeG.add(o);return o};
  const bb=V(0,.29,0),st=V(0,.80,-.165),ht=V(0,.86,.385),hb=V(0,.70,.455),ax=V(0,.335,-.41),fx=V(0,.335,.70),sd=V(0,.897,-.215);
  tube(bb,st,.018,.016,paintM);tube(st,ht,.016,.018,paintM);tube(bb,hb,.026,.024,paintM);tube(hb,ht,.024,.022,paintM);tube(st,sd,.013,.013,rub);
  for(const x of[-1,1]){tube(V(x*.02,.29,0),V(x*.065,.335,-.41),.011,.009,paintM);tube(V(x*.02,.78,-.16),V(x*.065,.335,-.41),.008,.008,paintM);tube(V(x*.028,.69,.46),V(x*.052,.335,.70),.015,.010,rub)}
  const w=new T.Group();w.position.copy(fx);w.add(msh(new T.TorusGeometry(.325,.014,16,80).rotateY(Math.PI/2),rub),msh(new T.TorusGeometry(.298,.017,12,80).rotateY(Math.PI/2),iron),msh(new T.CylinderGeometry(.02,.02,.1,16).rotateZ(Math.PI/2),chrome));for(let i=0;i<18;i++){const c=msh(new T.CylinderGeometry(.0013,.0013,.28,5),chrome);c.position.y=.15;const g=new T.Group();g.add(c);g.rotation.x=i*Math.PI/9;w.add(g)}bikeG.add(w);
  /* outdoors the trainer gives way to a real back wheel */
  const rw=w.clone();rw.position.copy(ax);bikeG.add(rw);const TR=[],n0=bikeG.children.length;bikeG.userData.road=on=>{rw.visible=on;for(const o of TR)o.visible=!on};bikeG.userData.wheels=[w,rw];
  /* trainer */
  const fly=msh(new T.CylinderGeometry(.155,.155,.075,48).rotateZ(Math.PI/2),iron);fly.position.set(.09,.30,-.41);const cap=msh(new T.CylinderGeometry(.115,.115,.08,48).rotateZ(Math.PI/2),frameM);cap.position.copy(fly.position);const bd=msh(new T.BoxGeometry(.12,.3,.2),iron);bd.position.set(.0,.19,-.43);bikeG.add(fly,cap,bd);for(const x of[-1,1])tube(V(0,.05,-.42),V(x*.36,.022,-.54),.024,.02,iron);tube(V(0,.05,-.42),V(0,.022,-.08),.024,.02,iron);
  TR.push(...bikeG.children.slice(n0));
  const cog=msh(new T.CylinderGeometry(.045,.045,.03,24).rotateZ(Math.PI/2),chrome);cog.position.set(-.05,.335,-.41);bikeG.add(cog);
  /* saddle, bar */
  const sa=msh(new T.CapsuleGeometry(.03,.2,8,20).rotateX(Math.PI/2),rub);sa.scale.set(1,.6,1);sa.position.set(0,.912,-.17);const sb=msh(new T.SphereGeometry(.07,24,16),rub);sb.scale.set(1,.32,.8);sb.position.set(0,.917,-.27);bikeG.add(sa,sb);
  tube(ht,V(0,.985,.36),.017,.017,rub);tube(V(0,.985,.36),V(0,1.0,.43),.016,.016,rub);tube(V(-.2,1.0,.43),V(.2,1.0,.43),.0135,.0135,rub);for(const x of[-1,1]){const cv=new T.CatmullRomCurve3([V(x*.2,1.0,.43),V(x*.2,1.0,.5),V(x*.2,.95,.545),V(x*.2,.885,.52),V(x*.2,.865,.45),V(x*.2,.865,.41)]);bikeG.add(msh(new T.TubeGeometry(cv,30,.0135,12),rub));const hd=msh(new T.CapsuleGeometry(.016,.055,6,14).rotateX(Math.PI/2-.5),rub);hd.position.set(x*.2,1.025,.52);bikeG.add(hd)}
  const cr=new T.Group();cr.position.copy(bb);const ring=msh(new T.TorusGeometry(.095,.007,8,60).rotateY(Math.PI/2),chrome);ring.position.x=-.05;cr.add(ring);for(let i=0;i<4;i++){const a=msh(new T.BoxGeometry(.008,.19,.018),iron);a.position.x=-.05;a.rotation.x=i*Math.PI/4;cr.add(a)}for(const x of[-1,1]){const a=msh(new T.BoxGeometry(.018,.19,.030),FM.kit);a.position.set(x*.075,x*.085,0);cr.add(a)}bikeG.add(cr);bikeG.userData.crank=cr;for(const S of['R','L']){const p=msh(new T.BoxGeometry(.125,.022,.085),FM.kit);bikeG.userData['p'+S]=p;bikeG.add(p)}
  for(const y of[-.09,.09]){const a=V(-.05,.29+y,0),b=V(-.05,.335+y*.5,-.41);tube(a,b,.004,.004,chrome)}}
 /* ---- pose ---- */
 let name,m,ex;const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],t)):a+(b-a)*t,kf=(v,s,t)=>Array.isArray(v)?v.length>2?run(i=>v[i],v.length-1,s,t):mix(v[Math.min(s,v.length-1)],v[Math.min(s+1,v.length-1)],t):v;
 /* three or more key positions: one flowing curve through them, never past them */
 const mono=(p0,p1,p2,p3,t)=>{const a=p1-(p0??p1),b=p2-p1,c=(p3??p2)-p2,tg=(x,y)=>x*y>0?2*x*y/(x+y):0,m1=p0==null?b:tg(a,b),m2=p3==null?b:tg(b,c),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p1+(t3-2*t2+t)*m1+(3*t2-2*t3)*p2+(t3-t2)*m2},
 run=(f,N,s,t)=>{const g=i=>i<0||i>N?null:f(i),a=g(s-1),b=f(s),c=f(Math.min(s+1,N)),d=g(s+2);return Array.isArray(b)?b.map((_,i)=>run(k=>f(k)[i],N,s,t)):mono(a,b,c,d,t)};
 const kv=(v,s,t)=>Array.isArray(v[0])?kf(v,s,t):v;
 const sl=(a,b,t)=>{const la=a.length(),lb=b.length(),q=new T.Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize());return a.clone().normalize().applyQuaternion(new T.Quaternion().slerp(q,t)).multiplyScalar(la+(lb-la)*t)};
 function limb(S,sh,el,ha,pU,pF){orient('UpperArm',S,el.clone().sub(sh),pU);orient('ForeArm',S,ha.clone().sub(el),pF);orient('Hand',S,ha.clone().sub(el),pF)}
 const curl=(S,k)=>{const hd=V(1,0,0);for(const[b,d]of[['Fingers_Proximal',50],['Fingers_Distal',55]]){const o=B[b+'_'+S];o.quaternion.copy(rest[b+'_'+S].lq).premultiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),d*D*k));o.updateMatrixWorld(true)}};
 function reset(){for(const k in B){B[k].position.copy(rest[k].l);B[k].quaternion.copy(rest[k].lq)}for(const k in props)props[k].visible=false}
 function pivot(p,q){B.Pelvis.position.copy(p);B.Pelvis.quaternion.copy(q).multiply(rest.Pelvis.q);root.updateMatrixWorld(true)}
 const rotW=(n,ax,d)=>{const q=wq(B[n]);q.premultiply(new T.Quaternion().setFromAxisAngle(ax,d*D));setW(B[n],q)};
 function rider(t){reset();const a=t*Math.PI*2,q=new T.Quaternion().setFromAxisAngle(V(1,0,0),36*D);pivot(V(0,1.075,-.25),q);rotW('Neck',V(1,0,0),-24);
  bikeG.userData.crank.rotation.x=a;bikeG.userData.road(!!ex.road);if(ex.road)for(const w of bikeG.userData.wheels)w.rotation.x=a*2;for(const S of['R','L']){const sg=S==='R'?-1:1,ph=a+(S==='R'?0:Math.PI),pd=V(sg*.125,.29-Math.cos(ph)*.17,-Math.sin(ph)*.17),pit=(18+12*Math.sin(ph))*D,hip=wp(B['Thigh_'+S]),tq=new T.Quaternion().setFromAxisAngle(V(1,0,0),pit),an=pd.clone().add(V(0,.0125+ANK,-.145).applyQuaternion(tq)),dz=an.z-hip.z,dy=hip.y-an.y,L=ik(hip,an,LT,LS,V(0,dz,dy).normalize()),pol=V(0,dz,dy);
   orient('Thigh',S,L.j.clone().sub(hip),pol);orient('Shin',S,L.e.clone().sub(L.j),pol);setW(B['Foot_'+S],new T.Quaternion().setFromAxisAngle(V(1,0,0),pit).multiply(rest['Foot_'+S].q));bikeG.userData['p'+S].position.copy(pd);bikeG.userData['p'+S].quaternion.copy(tq);
   const sh=wp(B['UpperArm_'+S]),dd=V(0,-.10,1).normalize(),pw=V(0,-1,-.10).normalize(),tg=V(sg*.2,1.035,.455).addScaledVector(dd,-.088).addScaledVector(pw,-.03),u=ik(sh,tg,LU,LF,V(sg*.35,-1,-.3));LOG[S]={fd:u.e.clone().sub(u.j).normalize(),hd:dd,tp:V(-sg,0,0),ua:u.j.clone().sub(sh).normalize(),want:tg,got:u.e};limb(S,sh,u.j,u.e,V(sg*.35,-1,-.3),V(sg*.6,-1,-.2));orient('Hand',S,dd,V(sg,0,0));curl(S,1);fst[S]=1}}
 function standing(){reset();pivot(rest.Pelvis.p,new T.Quaternion());for(const S of['R','L']){const sg=S==='R'?-1:1,sh=wp(B['UpperArm_'+S]);limb(S,sh,sh.clone().add(V(sg*.09,-.24,-.01)),sh.clone().add(V(sg*.15,-.49,.05)),V(sg*.5,0,-1),V(sg*.6,0,-.8));curl(S,.4)}}
 function sideplank(t){reset();const th=(31.5+(13.5-31.5)*t)*D,tl=(4+(13.5-4)*t)*D,up=a=>V(0,Math.sin(a),Math.cos(a)),fr=V(-1,0,0),bas=u=>new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V().crossVectors(u,fr),u,fr)),ul=up(tl),ut=up(th),leg=(LT+LS)*.995,q=bas(ut),ql=bas(ul);
  pivot(V(0,.085+leg*Math.sin(tl)+.07,-.35+leg*(Math.cos(tl)-1)),q);{const dy=.085+leg*Math.sin(tl)-wp(B.Thigh_L).y;pivot(wp(B.Pelvis).add(V(0,dy,0)),q)}let low;
  for(const S of['L','R']){const hip=wp(B['Thigh_'+S]);let dn=ul.clone().negate();if(S==='L')low=hip.clone().addScaledVector(dn,LT+LS);else dn=low.clone().add(V(0,.09,0)).sub(hip).normalize();orient('Thigh',S,dn,fr);orient('Shin',S,dn,fr);setW(B['Foot_'+S],bas(dn.clone().negate()).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),.12)).multiply(rest['Foot_'+S].q))}
  let sh=wp(B.UpperArm_L),e=V(sh.x,.045,sh.z);limb('L',sh,e,e.clone().add(V(-.7,.03,1)),V(1,0,0),V(0,-1,0));orient('Hand','L',V(-.7,-.02,1),V(0,-1,0));curl('L',.9);fst.L=1;sh=wp(B.UpperArm_R);limb('R',sh,sh.clone().add(V(0,1,0)),sh.clone().add(V(0,2,0)),V(1,0,0),V(1,0,0))}
 const fst={R:0,L:0},LOG={};let hold_=null;
 const HV=[];B.Head.updateWorldMatrix(true,true);B.Head.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position,M=B.Head.matrixWorld.clone().invert().multiply(o.matrixWorld);for(let i=0;i<a.count;i+=5)HV.push(V().fromBufferAttribute(a,i).applyMatrix4(M))});
 const LIE=['Dumbbell bench press','Dumbbell pullover','Floor press','Dead bug','Kettlebell dead bug','Glute bridge','Hip thrust'],lowH=()=>{B.Neck.updateWorldMatrix(true,true);let y=9;const q=V();for(const v of HV)y=Math.min(y,q.copy(v).applyMatrix4(B.Head.matrixWorld).y);return y};
 function restHead(tt){if(!LIE.includes(name)||name==='Hip thrust')return;const want=(m.b?(182-m.b[1])*K:0)-.004,n0=wq(B.Neck).clone(),h0=wq(B.Head).clone(),ax=V(1,0,0),go=w=>{setW(B.Neck,new T.Quaternion().setFromAxisAngle(ax,w).multiply(n0));setW(B.Head,new T.Quaternion().setFromAxisAngle(ax,w*.45).multiply(h0))};let a=-75*D,b=40*D;for(let i=0;i<11;i++){const w=(a+b)/2;go(w);lowH()>want?b=w:a=w}let k=name==='Hip thrust'?Math.max(0,Math.min(1,(tt-.2)/.8)):1;k=k*k*(3-2*k);if(k<1)go((a+b)/2*k);RH=(a+b)/2/D}
 let RH=0;
 function pose(tt){fst.R=fst.L=0;pose_(tt);restHead(tt);hand('R',fst.R);hand('L',fst.L);wrap_();ground()}
 function pose_(tt){bikeG.visible=!!ex.bike;if(ex.bike)return rider(tt);if(ex.body)return standing();if(name==='Side plank')return sideplank(tt);
  const P=m.P,N=P.length-1,s=N<1?0:Math.min(N-1,Math.floor(tt*N)),t=N<1?0:tt*N-s,A=P[s],Z=P[s+1]??A,fr=!!m.front,st=fr?{x:100,y:m.sy??100,a:0,f:[101,176],ff:[94,176],tn:[13,3],tf:[13,3]}:0,o={};
  for(const k of['x','y','a','f','ff','tn','tf'])o[k]=fr?st[k]:N>1&&P.every(p=>p[k]!=null)?run(i=>P[i][k],N,s,t):mix(A[k],Z[k],t);
  for(const k in B){B[k].position.copy(rest[k].l);B[k].quaternion.copy(rest[k].lq)}
  const cor=fr||(Math.abs(o.a)<1&&o.f[1]>175.5&&o.f[1]<176.5)?0:0;
  const lean=new T.Quaternion().setFromAxisAngle(V(1,0,0),o.a*D),roll=ex.roll?new T.Quaternion().setFromAxisAngle(V(0,0,1),0):null;
  B.Pelvis.position.set(0,(182-o.y)*K+cor,(o.x-100)*K);B.Pelvis.quaternion.copy(lean).multiply(rest.Pelvis.q);root.updateMatrixWorld(true);
  if(ex.hp){const h=wq(B.Neck);h.premultiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),ex.hp*D));setW(B.Neck,h)}
  if(ex.head){const w=kf(ex.head,s,t);const h=wq(B.Neck);h.premultiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),w*D));setW(B.Neck,h)}
  const up=V(0,1,0).applyQuaternion(lean),grip={};hold_=null;const w1=m.w==='db1'&&!m.both;
  const HS={};for(const S of['R','L']){const sg=S==='R'?-1:1,near=S==='R';
   let h0,h1;const rel=(Q,i)=>{if(fr){const v=(S==='L'&&ex.LP||ex.P)[i];return V(sg*v[0],v[1],v[2])}if(!near&&ex.LP){const v=ex.LP[i];return V(sg*v[0],v[1],v[2])}const h=ex.h?.[i]?ex.h[i]:near?Q.h:Q.hf,x=kf(ex.hx??SX,i,0);return V(sg*(x-SX),-h[1]*HK,h[0]*HK)};
   h0=rel(A,s);h1=rel(Z,Math.min(s+1,N));const h=N>1?V(...run(i=>rel(P[i],i).toArray(),N,s,t)).setLength(run(i=>rel(P[i],i).length(),N,s,t)):sl(h0,h1,t);if(ex.two)h.x=h0.x+(h1.x-h0.x)*t;const e=Math.max(0,h.clone().normalize().dot(up));
   if(e>.2){const c=wq(B['Clavicle_'+S]);c.premultiply(new T.Quaternion().setFromAxisAngle(V(0,0,1).applyQuaternion(lean),sg*(e-.2)*28*D));setW(B['Clavicle_'+S],c)}HS[S]=h}
  for(const S of['R','L']){const sg=S==='R'?-1:1,near=S==='R',side=Math.max(0,1-Math.hypot(o.ff[0]-o.f[0]+7,o.ff[1]-o.f[1])/26),f=near?o.f:[o.ff[0]+7*side*side*(3-2*side),o.ff[1]],tv=near?o.tn:o.tf,sx=ex.sx??.115,hip=wp(B['Thigh_'+S]);
   const ank=V(sg*sx,(182-f[1])*K+ANK-.0685,(f[0]-100)*K),toe=(ex.toe??6)*D*sg,pit0=Math.atan2(tv[1],tv[0])-Math.atan2(3,13),pc=Math.min(1.2,Math.max(0,pit0)),need=ex.toes?.072*Math.cos(pit0)+.121*Math.sin(Math.max(0,pit0)):-Math.min(...[[-.072,-.085],[-.072,.10],[-.070,.16],[-.048,.215]].map(([y,z])=>y*Math.cos(pit0)-z*Math.sin(pit0)));bend(S,ex.toes?pc:0);if(ex.toes)ank.y=need+(ex.lift&&!near?kf(ex.lift,s,t):0);else if(!m.b||f[1]>150)ank.y=Math.max(ank.y,need);const dz=(ank.z-hip.z),dy=(hip.y-ank.y),L=ik(hip,ank,LT,LS,V(Math.sin(toe)*1.1*Math.hypot(dz,dy),dz,dy).normalize());
   const pol=V(Math.sin(toe)*1.1*Math.hypot(dz,dy),dz,dy);orient('Thigh',S,L.j.clone().sub(hip),pol);orient('Shin',S,L.e.clone().sub(L.j),pol);
   const pit=Math.atan2(tv[1],tv[0])-Math.atan2(3,13);setW(B['Foot_'+S],new T.Quaternion().setFromAxisAngle(V(0,1,0),toe).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),pit)).multiply(rest['Foot_'+S].q));
   /* arm */
   const h=HS[S];
   const sh=wp(B['UpperArm_'+S]),tg=ex.hold?wp(B.Pelvis).add(V(sg*.17,.13,.13).applyQuaternion(lean)):sh.clone().add(h),tq=kv(ex.th??[.1,0,1],s,t),thv=V(-sg*tq[0],tq[1],tq[2]).normalize(),n=h.clone().normalize(),ep=kf(ex.ep??.25,s,t),pole=ex.pole?V(...kf(ex.pole[S],s,t)):V(sg*ep,n.z*1,n.y*1);
   if(!ex.pole){pole.set(sg*ep,-n.z,n.y)}
   /* hands: where they really touch. c = middle of the grip, thumb = thumb side, palm = way the palm faces */
   const holds=m.w&&m.w!=='hip'&&!(m.one&&!near)&&!(w1&&!near)&&ex.G!=='cradle',smid=wp(B.UpperArm_R).add(wp(B.UpperArm_L)).multiplyScalar(.5),pel=wp(B.Pelvis);let F=null;const fr3=(c,thumb,palm)=>{palm=palm.clone().normalize();thumb=thumb.clone().addScaledVector(palm,-thumb.dot(palm)).normalize();const d=V().crossVectors(palm,thumb).multiplyScalar(near?1:-1);return{c,thumb,palm,d}},med=V(-sg,0,0);
   if(ex.G==='horns'){let q;if(ex.ring){const g=kf(ex.ring,s,t);q=[-Math.sin(g[0]*D)*g[2],g[1],Math.cos(g[0]*D)*g[2]]}else q=kf(ex.C,s,t);const a=kf(ex.tilt,s,t)*D,bell=V(0,Math.cos(a),-Math.sin(a)),up_=/^Goblet/.test(name)?-1:1,K0=smid.clone().add(V(q[0],q[1],q[2]).applyQuaternion(fr?new T.Quaternion():new T.Quaternion().slerp(lean,.35)));hold_={p:K0,dn:bell.clone().multiplyScalar(up_)};F=fr3(K0.clone().add(V(sg*.081,0,0)).addScaledVector(hold_.dn,.038),bell,med)}
   if(ex.G==='cradle'){const a=h.clone().normalize(),d=a.clone().multiplyScalar(.62).addScaledVector(med,.62),pw=V(0,1,0);d.normalize();pw.addScaledVector(d,-pw.dot(d)).normalize();const th=V().crossVectors(d,pw).multiplyScalar(near?1:-1);F={c:smid.clone().add(V(0,h.y,h.z)).addScaledVector(a,ex.rch??.09).add(V(sg*.034,near?0:.003,0)),thumb:th,palm:pw,d};hold_={p:smid.clone().add(V(0,h.y,h.z)).addScaledVector(a,ex.rch??.09).add(V(0,-.0905,0)),dn:V(0,1,0)}}
   if(ex.G==='ends'){const c=pel.clone().add(V(0,...kf(ex.off,s,t)).applyQuaternion(lean));hold_={p:c,dn:V(1,0,0)};const up2=V(0,.25,1).normalize().applyQuaternion(lean);F=fr3(c.clone().add(V(sg*.178,0,0)).addScaledVector(up2,.012),up2,med)}
   if(ex.G==='hips')F=fr3(pel.clone().add(V(sg*.168,.075,.055).applyQuaternion(lean)),V(0,1,.25),V(-sg,0,-.25));
   const fl=ex.flat||(ex.flatL&&!near);if(fl){if(ex.flatL&&!near)tg.x=sg*.07;if(name==='Push-up'){tg.x=sg*.29;tg.z=.35}const y0=ex.flatL?(182-m.b[1])*K:0;F=fr3(V(tg.x,y0+.004,tg.z+.088),med,V(0,-1,0));if(name==='Push-up'||name==='Plank')F=fr3(V(tg.x,.004,tg.z+.088),V(-sg,0,-.12),V(0,-1,0));if(name==='Glute bridge')F=fr3(V(tg.x,.004,tg.z+.088),med,V(0,-1,0));F.c.y=y0+.0125}
   if(F)tg.copy(F.c).addScaledVector(F.d,-.088).addScaledVector(F.palm,-.03);if(fl)tg.y=(ex.flatL?(182-m.b[1])*K:0)+.0255;
   /* turn the hand in its own palm plane until the wrist is no more than 18 degrees sideways */
   if(F&&!fl){const pl=ex.pole?V(...kf(ex.pole[S],s,t)):V(sg*kf(ex.ep??.25,s,t),-h.clone().normalize().z,h.clone().normalize().y),lim=18*D,max=ex.G==='horns'?32*D:9;let done=0;const d0=F.d.clone();for(let z=0;z<7;z++){const q=ik(sh,tg,LU,LF,pl),fd=q.e.clone().sub(q.j).normalize();
     if(ex.G==='cradle'){const d=fd.clone().multiplyScalar(.72).addScaledVector(med,.5).normalize(),k=Math.max(0,Math.min(1,(Math.abs(d.y)-.80)/.18)),pw=V(0,1-k,k);pw.addScaledVector(d,-pw.dot(d)).normalize();F.d=d;F.palm=pw;F.thumb=V().crossVectors(d,pw).multiplyScalar(near?1:-1)}
     const fp=fd.clone().addScaledVector(F.palm,-fd.dot(F.palm));if(fp.length()>.3){fp.normalize();const an=Math.atan2(V().crossVectors(F.d,fp).dot(F.palm),F.d.dot(fp));let tr=Math.abs(an)>lim?an-Math.sign(an)*lim:0;tr=Math.max(-max-done,Math.min(max-done,tr));done+=tr;const Q=new T.Quaternion().setFromAxisAngle(F.palm,tr);F.d.applyQuaternion(Q);F.thumb.applyQuaternion(Q)}
     tg.copy(F.c).addScaledVector(F.d,-.088).addScaledVector(F.palm,-.03)}}
   if(!holds&&!F)thv.set(-sg*.25,ex.P?0:.9,1).normalize();
const a=ik(sh,tg,LU,LF,pole,!F),fd=a.e.clone().sub(a.j).normalize();orient('UpperArm',S,a.j.clone().sub(sh),pole);const hd=F?F.d.clone():ex.two?V(0,h.y,h.z).normalize().multiplyScalar(.45).addScaledVector(fd,.55).normalize():fd;if(ex.two)thv.set(-sg,0,0);if(F)thv.copy(F.thumb);const tp=thv.clone().addScaledVector(hd,-thv.dot(hd)),ep2=pole.clone().addScaledVector(fd,-pole.dot(fd)).normalize();if(tp.length()<.15)tp.copy(ep2).negate();tp.normalize();const half=ep2.clone().addScaledVector(tp,-1);if(half.length()<.2)half.copy(tp).negate();LOG[S]={fd:fd.clone(),hd:hd.clone(),tp:tp.clone(),ua:a.j.clone().sub(sh).normalize(),reach:sh.distanceTo(tg)/(LU+LF),want:tg.clone(),got:a.e.clone()};orient('ForeArm',S,fd,half);orient('Hand',S,hd,tp.clone().negate());
   const Rh=wq(B['Hand_'+S]).multiply(rest['Hand_'+S].q.clone().invert()),r0=rest['Fingers_Proximal_'+S].p.clone().sub(rest['Hand_'+S].p).normalize(),th=V(0,0,1).addScaledVector(r0,-r0.z).normalize(),pn=V().crossVectors(th,r0).multiplyScalar(-sg).normalize();if(pn.x*sg>0)pn.negate();
   const ax=th.clone().applyQuaternion(Rh),pw=pn.clone().applyQuaternion(Rh);
   if(holds||ex.fist===1||ex.fist===S){fst[S]=1;const cu=(b,deg)=>{const q=wq(B[b+'_'+S]);q.premultiply(new T.Quaternion().setFromAxisAngle(V().crossVectors(hd,pw).normalize(),deg*D));setW(B[b+'_'+S],q)};cu('Fingers_Proximal',75);cu('Fingers_Distal',85);cu('Thumb',35)}
   grip[S]={p:wp(B['Hand_'+S]).addScaledVector(hd,.088).addScaledVector(pw,.03),ax,d:hd.clone(),pw}}
  /* weights */
  const w=m.w,G=props,qd=(o,z)=>o.quaternion.setFromUnitVectors(V(0,0,1),z.clone().normalize());G.R.visible=['db','db1','dbv','hip'].includes(w);G.L.visible=w==='db';G.kb.visible=w==='kb';
  const mid=grip.R.p.clone().add(grip.L.p).multiplyScalar(.5);
  if(w==='db')for(const S of['R','L']){G[S].position.copy(grip[S].p);qd(G[S],grip[S].ax)}
  if(w==='db1'&&!m.both){G.R.position.copy(grip.R.p);qd(G.R,grip.R.ax)}
  G.R.scale.setScalar(w==='hip'?1.25:1);if(hold_&&w!=='kb'){G.R.position.copy(hold_.p);qd(G.R,hold_.dn)}
  if(w==='kb'){let at=m.one?grip.R.p:mid,dn,xx;if(hold_){at=hold_.p;dn=hold_.dn.clone();xx=V(1,0,0)}else{dn=ex.kd?V(...kv(ex.kd,s,t)):V(0,-1,0);dn.normalize();if(ex.rack){const k=ex.rack===2?1:(q=>q*q*(3-2*q))(Math.min(1,Math.max(0,((s+t)/N-.62)/.35))),rk=grip.R.d.clone().multiplyScalar(-.32).addScaledVector(grip.R.pw,-.95);dn.lerp(rk,k).normalize();at=at.clone().addScaledVector(grip.R.pw,-.012*k)}xx=m.one?grip.R.ax.clone():V(1,0,0);if(ex.level)xx.lerp(V(Math.sign(xx.x)||1,0,0),kf(ex.level,s,t)).normalize()}
   dn.addScaledVector(xx,-dn.dot(xx)).normalize();const yy=dn.clone().negate(),z=V().crossVectors(xx,yy);G.kb.position.copy(at);G.kb.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(xx,yy,z))}
 }
 let cap=3,az=0,el=8,zoom=1,cen=V(0,.8,0),pts=[],dist=4,pad_=.06;
 function fit(){pts=[];gather=new T.Box3();for(const t of ex.bike?[0,.5]:[0,.25,.5,.75,1]){pose(t);for(const k in B)if(!/Clav|Spine|Pelvis/.test(k)){const p=wp(B[k]);pts.push([p,.07])}for(const S of['R','L'])pts.push([wp(B['Foot_'+S]).add(V(0,-.05,.17).applyQuaternion(wq(B['Foot_'+S]).multiply(rest['Foot_'+S].q.clone().invert()))),.05]);const h=wp(B.Head).add(V(0,.1,0).applyQuaternion(wq(B.Head).multiply(rest.Head.q.clone().invert())));pts.push([h,.13]);for(const k of['R','L','kb'])if(props[k].visible)pts.push([props[k].position.clone(),k==='kb'?.2:m.w==='dbv'?.21:.13])}
  if(ex.bike)for(const p of[[0,0,.9],[0,.67,.9],[.36,0,-.55],[-.36,0,-.55]])pts.push([V(...p),.02]);bench.updateMatrixWorld(true);if(bench.children.length){const b=new T.Box3().setFromObject(bench);for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z])pts.push([V(x,y,z),.02])}
  const b=new T.Box3();for(const[p]of pts)b.expandByPoint(p);b.getCenter(cen)}
 function view(){const a=az*D,e=el*D,f=V(-Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)),rt=V().crossVectors(V(0,1,0),f).normalize(),up=V().crossVectors(f,rt);let L=1e9,H=-1e9,Bt=1e9,U=-1e9;for(const[p,r]of pts){const x=p.dot(rt),y=p.dot(up);L=Math.min(L,x-r);H=Math.max(H,x+r);Bt=Math.min(Bt,y-r);U=Math.max(U,y+r)}
  /* everyone is drawn at the same size: a 2.1 m tall frame, larger only when a lift needs it */
  const as=cam.right_,w=H-L,h=U-Bt,fr=Math.max(2.28,h*1.14,w*1.08/as),cx=(L+H)/2,cy=h<1.35?(Bt+U)/2:Bt-.07*fr+fr/2;cam.top=fr/2;cam.bottom=-fr/2;cam.left=-fr*as/2;cam.right=fr*as/2;cam.updateProjectionMatrix();cam.position.set(0,0,0).addScaledVector(rt,cx).addScaledVector(up,cy).addScaledVector(f,12);cam.up.set(0,1,0);cam.lookAt(cam.position.clone().sub(f))}
 function resize(){const w=size?.[0]||size||canvas.clientWidth,h=size?.[1]||size||canvas.clientHeight;if(!w||!h)return;R.setPixelRatio(size?1:Math.min(cap,devicePixelRatio*2));R.setSize(w,h,false);cam.right_=w/h;view()}
 const api={set(n,main,also){name=n;m={...(FIG.M[n]??{P:[{}]})};ex=E[n]??{};if(ex.props)Object.assign(m,ex.props);az=ex.az??35;el=ex.el??9;zoom=1;setBench(m);if(!ex.bike&&!ex.body&&!m.front&&m.P[0].f&&name!=='Side plank'){m.P=m.P.map(p=>({...p}));const N=m.P.length;m.P.forEach((p,k)=>{if(Math.abs(p.a)>14)return;for(let z=0,up=0;z<60;z++){pose(N<2?0:k/(N-1));let lo=9,hi=0;for(const S of['R','L']){const f=wp(B['Thigh_'+S]).distanceTo(wp(B['Foot_'+S]))/(LT+LS);lo=Math.min(lo,f);hi=Math.max(hi,f)}if(hi>(ex.soft??.9965)){p.y+=.25;up=1;continue}if(up||lo<.90||hi>(ex.soft??.9965)-.0035)break;p.y-=.25}})}if(m.front)for(let z=0;z<60;z++){pose(0);const f=wp(B.Thigh_R).distanceTo(wp(B.Foot_R))/(LT+LS);if(f>=.9955)break;m.sy=(m.sy??100)-.25}fit();gb=ROAM.includes(name)?null:gather;gather=null;resize()},draw(t){pose(t);R.render(sc,cam)},shadow(v){sh.visible=v},get spins(){return ex.bike?.0014:m.cyc?.0009:0},slower(){if(cap<=1)return;cap-=.5;resize()},
turn(dx,dy){az-=dx*.5;el=Math.max(-4,Math.min(60,el+dy*.35));view()},resize,dispose(){R.dispose()},get angle(){return[az,el]},dbg:{bikeG,SH,B,wp,LOG,props,HD,bench}};
 return api}
export{E};
