import json,struct,sys,numpy as np,DracoPy
k=sys.argv[1]
b=open(f'g/{k}.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:]
v=j['bufferViews'][2];m=DracoPy.decode(B[v.get('byteOffset',0):][:v['byteLength']])
P=np.asarray(m.points,np.float32).reshape(-1,3);T=np.asarray(m.faces).reshape(-1,3);N=np.asarray(m.normals,np.float32).reshape(-1,3);U=np.asarray(m.tex_coord,np.float32).reshape(-1,2)
np.savez(f'g/{k}.npz',P=P,T=T,N=N,U=U);print(k,P.shape,T.shape,N.shape,U.shape,U.min(0),U.max(0))
from PIL import Image
im=np.asarray(Image.open(f'g/{k}_0.png'));H=im.shape[0]
C=im[np.clip((U[:,1]*H).astype(int),0,H-1),np.clip((U[:,0]*H).astype(int),0,H-1)]
out=[]
for a in (0,90,180):
  r=np.radians(a);x=P[:,0]*np.cos(r)-P[:,2]*np.sin(r);z=P[:,0]*np.sin(r)+P[:,2]*np.cos(r);nz=N[:,0]*np.sin(r)+N[:,2]*np.cos(r)
  S=460;w=640;I=np.full((960,w,3),70,np.uint8);X=(x*S+w/2).astype(int);Y=(480-P[:,1]*S).astype(int);o=np.argsort(z)
  o=o[nz[o]>0];s=np.clip(.45+.7*nz[o]+.2*N[o,1],0,1.3)[:,None];c=np.clip(C[o]*s*1.25,0,255).astype(np.uint8)
  for dx in(0,1):
    for dy in(0,1): I[np.clip(Y[o]+dy,0,959),np.clip(X[o]+dx,0,w-1)]=c
  out.append(I)
Image.fromarray(np.hstack(out)).save(f'g/{k}_v.png')
