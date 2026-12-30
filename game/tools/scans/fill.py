import numpy as np,cv2,collections,trimesh
from numba import njit
@njit(cache=True)
def minarea(Q):
  m=len(Q);C=np.zeros((m,m));K=np.full((m,m),-1)
  for g in range(2,m):
    for i in range(m-g):
      j=i+g;best=1e18
      for q in range(i+1,j):
        a=Q[q]-Q[i];b=Q[j]-Q[i];c0=a[1]*b[2]-a[2]*b[1];c1=a[2]*b[0]-a[0]*b[2];c2=a[0]*b[1]-a[1]*b[0]
        v=C[i,q]+C[q,j]+np.sqrt(c0*c0+c1*c1+c2*c2)
        if v<best: best=v;K[i,j]=q
      C[i,j]=best
  return K
def fill(P,N,U,W,T,ao,wid,k,gw,ax):
  """close every hole; returns the enlarged arrays"""
  F=wid[T];ed=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]];S=collections.Counter(map(tuple,ed.tolist()))
  nx=collections.defaultdict(list)
  for (a,b),c in S.items():
    if a!=b and (b,a) not in S: nx[b].append(a) # walk against the border so new faces match
  rep=np.zeros(wid.max()+1,int);rep[wid]=np.arange(len(wid))
  loops=[]
  while True:
    st=next((a for a in nx if nx[a]),None)
    if st is None: break
    path=[st];seen={st:0}
    while nx[path[-1]]:
      b=nx[path[-1]].pop()
      if b in seen:
        i=seen[b];lp=path[i:]
        if len(lp)>2: loops.append(lp)
        for q in path[i+1:]: del seen[q]
        path=path[:i+1]
      else: seen[b]=len(path);path.append(b)
  WP=P[rep].copy()
  for lp in loops:
    l=np.array(lp)
    if len(l)>6:
      for _ in range(10): q=WP[l];WP[l]=.5*q+.25*(np.roll(q,1,0)+np.roll(q,-1,0))
  P=WP[wid];cut=[]
  for lp in loops: # a cut that ends in the cloth leaves sleeve and coat on one border: close each side by itself
    g=[gw[q] for q in lp];s0=next((i for i in range(len(lp)) if g[i]!=g[i-1]),None)
    if s0 is None: cut.append(lp);continue
    lp=lp[s0:]+lp[:s0];g=g[s0:]+g[:s0];runs=[];b=0
    for i in range(1,len(lp)+1):
      if i==len(lp) or g[i]!=g[b]: runs.append(lp[b:i]);b=i
    rest=[]
    for r in runs:
      if len(r)>2: cut.append(r)
      rest+=[r[0],r[-1]] if len(r)>1 else r
    if len(rest)>2: cut.append(rest)
  loops=cut
  img=cv2.imread(f'g/{k}_c.png').astype(np.float32);D=img.shape[0];Z=512
  cov=np.zeros((Z,Z),np.uint8);cv2.fillPoly(cov,[],1)
  for t in (U[T]*Z).astype(np.int32): cv2.fillConvexPoly(cov,t,1)
  sm=cv2.resize(img,(Z,Z),interpolation=cv2.INTER_AREA);bl=cv2.blur(sm,(9,9));sd=np.sqrt(np.maximum(cv2.blur(sm*sm,(9,9))-bl*bl,0)).mean(2)
  ok=(cov>0)&(sd<9);dt=cv2.distanceTransform(ok.astype(np.uint8),cv2.DIST_L2,5)/Z
  a3=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1);u=U[T];e1=u[:,1]-u[:,0];e2=u[:,2]-u[:,0];a2=np.abs(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0]);dens=np.sqrt(np.median(a2[a3>1e-9]/a3[a3>1e-9]))
  N=N.copy();fw=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);WN=np.zeros((wid.max()+1,3))
  for i in range(3): np.add.at(WN,wid[T[:,i]],fw)
  WN/=np.maximum(np.linalg.norm(WN,axis=1),1e-12)[:,None]
  oC=[np.ones((len(P),3))];oP,oN,oU,oW,oA,oT=[P],[N],[U],[W],[ao],[T];base=len(P);rpt=[]
  for lp in loops:
    l=np.array(lp);Q=WP[l];m=len(l)
    if m>900: print('skip',m);continue
    K=minarea(Q);tr=[];st=[(0,m-1)]
    while st:
      i,j=st.pop();q=K[i,j]
      if q<0: continue
      tr.append((i,q,j));st+= [(i,q),(q,j)]
    tr=np.array(tr);be=np.linalg.norm(Q-np.roll(Q,1,0),axis=1).max();V,G,=Q,tr
    if m>8:
      V,G=trimesh.remesh.subdivide_to_size(Q,tr,max(.022,be*1.01));mm=trimesh.Trimesh(V,G,process=False);mm.merge_vertices(digits_vertex=7);V,G=np.array(mm.vertices),np.array(mm.faces)
    from scipy.spatial import cKDTree
    d,ix=cKDTree(Q).query(V);bd=d<2e-6;nv=len(V);w=W[rep[l]][ix].copy()
    if (~bd).any():
      E=np.r_[G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]];E=np.r_[E,E[:,::-1]]
      deg=np.maximum(np.bincount(E[:,0],minlength=nv),1)[:,None]
      w[~bd]=w[bd].mean(0)
      for _ in range(150):
        for A in(V,w):
          s=np.zeros_like(A);np.add.at(s,E[:,0],A[E[:,1]]);A[~bd]=(s/deg)[~bd]
    g0=np.bincount(gw[l]).argmax()
    if g0 and (~bd).any(): # sleeve: round it off again instead of a flat panel
      def near(p):
        best=np.full(len(p),9.);c=np.zeros_like(p)
        for a,b in zip(ax[g0-1][:-1],ax[g0-1][1:]):
          d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1);q=a+t[:,None]*d;r=np.linalg.norm(p-q,axis=1);m_=r<best;best[m_]=r[m_];c[m_]=q[m_]
        return best,c
      r,c0=near(V);rt=r[:,None].copy();rt[~bd]=rt[bd].mean()
      for _ in range(150):
        s=np.zeros_like(rt);np.add.at(s,E[:,0],rt[E[:,1]]);rt[~bd]=(s/deg)[~bd]
      fn=np.cross(V[G[:,1]]-V[G[:,0]],V[G[:,2]]-V[G[:,0]]);nm=np.zeros_like(V)
      for i in range(3): np.add.at(nm,G[:,i],fn)
      for _ in range(40): s=np.zeros_like(nm);np.add.at(s,E[:,0],nm[E[:,1]]);nm=.5*nm+.5*s/deg
      nm/=np.maximum(np.linalg.norm(nm,axis=1),1e-12)[:,None];d_=V-c0;b_=(d_*nm).sum(1);h_=np.maximum(0,-b_+np.sqrt(np.maximum(b_*b_+(rt[:,0]*.92)**2-(d_*d_).sum(1),0)))
      V=np.where(bd[:,None],V,V+nm*h_[:,None])
      for _ in range(25): # no creases from the rounding
        s=np.zeros_like(V);np.add.at(s,E[:,0],V[E[:,1]]);V[~bd]=(.4*V+.6*s/deg)[~bd]
    fn=np.cross(V[G[:,1]]-V[G[:,0]],V[G[:,2]]-V[G[:,0]]);nn=np.zeros((nv,3))
    for i in range(3): np.add.at(nn,G[:,i],fn)
    nn/=np.maximum(np.linalg.norm(nn,axis=1),1e-12)[:,None]
    c=V.mean(0);_,_,vt=np.linalg.svd(V-c,full_matrices=False);xy=(V-c)@vt[:2].T;R=np.abs(xy).max()*1.42+1e-6
    ds,_=cKDTree(Q).query(P);near_=np.nonzero((ds<.07)&(gw[wid]==g0)&(ds>1e-4))[0];ub=U[near_ if len(near_)>20 else rep[l]];px=img[np.clip((ub[:,1]*D).astype(int),0,D-1),np.clip((ub[:,0]*D).astype(int),0,D-1)];sat=px.max(1)-px.min(1);px=px[sat<=np.percentile(sat,60)] if k!='hero' else px;col=np.percentile(px,45 if k!='hero' and g0 else 75 if k=='hero' else 90,axis=0)
    need=min(R*dens,.035);sc=np.abs(bl-col).mean(2)+np.maximum(need-dt,0)/need*30+(dt<.006)*1e3;y,x=np.unravel_index(sc.argmin(),sc.shape);s=min(dens,dt[y,x]*(.9 if R<.05 else .3)/R)
    uv=np.array([(x+.5)/Z,(y+.5)/Z])+xy*s
    # carry the colour, shade and surface direction of the border into the patch so its edge does not show
    lu=U[rep[l]];at=lambda uv,im:im[np.clip((uv[:,1]*len(im)).astype(int),0,len(im)-1),np.clip((uv[:,0]*len(im)).astype(int),0,len(im)-1)]
    pc=bl[y,x]+1;tn=np.ones((nv,3));fd=np.full((nv,1),.7)
    tb=np.clip((at(lu,cv2.blur(img,(5,5)))+1)/pc,.12,1)**2.2;on=WN[l];tn[bd]=tb[ix[bd]];fd[bd]=ao[rep[l]][ix[bd]][:,None];bn=nn[bd]+on[ix[bd]];bn/=np.maximum(np.linalg.norm(bn,axis=1),1e-9)[:,None];nn[bd]=bn
    if (~bd).any(): # an even surface direction right up to the jagged border
      for _ in range(12): s_=np.zeros_like(nn);np.add.at(s_,E[:,0],nn[E[:,1]]);nn=.4*nn+.6*s_/deg
      nn/=np.maximum(np.linalg.norm(nn,axis=1),1e-9)[:,None]
    if (~bd).any():
      for _ in range(60):
        for A,rest,kp in((tn,np.ones((nv,3)),.94),(fd,np.full((nv,1),.7),.94)):
          s_=np.zeros_like(A);np.add.at(s_,E[:,0],A[E[:,1]]);A[~bd]=(s_/deg*kp+rest*(1-kp))[~bd]
      nn/=np.maximum(np.linalg.norm(nn,axis=1),1e-9)[:,None]
    vb=l[ix[bd]];tmp=np.zeros((wid.max()+1,3));tmp[vb]=nn[bd];q_=np.isin(wid,vb);N[q_]=tmp[wid[q_]];oN[0]=N
    oC.append(tn)
    oP.append(V);oN.append(nn);oU.append(uv);oW.append(w);oA.append(fd[:,0]);oT.append(G+base);base+=nv;rpt.append(m)
  print(k,'holes',len(rpt),'largest',sorted(rpt)[-6:],'verts',base)
  return [np.concatenate(o) for o in(oP,oN,oU,oW,oA,oT,oC)]
