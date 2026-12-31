import numpy as np
P=np.fromfile('out/pos.bin','<f4').reshape(-1,3).astype(float); I=np.fromfile('out/idx.bin','<u4').reshape(-1,3).astype(int)
q=np.round(P*20000).astype(np.int64); _,first,inv=np.unique(q,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); W=P[first]; T=inv[I]
bad=(T[:,0]==T[:,1])|(T[:,1]==T[:,2])|(T[:,0]==T[:,2]); print('verts',len(P),'welded',len(W),'tris',len(T),'degenerate',bad.sum()); T=T[~bad]
E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1); k=E[:,0]*len(W)+E[:,1]; u,c=np.unique(k,return_counts=True); print('edges by how many faces share them',dict(zip(*np.unique(c,return_counts=True))))
lab=np.arange(len(W)); a,b=u//len(W),u%len(W)
while True:
    m=np.minimum(lab[a],lab[b]); n=lab.copy(); np.minimum.at(n,a,m); np.minimum.at(n,b,m); n=n[n]
    if (n==lab).all(): break
    lab=n
L,cnt=np.unique(lab,return_counts=True); o=np.argsort(-cnt); print('pieces',len(L))
for i in o[:14]:
    m=lab==L[i]; print(cnt[i],np.round(W[m].min(0),2),np.round(W[m].max(0),2))
A=np.cross(W[T[:,1]]-W[T[:,0]],W[T[:,2]]-W[T[:,0]]); print('volume',round((W[T[:,0]]*A).sum()/6,4),'area',round(np.linalg.norm(A,axis=1).sum()/2,3))
np.savez('out/weld.npz',W=W,T=T,inv=inv,E=np.stack([a,b],1),lab=lab)
