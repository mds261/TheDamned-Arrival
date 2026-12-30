# the stalker came with one arm raised: keep the half with the lowered arm and mirror it
import numpy as np
z=np.load('g/stalker.npz');P,T,N,U=z['P'].astype(float),z['T'],z['N'].astype(float),z['U'].astype(float)
a=np.array([-.06,.4]);b=np.array([.012,-.12]);d=(a-b)/np.linalg.norm(a-b);an=np.arctan2(d[0],d[1]);c,s=np.cos(an),np.sin(an)
R=np.array([[c,-s,0],[s,c,0],[0,0,1]]);P=(P-[b[0],b[1],0])@R.T+[0,b[1],0];N=N@R.T
X=P[:,0];V=[P,N,U];nP,nN,nU=list(P),list(N),list(U);nT=[];memo={}
def cut(i,j):
  k=(min(i,j),max(i,j))
  if k not in memo:
    i,j=k;t=X[i]/(X[i]-X[j]);p=P[i]+(P[j]-P[i])*t;p[0]=0;memo[k]=len(nP);nP.append(p);nN.append(N[i]+(N[j]-N[i])*t);nU.append(U[i]+(U[j]-U[i])*t)
  return memo[k]
for t in T:
  o=[];n=0
  for q in range(3):
    i,j=t[q],t[(q+1)%3]
    if X[i]<=0: o.append(i);n+=1
    if (X[i]<=0)!=(X[j]<=0): o.append(cut(i,j))
  for q in range(1,len(o)-1): nT.append([o[0],o[q],o[q+1]])
P,N,U,T=map(np.array,(nP,nN,nU,nT));u,inv=np.unique(T,return_inverse=True);P,N,U,T=P[u],N[u],U[u],inv.reshape(-1,3)
# drop loose strands
Pm=P*[-1,1,1];Nm=N*[-1,1,1];n=len(P);P=np.r_[P,Pm];N=np.r_[N,Nm];U=np.r_[U,U];T=np.r_[T,T[:,::-1]+n]
N/=np.linalg.norm(N,axis=1)[:,None];np.savez('g/stalker.npz',P=P.astype(np.float32),T=T,N=N.astype(np.float32),U=U.astype(np.float32));print(P.min(0),P.max(0),len(T))
