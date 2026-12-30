import numpy as np,sys
from scipy import ndimage
import numba as nb
k=sys.argv[1];H=dict(hero=1.906,mara=1.784,cole=1.947,thrall=1.8,ripper=1.95,brute=2.33,stalker=1.55)[k]
z=np.load(f'g/{k}.npz');P=z['P'].astype(np.float64);T=z['T']
u,i=np.unique(np.round(P,6),axis=0,return_inverse=True);i=i.ravel();t=i[T];ok=(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])
s=H/(P[:,1].max()-P[:,1].min());u=u*s;u[:,1]-=u[:,1].min()
np.savez(f'g/{k}_w.npz',P=u,T=t[ok],Tc=T[ok],Pc=np.c_[P[:,0]*s,(P[:,1]-P[:,1].min())*s,P[:,2]*s],N=z['N'],U=z['U'])
# solid voxel grid 6mm by parity along z
h=.006;lo=u.min(0)-3*h;n=(np.ceil((u.max(0)-lo)/h)+4).astype(int)
@nb.njit
def fill(P,T,lo,h,n):
  G=np.zeros((n[0],n[1],n[2]),np.int8)
  for q in range(len(T)):
    a=P[T[q,0]];b=P[T[q,1]];c=P[T[q,2]]
    x0=min(a[0],b[0],c[0]);x1=max(a[0],b[0],c[0]);y0=min(a[1],b[1],c[1]);y1=max(a[1],b[1],c[1])
    for i in range(int(np.ceil((x0-lo[0])/h)),int(np.floor((x1-lo[0])/h))+1):
      for j in range(int(np.ceil((y0-lo[1])/h)),int(np.floor((y1-lo[1])/h))+1):
        x=lo[0]+i*h;y=lo[1]+j*h
        d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if d==0: continue
        v=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/d;w=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/d
        if v<0 or w<0 or v+w>1: continue
        zz=a[2]+(b[2]-a[2])*v+(c[2]-a[2])*w;m=int(np.ceil((zz-lo[2])/h))
        if 0<=m<n[2]: G[i,j,m]+=1 if d<0 else -1
  return G
G=np.cumsum(fill(u,t[ok],lo+1e-5,h,n),axis=2)>0
np.savez_compressed(f'g/{k}_vox.npz',G=G,lo=lo,h=h);print(k,G.shape,'vol',G.sum()*h**3)
for y in np.array([.06,.12,.2,.28,.36,.44,.5,.54,.6,.66,.72,.78,.82,.86,.9,.94]):
  j=int((y*H-lo[1])/h);S=G[:,j];l,c=ndimage.label(S);o=[]
  for q in range(1,c+1):
    m=l==q;a=m.sum()
    if a<25: continue
    x,zz=np.nonzero(m);o.append((round(lo[0]+x.mean()*h,2),round(lo[2]+zz.mean()*h,2),'w',round((np.ptp(x)+1)*h,2),round((np.ptp(zz)+1)*h,2),'a',int(a*h*h*1e4)))
  print(' y%.2f=%.2f'%(y,y*H),o)
