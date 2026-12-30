import numpy as np,sys,json,maxflow,subprocess
from scipy.sparse import coo_matrix,diags
k=sys.argv[1];L=np.load(f'g/{k}_low.npz');P=L['Pw'];T=L['Tw'].astype(int);H=P[:,1].max()
V=lambda *a:np.array(a,float)
J=dict(
hero=dict(hips=V(-.01,1.02,.05),spine=V(-.01,1.12,.04),chest=V(-.01,1.27,.03),neck=V(-.015,1.57,.03),head=V(-.015,1.66,.05),arm=[V(.215,1.48,.03),V(-.235,1.48,.03)],fore=[V(.31,1.2,.04),V(-.33,1.2,.05)],hand=[V(.335,.985,.13),V(-.355,.985,.15)],fist=[V(.342,.89,.165),V(-.352,.89,.18)],thigh=[V(.10,.98,.05),V(-.12,.98,.05)],shin=[V(.155,.53,.075),V(-.16,.53,.065)],foot=[V(.17,.1,-.03),V(-.185,.1,-.02)],toe=[V(.18,.035,.09),V(-.2,.035,.1)]),
mara=dict(hips=V(0,.95,0),spine=V(0,1.04,-.01),chest=V(0,1.18,-.01),neck=V(.01,1.47,-.03),head=V(.01,1.555,-.01),arm=[V(.165,1.4,-.035),V(-.155,1.4,-.03)],fore=[V(.215,1.16,-.035),V(-.2,1.16,-.03)],hand=[V(.23,.91,.03),V(-.22,.91,.04)],fist=[V(.234,.83,.035),V(-.222,.83,.045)],thigh=[V(.09,.92,0),V(-.09,.92,0)],shin=[V(.1,.5,-.07),V(-.1,.5,-.04)],foot=[V(.11,.085,-.12),V(-.115,.085,-.09)],toe=[V(.115,.03,-.01),V(-.125,.03,.02)]),
cole=dict(hips=V(0,1.05,.02),spine=V(0,1.14,.01),chest=V(0,1.29,0),neck=V(0,1.61,.0),head=V(0,1.7,.02),arm=[V(.205,1.54,-.045),V(-.205,1.54,-.05)],fore=[V(.3,1.26,-.045),V(-.3,1.26,-.095)],hand=[V(.322,1.0,.09),V(-.335,1.0,0)],fist=[V(.316,.915,.13),V(-.335,.915,.045)],thigh=[V(.11,1.01,.02),V(-.11,1.01,.02)],shin=[V(.14,.55,.0),V(-.14,.55,.0)],foot=[V(.155,.09,-.09),V(-.155,.09,-.08)],toe=[V(.165,.035,.04),V(-.165,.035,.04)]),
stalker=dict(hips=V(0,.88,-.13),spine=V(0,1.0,-.05),chest=V(0,1.13,.03),neck=V(0,1.32,.15),head=V(0,1.38,.24),arm=[V(.235,1.24,.1),V(-.235,1.24,.1)],fore=[V(.38,.99,.135),V(-.38,.99,.135)],hand=[V(.495,.7,.295),V(-.495,.7,.295)],fist=[V(.525,.58,.32),V(-.525,.58,.32)],thigh=[V(.13,.82,-.1),V(-.13,.82,-.1)],shin=[V(.265,.62,.19),V(-.265,.62,.19)],foot=[V(.33,.19,.05),V(-.33,.19,.05)],toe=[V(.39,.05,.2),V(-.39,.05,.2)]),
ripper=dict(hips=V(0,1.1,-.14),spine=V(0,1.24,-.11),chest=V(0,1.4,-.03),neck=V(0,1.68,.14),head=V(0,1.74,.2),arm=[V(.28,1.65,.01),V(-.27,1.65,.03)],fore=[V(.41,1.36,-.15),V(-.41,1.36,-.05)],hand=[V(.49,1.05,-.11),V(-.48,1.05,.04)],fist=[V(.485,.92,-.1),V(-.48,.92,.06)],thigh=[V(.14,1.02,-.12),V(-.14,1.02,-.05)],shin=[V(.26,.67,-.08),V(-.26,.67,.12)],foot=[V(.34,.15,-.33),V(-.345,.15,-.01)],toe=[V(.42,.04,-.18),V(-.38,.04,.14)]),
brute=dict(hips=V(0,1.25,.1),spine=V(0,1.42,.09),chest=V(0,1.58,.07),neck=V(0,1.92,.2),head=V(0,1.96,.28),arm=[V(.335,1.81,.03),V(-.325,1.81,.03)],fore=[V(.42,1.52,.015),V(-.42,1.52,.015)],hand=[V(.54,1.24,.045),V(-.53,1.24,.045)],fist=[V(.545,1.12,.07),V(-.54,1.12,.07)],thigh=[V(.16,1.17,.12),V(-.16,1.17,.12)],shin=[V(.24,.77,.13),V(-.24,.77,.13)],foot=[V(.34,.25,-.055),V(-.335,.25,-.055)],toe=[V(.4,.06,.13),V(-.385,.06,.13)]),
thrall=dict(hips=V(.0,.98,-.06),spine=V(.0,1.08,-.05),chest=V(.0,1.2,-.05),neck=V(.02,1.5,.02),head=V(.02,1.58,.06),arm=[V(.19,1.41,-.06),V(-.18,1.41,-.04)],fore=[V(.23,1.15,-.13),V(-.24,1.15,-.05)],hand=[V(.29,.95,-.085),V(-.29,.95,0.)],fist=[V(.295,.85,-.07),V(-.29,.85,.02)],thigh=[V(.09,.9,-.05),V(-.09,.9,-.05)],shin=[V(.17,.54,-.02),V(-.15,.54,-.04)],foot=[V(.21,.1,-.09),V(-.19,.1,-.13)],toe=[V(.27,.02,.02),V(-.22,.02,-.02)]))[k]
MON=k in('stalker','ripper','brute','thrall')
R_=dict(hero=dict(arm=[.105,.1,.085],leg=[.115,.115,.1],hem=.16),mara=dict(arm=[.092,.092,.06],leg=[.085,.085,.085],hem=.58),cole=dict(arm=[.112,.1,.065],leg=[.095,.1,.095],hem=.34),stalker=dict(arm=[.075,.08,.1],leg=[.12,.09,.12],hem=.35),ripper=dict(arm=[.1,.09,.12],leg=[.12,.11,.14],hem=.45),brute=dict(arm=[.15,.17,.14],leg=[.3,.3,.3],hem=.75),thrall=dict(arm=[.065,.06,.09],leg=[.085,.09,.1],hem=.45))[k]
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def seg(p,a,b):
  d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1);return np.linalg.norm(p-a-t[:,None]*d,axis=1)
E=np.unique(np.sort(np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]],1),axis=0);n=len(P)
fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);N=np.zeros_like(P)
for i in range(3): np.add.at(N,T[:,i],fn)
N/=np.maximum(np.linalg.norm(N,axis=1),1e-12)[:,None]
d=P[E[:,1]]-P[E[:,0]];el=np.linalg.norm(d,axis=1);cv=((N[E[:,1]]-N[E[:,0]])*d).sum(1)/np.maximum(el,1e-9) # <0 concave
ew=np.where(cv<-.12,.06,np.where(cv<0,.35,1.))
def cut(score,lam=.35,hard=.05):
  g=maxflow.Graph[float](n,len(E));g.add_nodes(n)
  a=np.clip(score,0,.2);b=np.clip(-score,0,.2);a=a+(score>hard)*5;b=b+(score<-hard)*5
  for i in range(n): g.add_tedge(i,a[i],b[i]) if False else g.add_tedge(i,b[i],a[i])
  c=lam*.03*ew
  for (i,j),w in zip(E.tolist(),c.tolist()): g.add_edge(i,j,w,w)
  g.maxflow();return np.array([g.get_segment(i)==0 for i in range(n)])
arm=[];leg=[]
for s in (0,1):
  a,f,h,q=J['arm'][s],J['fore'][s],J['hand'][s],J['fist'][s]
  sc=np.minimum.reduce([seg(P,a+V(0,-.07,0),f)-R_['arm'][0],seg(P,f,h)-R_['arm'][1],seg(P,h,q)-R_['arm'][2]-.005])
  sg=1 if s==0 else -1;sc=np.where(P[:,0]*sg<.08,.2,sc);sc=np.where(P[:,1]>a[1]+.01,np.maximum(sc,.03),sc)
  arm.append(cut(sc,hard=.055))
  a,b,c,t=J['thigh'][s],J['shin'][s],J['foot'][s],J['toe'][s]
  sc=np.minimum.reduce([seg(P,a,b)-R_['leg'][0],seg(P,b,c)-R_['leg'][1],seg(P,c,t+(t-c)*.5)-R_['leg'][2]-.02])
  sc=np.where((P[:,0]*sg<-.02)|(P[:,1]>a[1]-.04),.2,sc);leg.append(cut(sc,hard=.06))
arm=np.array(arm);leg=np.array(leg)
if MON:
  tor=np.minimum.reduce([seg(P,J['hips'],J['chest']),seg(P,J['chest'],J['neck']),seg(P,J['neck'],J['head']),seg(P,(J['arm'][0]+J['arm'][1])/2+V(0,-.05,0),J['chest'])])/{'brute':.27,'stalker':.17,'ripper':.21,'thrall':.17}[k]
  for s in(0,1):
    a,f,h,q=J['arm'][s],J['fore'][s],J['hand'][s],J['fist'][s];sg=1-2*s;q2=q*1.8-h*.8
    da=np.minimum.reduce([seg(P,a+V(sg*.02,-.02,0),f)/R_['arm'][0],seg(P,f,h)/R_['arm'][1],seg(P,h,q2)/R_['arm'][2]])
    dl=np.minimum.reduce([seg(P,J['thigh'][s],J['shin'][s])/R_['leg'][0],seg(P,J['shin'][s],J['foot'][s])/R_['leg'][1]])
    sc=np.clip((da-np.minimum(tor,dl))*.12,-.2,.2);sc=np.where(P[:,0]*sg<.1,.2,sc);arm[s]=cut(sc,hard=.08)
  if k=='brute': m=P[:,1]<1.13;leg=np.array([m&(P[:,0]>0),m&(P[:,0]<=0)])
leg=leg&~arm.any(0)
if MON: hdl=np.zeros(n,bool)
elif k!='hero':
  hd=J['head'];sc=np.minimum(seg(P,hd+V(0,.06,.03),V(hd[0],H-.1,hd[2]))-.13,seg(P,J['neck'],hd+V(0,.03,.02))-.07);sc=np.where(P[:,1]<J['neck'][1]-.02,.2,sc);hdl=cut(sc,hard=.05)
else: hdl=np.zeros(n,bool)
lab=np.zeros(n,int);lab[arm[0]]=1;lab[arm[1]]=2;lab[leg[0]]=3;lab[leg[1]]=4;lab[hdl]=5
# stray patches take the label around them
from scipy.sparse.csgraph import connected_components
for _ in range(3):
  same=E[lab[E[:,0]]==lab[E[:,1]]];nc,cc=connected_components(coo_matrix((np.ones(len(same)),(same[:,0],same[:,1])),shape=(n,n)),directed=False);cs=np.bincount(cc);big={l:cs[np.unique(cc[lab==l])].max() for l in np.unique(lab)}
  df=E[lab[E[:,0]]!=lab[E[:,1]]];df=np.r_[df,df[:,::-1]]
  import collections
  nbr=collections.defaultdict(list)
  for a,b in df.tolist(): nbr[cc[a]].append(lab[b])
  for c0,v in nbr.items():
    m=cc==c0;l=lab[m][0]
    if cs[c0]<big[l]*.5 and cs[c0]<1500: lab[m]=np.bincount(v).argmax()
if k=='mara':
  m=(lab==0)&(P[:,1]<.545);lab[m]=np.where(P[m,0]>0,3,4)
S=lambda f:[x for s in 'LR' for x in f(s)]
B=['hips','spine','chest','neck','head','jaw']+S(lambda s:['clav'+s,'arm'+s,'fore'+s,'hand'+s])+S(lambda s:['thigh'+s,'shin'+s,'foot'+s,'toe'+s])+S(lambda s:[f'f{f}{c}{s}' for f in range(1,6) for c in 'ab'])+[f'sk{q}{i}' for q in 'FBLR' for i in (0,1)]+['cp0','cp1','cp2']
par={'hips':None,'spine':'hips','chest':'spine','neck':'chest','head':'neck','jaw':'head'}
for s in 'LR':
  par.update({'clav'+s:'chest','arm'+s:'clav'+s,'fore'+s:'arm'+s,'hand'+s:'fore'+s,'thigh'+s:'hips','shin'+s:'thigh'+s,'foot'+s:'shin'+s,'toe'+s:'foot'+s})
  for f in range(1,6): par[f'f{f}a{s}']='hand'+s;par[f'f{f}b{s}']=f'f{f}a{s}'
for q in 'FBLR': par[f'sk{q}0']='hips';par[f'sk{q}1']=f'sk{q}0'
par.update(cp0='chest',cp1='cp0',cp2='cp1');BI={b:i for i,b in enumerate(B)}
W=np.zeros((n,len(B)));y=P[:,1];X=P[:,0];Z=P[:,2]
def put(m,name,w): W[m,BI[name]]+=np.broadcast_to(w,(n,))[m]
# spine chain
t0=(lab==0);h_,s_,c_,nk,hd=[J[q][1] for q in('hips','spine','chest','neck','head')]
u1=sm(s_-.07,s_+.05,y);u2=sm(c_-.07,c_+.07,y);
rad=np.hypot(X-J['neck'][0],Z-J['neck'][2]-.02)
near=np.ones(n) if k=='hero' else 1-sm(.085,.12,rad)
u3=sm(nk-.05,nk+.03,y)*near;u4=sm(hd-.05,hd+.05,y)*near
if MON: # the head hangs forward of the shoulders: split along the neck, not by height
  dn=J['head']-J['neck'];dn/=np.linalg.norm(dn);v=P-J['neck'];s_n=v@dn;r_n=np.linalg.norm(v-s_n[:,None]*dn,axis=1);rn={'brute':.13,'stalker':.1,'ripper':.12,'thrall':.075}[k]
  lim=np.maximum(1-sm(rn,rn+.05,r_n),sm(.07,.13,s_n));u3=sm(-.05,.03,s_n)*lim;u4=sm(0,.08,s_n)
if k=='hero': u3=sm(nk-.03,nk+.06,y);u4=sm(hd-.07,hd+.04,y)
cl=[sm(.05,.17,X*sg-0)*sm(J['arm'][s][1]-.2,J['arm'][s][1]-.03,y)*(1-u3)*.85 for s,sg in((0,1),(1,-1))]
put(t0,'hips',1-u1);put(t0,'spine',u1*(1-u2));q=u1*u2*(1-u3);put(t0,'chest',q*(1-cl[0]-cl[1]));put(t0,'clavL',q*cl[0]);put(t0,'clavR',q*cl[1]);put(t0,'neck',u1*u2*u3*(1-u4));put(t0,'head',u1*u2*u3*u4)
if hdl.any(): m=lab==5;q=sm(nk-.04,hd+.0,y);v=sm(nk+.02,hd+.03,y);put(m,'chest',1-q);put(m,'neck',q*(1-v));put(m,'head',q*v)
# coat: swings from the hips, partly carried by the nearer leg
hip=J['hips'];y0=hip[1]+.03;y1=R_['hem'];t=np.clip((y0-y)/(y0-y1),0,1);a=sm(0,.3,t);kk=sm(.42,.85,t)
dx=X-hip[0];dz=Z-hip[2];r=np.maximum(np.hypot(dx,dz),1e-9);fx,fz=dx/r,dz/r
side={'F':np.maximum(fz,0)**2,'B':np.maximum(-fz,0)**2,'L':np.maximum(fx,0)**2,'R':np.maximum(-fx,0)**2}
m=t0&(y<y0);W[m]*=(1-a[m])[:,None];carry=np.where(fz<0,.38-.26*np.abs(fz),.38);sL=sm(-.1,.1,X-hip[0])
kn=(J['shin'][0][1]+J['shin'][1][1])/2;ks=sm(kn+.07,kn-.07,y)*.6
for q,v in side.items(): put(m,f'sk{q}0',(1-carry)*a*v*(1-kk));put(m,f'sk{q}1',(1-carry)*a*v*kk)
for s,v in(('L',sL),('R',1-sL)): put(m,'thigh'+s,carry*a*v*(1-ks));put(m,'shin'+s,carry*a*v*ks)
for s,c in enumerate('LR'):
  m=lab==1+s;A,F,Hn,Q=[J[q][s] for q in('arm','fore','hand','fist')]
  ua=(F-A)/np.linalg.norm(F-A);fa=(Hn-F)/np.linalg.norm(Hn-F);ha=(Q-Hn)/np.linalg.norm(Q-Hn)
  pr=(P-A)@ua;far=seg(P,A,F);wa=sm(-.04,.1,pr);out=sm(.085,.12,far)*sm(.2,.08,pr);wa=wa*(1-.6*out)
  e=(P-F)@((ua+fa)/np.linalg.norm(ua+fa));we=sm(-.055,.055,e);w2=(P-Hn)@((fa+ha)/np.linalg.norm(fa+ha));wh=sm(-.03,.025,w2)*we
  put(m,'clav'+c,(1-wa)*(1-we));put(m,'arm'+c,wa*(1-we));put(m,'fore'+c,we*(1-wh));put(m,'hand'+c,wh)
  m=lab==3+s;A,K,F,O=[J[q][s] for q in('thigh','shin','foot','toe')];a1=(K-A)/np.linalg.norm(K-A);a2=(F-K)/np.linalg.norm(F-K)
  wt=sm(A[1]+.03,A[1]-.1,y);wk=sm(-.07,.07,(P-K)@((a1+a2)/np.linalg.norm(a1+a2)));wf=sm(F[1]+.05,F[1]-.01,y)*wk;wo=sm(O[2]-.03,O[2]+.03,Z)*wf
  put(m,'hips',1-wt);put(m,'thigh'+c,wt*(1-wk));put(m,'shin'+c,wt*(wk-wf));put(m,'foot'+c,wt*(wf-wo));put(m,'toe'+c,wt*wo)
W/=np.maximum(W.sum(1),1e-9)[:,None]
pit=min(J['arm'][0][1],J['arm'][1][1])-.13
isA=(lab==1)|(lab==2);cross=(lab[E[:,0]]!=lab[E[:,1]])&(isA[E[:,0]]|isA[E[:,1]])&(np.minimum(y[E[:,0]],y[E[:,1]])<pit)
hx=(lab[E[:,0]]==5)!=(lab[E[:,1]]==5);hx&=(np.minimum(y[E[:,0]],y[E[:,1]])>nk+.02)
lx=(lab[E[:,0]]!=lab[E[:,1]])&((lab[E[:,0]]>=3)&(lab[E[:,0]]<5)|(lab[E[:,1]]>=3)&(lab[E[:,1]]<5))
G=E[~cross&~hx];A_=coo_matrix((np.ones(len(G)*2),(np.r_[G[:,0],G[:,1]],np.r_[G[:,1],G[:,0]])),shape=(n,n)).tocsr();dg=np.maximum(np.asarray(A_.sum(1)).ravel(),1);A_=diags(1/dg)@A_
for _ in range(14): W=.5*W+.5*(A_@W)
W/=W.sum(1)[:,None]
# back to the mesh with texture seams, then cut the sleeve free from the coat below the armpit
vm=L['vm'].astype(int);Tt=L['T'].astype(int);LN=np.load(f'g/{k}_lowN.npy');U=L['U'];Pp=P[vm];Wp=W[vm];lb=lab[vm]
grp=np.where(lb==1,1,np.where(lb==2,2,0));gt=grp[Tt];mix=(gt.min(1)!=gt.max(1))&(Pp[Tt][:,:,1].min(1)<pit)
dup={};nP=[Pp];nW=[];src=[];Tt=Tt.copy()
for f in np.nonzero(mix)[0]:
  g=gt[f];maj=np.bincount(g).argmax();ref=Tt[f][np.nonzero(g==maj)[0][0]]
  for c in range(3):
    if g[c]!=maj:
      key=(Tt[f][c],maj)
      if key not in dup: dup[key]=len(Pp)+len(src);src.append(Tt[f][c]);nW.append(Wp[ref])
      Tt[f][c]=dup[key]
src=np.array(src,int);Pf=np.r_[Pp,Pp[src]];Nf=np.r_[LN,LN[src]];Uf=np.r_[U,U[src]];Wf=np.r_[Wp,np.array(nW).reshape(-1,len(B))]
# occlusion
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
sc=rs.EmbreeScene();TriangleMesh(sc,P[T].astype(np.float32));D=64;i=np.arange(D);yy=1-2*(i+.5)/D;rr=np.sqrt(1-yy*yy);an=i*2.399963;DD=np.c_[rr*np.cos(an),yy,rr*np.sin(an)]
ao=np.zeros(n);wt=np.zeros(n)
for dd in DD:
  c=(N@dd);m=np.nonzero(c>.05)[0];hit=sc.run((P[m]+N[m]*.004).astype(np.float32),np.tile(dd,(len(m),1)).astype(np.float32),output=1);w=c[m]*(.65+.35*dd[1]);tf=np.where(np.asarray(hit['primID'])>=0,hit['tfar'],9);ao[m]+=w*np.clip(tf/.5,0,1);wt[m]+=w
ao/=np.maximum(wt,1e-9);ao=np.r_[ao[vm],ao[vm][src]]
from fill import fill
majs=np.zeros(len(src),int)
for (v,mj),i in dup.items(): majs[i-len(Pp)]=mj
key=np.r_[vm*4+3-0*vm,vm[src]*4+majs];_,wid=np.unique(key,return_inverse=True)
gw=np.zeros(wid.max()+1,int);gw[wid]=np.r_[grp,majs]
no=len(Pf);Pf,Nf,Uf,Wf,ao,Tt,tint=fill(Pf,Nf,Uf,Wf,Tt,ao,wid,k,gw,[[J['arm'][s],J['fore'][s],J['hand'][s],J['fist'][s],J['fist'][s]*1.4-J['hand'][s]*.4] for s in(0,1)])
# skeleton in the game's own layout
pos={q:J[q] for q in('hips','spine','chest','neck','head')};pos['jaw']=J['head']+V(0,.005,.02)
for s,c in enumerate('LR'):
  sg=1-2*s;pos['clav'+c]=V(.025*sg+J['neck'][0],J['arm'][s][1]+.02,J['arm'][s][2])
  for q in('arm','fore','hand','thigh','shin','foot','toe'): pos[q+c]=J[q][s]
  u=(J['fist'][s]-J['hand'][s]);
  for f in range(1,6): pos[f'f{f}a{c}']=J['fist'][s]+V(0,0,(3-f)*.02);pos[f'f{f}b{c}']=pos[f'f{f}a{c}']+u*.35
hp=J['hips']
for q,x,z in(('F',0,.12),('B',0,-.11),('L',.16,0),('R',-.16,0)): pos[f'sk{q}0']=hp+V(x,.03,z);pos[f'sk{q}1']=V(hp[0]+x*1.15,hp[1]+(kn-hp[1])*.55,hp[2]+z*1.2)
c=J['neck'];pos['cp0']=c+V(0,-.06,-.11);pos['cp1']=c+V(0,-.45,-.17);pos['cp2']=c+V(0,-.85,-.2)
def arc(a,b):
  a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
R={}
for b in B: R[b]=np.eye(3)
def aim(b,to): pr=R[par[b]];R[b]=arc(pr@V(0,-1,0),to-pos[b])@pr
for s,c in enumerate('LR'):
  aim('arm'+c,pos['fore'+c]);aim('fore'+c,pos['hand'+c]);aim('hand'+c,J['fist'][s])
  for f in range(1,6): R[f'f{f}a{c}']=R[f'f{f}b{c}']=R['hand'+c]
  aim('thigh'+c,pos['shin'+c]);aim('shin'+c,pos['foot'+c])
off=[pos[b] if par[b] is None else R[par[b]].T@(pos[b]-pos[par[b]]) for b in B]
if MON: # both sides alike, and the hips at the height of straight legs
  for q in('clav','arm','fore','hand','thigh','shin','foot','toe'):
    i,j=B.index(q+'L'),B.index(q+'R');m_=(off[i]+off[j]*[-1,1,1])/2;off[i],off[j]=m_,m_*[-1,1,1]
  off[0]=off[0].copy();off[0][1]=np.linalg.norm(off[B.index('shinL')])+np.linalg.norm(off[B.index('footL')])+(J['foot'][0][1]+J['foot'][1][1])/2-off[B.index('thighL')][1]-.004
r5=lambda a:[round(float(x),5) for x in np.ravel(a)]
np.savez(f'g/{k}_bound.npz',P=Pf,N=Nf,U=Uf,W=Wf,T=Tt,ao=ao,tint=tint,lab=np.r_[lb,lb[src],np.zeros(len(Pf)-no,int)])
json.dump(dict(off=[r5(o) for o in off],bind=[r5(R[b].T)+r5(pos[b]) for b in B],h=round(float(H),5)),open(f'g/{k}_skel.json','w'))
print(k,'verts',len(Pf),'tris',len(Tt),'cut tris',int(mix.sum()),'labels',np.bincount(lab))
# label picture
from PIL import Image
col=np.array([[150,150,150],[230,70,60],[70,120,230],[240,190,50],[70,200,110],[220,120,220]])
ims=[]
for ang in(0,90,180):
  r=np.radians(ang);cen=P[T].mean(1);n2=fn/np.maximum(np.linalg.norm(fn,axis=1),1e-12)[:,None]
  for sub in range(6):
    b=np.random.rand(len(T),3);b/=b.sum(1)[:,None];cen=np.r_[cen,(P[T]*b[:,:,None]).sum(1)]
  n3=np.tile(n2,(7,1));lc=np.tile(lab[T[:,0]],7);x=cen[:,0]*np.cos(r)-cen[:,2]*np.sin(r);z=cen[:,0]*np.sin(r)+cen[:,2]*np.cos(r);nz=n3[:,0]*np.sin(r)+n3[:,2]*np.cos(r)
  I=np.full((640,430,3),40,np.uint8);o=np.argsort(z);o=o[nz[o]>0];xx=(x[o]*320+215).astype(int);yv=(630-cen[o,1]*320).astype(int);cc=(col[lc[o]]*(.35+.65*nz[o])[:,None]).astype(np.uint8)
  for a in(0,1):
    for b in(0,1): I[np.clip(yv+a,0,639),np.clip(xx+b,0,429)]=cc
  for b in B:
    if b[0]=='f' and b[1].isdigit(): continue
    q=pos[b];u=int((q[0]*np.cos(r)-q[2]*np.sin(r))*320+215);v=int(630-q[1]*320);I[v-2:v+3,u-2:u+3]=[255,255,255]
  ims.append(I)
Image.fromarray(np.hstack(ims)).save(f'g/{k}_lab.png')
