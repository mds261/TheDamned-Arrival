import numpy as np,sys,time,cv2
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
import numba as nb
k=sys.argv[1];S=2048;t0=time.time()
h=np.load(f'g/{k}_w.npz');L=np.load(f'g/{k}_low.npz')
P=L['P'];T=L['T'].astype(int);U=L['U']
# smooth low normals from the unsplit mesh
Pw,Tw=L['Pw'],L['Tw'];fn=np.cross(Pw[Tw[:,1]]-Pw[Tw[:,0]],Pw[Tw[:,2]]-Pw[Tw[:,0]])
Nw=np.zeros_like(Pw)
e=[Pw[Tw[:,(i+1)%3]]-Pw[Tw[:,i]] for i in range(3)]
for i in range(3):
  a=e[i];b=-e[(i+2)%3];c=(a*b).sum(1)/np.maximum(np.linalg.norm(a,axis=1)*np.linalg.norm(b,axis=1),1e-12);ang=np.arccos(np.clip(c,-1,1))
  np.add.at(Nw,Tw[:,i],fn/np.maximum(np.linalg.norm(fn,axis=1),1e-14)[:,None]*ang[:,None])
Nw/=np.maximum(np.linalg.norm(Nw,axis=1),1e-9)[:,None];N=Nw[L['vm']]
np.save(f'g/{k}_lowN.npy',N)
@nb.njit
def raster(U,T,S):
  F=np.full((S,S),-1,np.int32);B=np.zeros((S,S,2),np.float32)
  for q in range(len(T)):
    a=U[T[q,0]]*S-.5;b=U[T[q,1]]*S-.5;c=U[T[q,2]]*S-.5
    d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
    if abs(d)<1e-12: continue
    for y in range(max(0,int(np.floor(min(a[1],b[1],c[1])))),min(S-1,int(np.ceil(max(a[1],b[1],c[1]))))+1):
      for x in range(max(0,int(np.floor(min(a[0],b[0],c[0])))),min(S-1,int(np.ceil(max(a[0],b[0],c[0]))))+1):
        v=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/d;w=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/d
        if v>=-1e-4 and w>=-1e-4 and v+w<=1.0001: F[y,x]=q;B[y,x,0]=v;B[y,x,1]=w
  return F,B
F,B=raster(U.astype(np.float64),T,S);yy,xx=np.nonzero(F>=0);f=F[yy,xx];v,w=B[yy,xx].T.astype(float);u=1-v-w
tr=T[f];pos=P[tr[:,0]]*u[:,None]+P[tr[:,1]]*v[:,None]+P[tr[:,2]]*w[:,None]
nr=N[tr[:,0]]*u[:,None]+N[tr[:,1]]*v[:,None]+N[tr[:,2]]*w[:,None];nr/=np.linalg.norm(nr,axis=1)[:,None]
Ph,Th=h['Pc'],h['Tc'];sc=rs.EmbreeScene();TriangleMesh(sc,Ph[Th].astype(np.float32))
def cast(o,d):
  r=sc.run(o.astype(np.float32),d.astype(np.float32),output=1);I=np.asarray(r['primID']).astype(int);D=np.where(I>=0,r['tfar'],9.);return D,I,np.c_[r['u'],r['v']].astype(float)
eps=.0004;O=pos+nr*eps;d1,i1,x1=cast(O,-nr);O2=pos-nr*eps;d2,i2,x2=cast(O2,nr)
FN=np.cross(Ph[Th[:,1]]-Ph[Th[:,0]],Ph[Th[:,2]]-Ph[Th[:,0]])
g1=(i1>=0)&((FN[i1]*nr).sum(1)>0);g2=(i2>=0)&((FN[i2]*nr).sum(1)>0);d1[~g1]=9;d2[~g2]=9
use=d2<d1;I=np.where(use,i2,i1);X=np.where(use[:,None],x2,x1);D=np.minimum(d1,d2);miss=D>.02
# fall back on the nearest vertex of the original
from scipy.spatial import cKDTree
kt=cKDTree(Ph);
Hn=np.zeros_like(pos);Hu=np.zeros((len(pos),2));ok=~miss
th=Th[I[ok]];a,b=X[ok].T
Hn[ok]=h['N'][th[:,0]]*(1-a-b)[:,None]+h['N'][th[:,1]]*a[:,None]+h['N'][th[:,2]]*b[:,None];Hu[ok]=h['U'][th[:,0]]*(1-a-b)[:,None]+h['U'][th[:,1]]*a[:,None]+h['U'][th[:,2]]*b[:,None]
if miss.any(): q=kt.query(pos[miss],workers=4)[1];Hn[miss]=h['N'][q];Hu[miss]=h['U'][q]
Hn/=np.maximum(np.linalg.norm(Hn,axis=1),1e-9)[:,None];bad=(Hn*nr).sum(1)<.1;Hn[bad]=nr[bad]
# same frame that three.js builds from screen derivatives
q0=P[tr[:,1]]-P[tr[:,0]];q1=P[tr[:,2]]-P[tr[:,0]];s0=U[tr[:,1]]-U[tr[:,0]];s1=U[tr[:,2]]-U[tr[:,0]]
gn=np.cross(q0,q1);sg=np.sign((gn*nr).sum(1));p1=np.cross(q1,nr);p0=np.cross(nr,q0)
Tn=(p1*s0[:,:1]+p0*s1[:,:1]);Bn=(p1*s0[:,1:]+p0*s1[:,1:]);m=1/np.sqrt(np.maximum(np.maximum((Tn**2).sum(1),(Bn**2).sum(1)),1e-30));Tn*=m[:,None];Bn*=m[:,None]
M=np.stack([Tn,Bn,nr],2);M+=np.eye(3)*1e-9;ts=np.linalg.solve(M,Hn[...,None])[...,0];ts/=np.linalg.norm(ts,axis=1)[:,None];ts[ts[:,2]<.05]=[0,0,1]
ts[:,1]*=-1 # the game flips textures vertically
C=cv2.imread(f'g/{k}_0.png');R=cv2.imread(f'g/{k}_1.png')
C=cv2.GaussianBlur(C,(0,0),.6)
def samp(im):
  s=im.shape[0];o=np.zeros((len(Hu),1,3),np.uint8);o=[];n=32000
  for i in range(0,len(Hu),n): q=Hu[i:i+n].astype(np.float32);o.append(cv2.remap(im,(q[:,:1]*s-.5),(q[:,1:]*s-.5),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE))
  return np.concatenate(o)[:,0]
# occlusion of the whole figure, on a coarse set of texels
EYE=dict(thrall=[(-.014,1.638),(.071,1.638)],ripper=[(-.055,1.748),(.035,1.748)],brute=[(-.048,1.993),(.004,1.993)],stalker=[(-.053,1.383),(.053,1.383)])
reg={'hero':[(-.02,1.66,.17,.14)],'mara':[(.0,1.6,.04,.17),(.234,.83,.035,.1),(-.222,.83,.045,.1)],'cole':[(0,1.76,.05,.2),(.316,.915,.13,.11),(-.335,.915,.045,.11)]}.get(k,[])
def eyes(c): # the eyes glow in the dark: mark them in the mask channel
  c=c.astype(float);m=np.zeros(len(c))
  for x,y in EYE[k]:
    d=np.hypot((pos[:,0]-x)*.8,(pos[:,1]-y)*1.25);zf=pos[d<.03,2].max();near=np.clip((.024-d)/.008,0,1)*(pos[:,2]>zf-.05)
    red=c[:,2]-c[:,:2].max(1);m=np.maximum(m,near*np.clip((c[:,0]-c[:,2]+18)/14,0,1)*np.clip((c.max(1)-12)/20,0,1) if k=='brute' else near*np.clip((red-14)/22,0,1))
  print(k,'eye texels',int((m>.5).sum()));return m
def skin(c):
  if k in EYE: return eyes(c)
  hsv=cv2.cvtColor(c[:,None],cv2.COLOR_BGR2HSV)[:,0].astype(float);hue=(hsv[:,0]+90)%180-90;m=np.exp(-(np.maximum(0,abs(hue-7)-9)/5)**2)*np.clip((hsv[:,1]-45)/40,0,1)*np.clip((hsv[:,2]-{'hero':50,'mara':95,'cole':38}[k])/30,0,1)
  w=np.zeros(len(c))
  for x,y,z,r in reg: w=np.maximum(w,np.clip((r-np.linalg.norm(pos-[x,y,z],axis=1))/.02,0,1))
  return m*w
def out(vals,bg):
  im=np.zeros((S,S,3),np.uint8);im[...]=bg;im[yy,xx]=vals;mask=(F>=0)
  from scipy import ndimage
  j=ndimage.distance_transform_edt(~mask,return_distances=False,return_indices=True);return im[j[0],j[1]]
cc=samp(C);rr=samp(R);rr[:,2]=np.round(255*skin(cc));sk=np.zeros((S,S),np.uint8);sk[yy,xx]=rr[:,2];sk=cv2.medianBlur(sk,3 if k in EYE else 9);rr[:,2]=cv2.GaussianBlur(sk,(0,0),2)[yy,xx]
cv2.imwrite(f'g/{k}_c.png',out(cc,0));cv2.imwrite(f'g/{k}_r.png',out(rr,0));cv2.imwrite(f'g/{k}_n.png',out(np.clip(np.round((ts*.5+.5)*255),0,255).astype(np.uint8)[:,::-1],(255,128,128)))
print(k,'texels',len(f),'miss %.4f bad %.4f med dist %.5f'%(miss.mean(),bad.mean(),np.median(D[ok])),'flip',(sg<0).mean(),round(time.time()-t0),'s')
