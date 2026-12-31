# Fits the Vampire Lord to a skeleton: joints by hand, weights by letting heat flow over the skin from the nearest bone.
import sys, json;
import numpy as np
D=np.load('out/weld.npz'); W,T,inv,E,lab=(D[k] for k in ('W','T','inv','E','lab'))
# name, parent, joint, end of the bone (None: it only turns its children)
J=[('hips',None,(.01,-.13,.045),(.015,-.02,.05)),('spine','hips',(.015,0,.05),(.015,.13,.055)),('chest','spine',(.015,.15,.06),(.01,.36,.08)),('neck','chest',(0,.38,.10),(0,.43,.13)),('head','neck',(0,.44,.14),(0,.56,.165)),('jaw','head',(0,.395,.14),(-.003,.335,.235)),
 ('cloth0','hips',(.02,-.09,.13),(.04,-.25,.153)),('cloth1','cloth0',(.04,-.26,.155),(.05,-.37,.147)),('cloth2','cloth1',(.05,-.38,.143),(.05,-.47,.135)),
 ('thighA','hips',(.01,-.18,.04),(.0,-.46,.035)),('shinA','thighA',(0,-.47,.035),(.02,-.77,.045)),('footA','shinA',(.02,-.78,.045),(.02,-.91,.14)),('toeA','footA',(.02,-.92,.15),(.02,-.96,.2)),
 ('thighB','hips',(.02,-.33,-.10),(.03,-.54,-.152)),('shinB','thighB',(.03,-.55,-.155),(.03,-.78,-.155)),('footB','shinB',(.03,-.79,-.155),(.03,-.92,-.105)),('toeB','footB',(.03,-.93,-.1),(.03,-.96,-.05))]
for s,P in (('L',dict(arm=(.13,.40,.035),fore=(.355,.355,-.11),hand=(.455,.79,-.135),claw=(.56,.84,-.13),tip=(.69,.94,-.12),low=(.12,.28,.01),elb=(.26,.095,-.02),side0=(.30,.09,-.06),side1=(.55,.25,-.173),stip=(.86,.425,-.235),und=(.30,.07,-.055),utip=(.58,0,-.197),tail=(.09,-.165,-.05),ttip=(.405,-.40,-.111),chain=(.215,.115,.035),cend=(.215,-.03,.035))),
           ('R',dict(arm=(-.13,.39,.035),fore=(-.335,.33,-.105),hand=(-.46,.77,-.112),claw=(-.57,.84,-.07),tip=(-.69,.97,-.065),low=(-.12,.28,0),elb=(-.27,.085,-.03),side0=(-.31,.085,-.07),side1=(-.55,.235,-.19),stip=(-.87,.40,-.24),und=(-.31,.06,-.07),utip=(-.55,-.045,-.245),tail=(-.08,-.165,-.08),ttip=(-.44,-.38,-.205),chain=(-.195,.115,.035),cend=(-.195,-.02,.035)))):
  for n,p,e in (('arm','chest','fore'),('fore','arm','hand'),('hand','fore','claw'),('claw','hand','tip'),('low','chest','elb'),('elb','low','side0'),('side0','elb','side1'),('side1','side0','stip'),('und','elb','utip'),('tail','hips','ttip'),('chain','elb','cend')):
    J.append((n+s,p+s if p in P else p,P[n],P[e]))
names=[j[0] for j in J]; A=np.array([j[2] for j in J],float); B=np.array([j[3] for j in J],float); n=len(W); m=len(J)
d=np.empty((n,m))
for j in range(m):
  u=B[j]-A[j]; t=np.clip(((W-A[j])@u)/(u@u),0,1); d[:,j]=np.linalg.norm(W-A[j]-t[:,None]*u,axis=1)
ix=names.index
# what a bone may move: the links of a chain only their own, the red cloth only what hangs in front
def bar(name,ok): d[~ok,ix(name)]=9
for s,x in (('L',.215),('R',-.195)): bar('chain'+s,(abs(W[:,0]-x)<.022)&(W[:,1]<.125)&(W[:,1]>-.06)&(abs(W[:,2]-.035)<.03))
for k in range(3): bar('cloth%d'%k,(W[:,2]>.098)&(W[:,1]<-.1)&(abs(W[:,0]-.035)<.075))
bar('jaw',(W[:,1]<.40)&(W[:,2]>.15)&(W[:,1]>.2)&(abs(W[:,0])<.075))
near=d.min(1); own=d.argmin(1)
# cotangent Laplacian
rows=[];cols=[];val=[]; area=np.zeros(n)
for a,b,c in ((0,1,2),(1,2,0),(2,0,1)):
  i,j,k=T[:,a],T[:,b],T[:,c]; u,v=W[i]-W[k],W[j]-W[k]; cr=np.linalg.norm(np.cross(u,v),axis=1); w=np.clip((u*v).sum(1)/np.maximum(cr,1e-12)/2,.02,20); rows+= [i,j]; cols+=[j,i]; val+=[w,w]; np.add.at(area,i,cr/6)
# the wing is two skins a finger apart: heat also crosses from one to the other, so they move as one
N=np.zeros((n,3)); f=np.cross(W[T[:,1]]-W[T[:,0]],W[T[:,2]]-W[T[:,0]])
for a in range(3): np.add.at(N,T[:,a],f)
N/=np.linalg.norm(N,axis=1,keepdims=True); W4,N4=W.astype('f4'),N.astype('f4'); sq=(W4*W4).sum(1); far=np.zeros(n,int); gap=np.full(n,9.,'f4')
for a in range(0,n,1500):
  g=sq[a:a+1500,None]+sq-2*W4[a:a+1500]@W4.T; g+=4*(N4[a:a+1500]@N4.T>-.55); far[a:a+1500]=g.argmin(1); gap[a:a+1500]=g.min(1)
i=np.nonzero(gap<.034**2)[0]; k=far[i]; print('two-sided skin',len(i)); w=np.full(len(i),float(sys.argv[2]) if len(sys.argv)>2 else 6.); rows+=[i,k]; cols+=[k,i]; val+=[w,w]
r=np.concatenate(rows); c=np.concatenate(cols); v=np.concatenate(val); o=np.argsort(r,kind='stable'); r,c,v=r[o],c[o],v[o]; start=np.searchsorted(r,np.arange(n)); diag=np.add.reduceat(v,start)
H=area*float(sys.argv[1] if len(sys.argv)>1 else .6)/np.maximum(near,.008)**2; M=diag+H
def mul(X): return M[:,None]*X-np.add.reduceat(v[:,None]*X[c],start,axis=0)
M=M.astype('f4'); v=v.astype('f4'); H=H.astype('f4'); R=np.zeros((n,m),'f4'); R[np.arange(n),own]=H; X=np.zeros_like(R); Z=R/M[:,None]; Q=Z.copy(); rz=(R*Z).sum(0); r0=rz.max()
for it in range(400):
  Y=mul(Q); al=rz/np.maximum((Q*Y).sum(0),1e-30); X+=al*Q; R-=al*Y; Z=R/M[:,None]; rn=(R*Z).sum(0); Q=Z+rn/np.maximum(rz,1e-30)*Q; rz=rn
  if rn.max()<3e-7*r0: break
X=np.clip(X,0,None)
for q in np.unique(lab):   # the two strings of blood hang from the jaw
  if (lab==q).sum()<100: X[lab==q]=0; X[lab==q,ix('jaw')]=1
top=np.argsort(-X,1)[:,:4]; w=np.take_along_axis(X,top,1); w[w<.02]=0; w/=w.sum(1,keepdims=True); b=np.floor(w*255+.5).astype(int); b[:,0]+=255-b.sum(1)
print('steps',it+1,'bones',m,'per bone',{names[j]:int((own==j).sum()) for j in range(m)})
# the actor file: same layout as every other character, plus the names and parents of his own bones
import base64
P=np.fromfile('out/pos.bin','<f4').reshape(-1,3).astype(float); Nr=np.fromfile('out/nor.bin','<f4').reshape(-1,3); U=np.fromfile('out/uv.bin','<f4').reshape(-1,2); I=np.fromfile('out/idx.bin','<u4').astype(np.uint16)
K=1.9; lift=np.array([0,.99,0]); P=(P+lift)*K; A2=(A+lift)*K; N=len(P)
thin=np.zeros(n); thin[gap<.024**2]=1; thin[np.isin(own,[ix(q) for q in names if q[:4] in('claw','chai','clot','foot','toeA','toeB','head','jaw','neck')])]=0   # 1 where light shines through the wing
for _ in range(6): thin=np.add.reduceat((thin[c])*1.,start)/np.diff(np.append(start,len(c)))*.5+thin*.5
lo=P.min(0); sc=(P.max(0)-lo).max()/65535; u4=lambda a,t:np.concatenate([a,np.zeros((N,1))],1).astype(t)
dirs=(B-A)/np.linalg.norm(B-A,axis=1,keepdims=True); up=[names.index(j[1]) if j[1] else -1 for j in J]
col=np.full((N,4),255,np.uint8); col[:,3]=0; mat=np.tile(np.array([24,200,0,255],np.uint8),(N,1)); mat[:,2]=np.round(np.clip(thin,0,1)*255)[inv]
bufs=[u4(np.round((P-lo)/sc),'<u2'),u4(np.round(Nr*127),'i1'),np.round(np.dstack([U[:,0],1-U[:,1]])[0].clip(0,1)*65535).astype('<u2'),top.astype(np.uint8)[inv],b.astype(np.uint8)[inv],col,mat,I]
r5=lambda x:[round(float(q),5) for q in x]
head=dict(n=N,lo=r5(lo),sc=float(sc),idx=[len(I)],off=[r5(A2[i]-(A2[up[i]] if up[i]>=0 else 0)) for i in range(m)],bind=[[1,0,0,0,1,0,0,0,1,*r5(A2[i])] for i in range(m)],h=round(float((.58+.99)*K),3),skin='lord',names=names,up=up,dir=[r5(q) for q in dirs])
raw=b''.join(q.tobytes()+b'\0'*(-len(q.tobytes())%4) for q in bufs); f='repo/game/assets/actors/lord.js'; open(f,'w',newline='\n').write('ACTOR("lord",%s,"%s")\n'%(json.dumps(head,separators=(',',':')),base64.b64encode(raw).decode())); print('file',len(raw)*4//3//1024,'KB, see-through',round(float(thin.mean()),2),'height',head['h'])
