import numpy as np,sys,fast_simplification as fs,xatlas,time
from scipy import ndimage
k=sys.argv[1];z=np.load(f'g/{k}_w.npz');P=z['P'];T=z['T'];t0=time.time()
cx,cy,cz={'hero':(0,1.72,.06),'mara':(0,1.62,.06),'cole':(0,1.76,.06),'thrall':(.02,1.64,.12),'ripper':(0,1.77,.3),'brute':(0,1.98,.32),'stalker':(0,1.38,.32)}[k];hx=cx;target={'thrall':14800,'ripper':14600,'stalker':13800,'brute':19400}.get(k,56000);foe=target<50000
# keep more detail around the face and hands: work in a space where they are larger
def warp(P,a):
  c=np.array([hx,cy,cz]);d=P-c;r=np.linalg.norm(d,axis=1);f=1+a*np.exp(-(r/.17)**2);return c+d*f[:,None]
def orig(Q,W,P): # vertices are moved by the reducer, so invert by nearest interpolation
  from scipy.spatial import cKDTree
  c=np.array([hx,cy,cz]);d=Q-c;R=np.linalg.norm(d,axis=1);r=R.copy()
  g=np.linspace(0,3,60001);G=g*(1+A*np.exp(-(g/.17)**2));r=np.interp(R,G,g);return c+d*(r/np.maximum(R,1e-9))[:,None]
A=.45
g=np.linspace(0,3,60001);assert (np.diff(g*(1+A*np.exp(-(g/.17)**2)))>0).all()
q,t=fs.simplify(warp(P,A).astype(np.float32),T.astype(np.int32),target_count=target,agg=3 if foe else 4)
p=orig(q.astype(float),None,P)
# drop crumbs
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
n,l=connected_components(coo_matrix((np.ones(len(t)*3),(t.ravel(),np.roll(t,1,1).ravel())),shape=(len(p),)*2))
c=np.bincount(l);keep=c[l[t[:,0]]]>(c.max()*.05 if foe else 60);t=t[keep]
at=xatlas.Atlas();
w=p*1.0;c0=np.array([hx,cy,cz]);dd=w-c0;r=np.linalg.norm(dd,axis=1)
gg=g*(1+.62*np.exp(-(g/.2)**2)) if False else None
at.add_mesh(warp(p,.45).astype(np.float32),t.astype(np.uint32))
co=xatlas.ChartOptions();co.max_iterations=2;co.max_cost=6.0;co.normal_deviation_weight=1.2
po=xatlas.PackOptions();po.resolution=2048;po.padding=4;po.bilinear=True
at.generate(co,po);vm,ti,uv=at[0]
print(k,'tris',len(t),'verts',len(p),'uv verts',len(vm),'charts',at.chart_count,'util',at.utilization,at.width,at.height,round(time.time()-t0),'s')
np.savez(f'g/{k}_low.npz',P=p[vm],T=ti,U=uv,vm=vm,Pw=p,Tw=t)
