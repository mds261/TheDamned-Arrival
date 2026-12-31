# Colour, glow/roughness/metal and fine relief sheets for the Vampire Lord, from the model's own 4096 pictures.
import sys, base64;
import numpy as np, cv2
P=np.fromfile('out/pos.bin','<f4').reshape(-1,3); I=np.fromfile('out/idx.bin','<u4').reshape(-1,3).astype(int); U=np.fromfile('out/uv.bin','<f4').reshape(-1,2)
A=cv2.imread('out/albedo.png')[:,:,:3]; M=cv2.imread('out/mr.png')[:,:,:3]; S=2048; print(A.shape,'rough',M[:,:,1].mean(),'metal',M[:,:,0].mean())
c=cv2.resize(A,(S,S),interpolation=cv2.INTER_AREA); mr=cv2.resize(M,(S,S),interpolation=cv2.INTER_AREA)
def part(ok,grow=2):
  m=np.zeros((S,S),np.uint8); t=I[ok[I].all(1)]; q=np.round(U[t]*S*16).astype(np.int32)
  for a in q: cv2.fillConvexPoly(m,a,255,shift=4)
  return cv2.dilate(m,np.ones((3,3),np.uint8),iterations=grow)>0
b,g,r=[c[:,:,k].astype(int) for k in range(3)]
eye=np.zeros(len(P),bool)
for x in (-.045,.03): eye|=np.linalg.norm(P-[x,.452,.245],axis=1)<.03
gem=(np.linalg.norm(P-[.03,.166,.19],axis=1)<.022)|(np.linalg.norm(P-[.03,-.072,.135],axis=1)<.022)
hot=np.clip((r-np.maximum(g,b)-70)/110,0,1); glow=np.where(part(eye),hot,0); glow=np.maximum(glow,np.where(part(gem),hot*.22,0)); glow=cv2.GaussianBlur(glow.astype('f4'),(0,0),1.1)
print('glowing texels',int((glow>.5).sum()),int(((glow>.1)&(glow<.3)).sum()))
h=np.dstack([mr[:,:,0],np.clip(mr[:,:,1],90,255),(glow*255).astype(np.uint8)])  # file order B,G,R: metal, roughness, glow
# relief: the painted folds and veins, pressed in; broad shading in the paint is left out
L=cv2.cvtColor(A,cv2.COLOR_BGR2GRAY).astype('f4')/255; L=np.sqrt(L); H=(cv2.GaussianBlur(L,(0,0),1.2)-cv2.GaussianBlur(L,(0,0),14))*1.; H=np.tanh(H*3)/3
k=26.; dx=cv2.Sobel(H,cv2.CV_32F,1,0,ksize=3)/8*k; dy=cv2.Sobel(H,cv2.CV_32F,0,1,ksize=3)/8*k; n=np.dstack([-dx,dy,np.ones_like(dx)]); n=cv2.resize(n,(S,S),interpolation=cv2.INTER_AREA); n/=np.linalg.norm(n,axis=2,keepdims=True)
print('tilt',np.degrees(np.arccos(n[:,:,2])).mean(),np.percentile(np.degrees(np.arccos(n[:,:,2])),[50,90,99]))
n=((n*.5+.5)*255+.5).astype(np.uint8)[:,:,::-1]
for size,root in ((2048,''),(1024,'1k/')):
  for name,im,q in (('c',c,88),('h',h,84),('n',n,86)):
    if size<S: im=cv2.resize(im,(size,size),interpolation=cv2.INTER_AREA)
    j=cv2.imencode('.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,q,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_420 if name=='c' else cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444])[1].tobytes()
    open(f'repo/game/assets/actors/{root}tex_lord_{name}.js','w',newline='\n').write(f'ACTOR("tex_lord_{name}",null,"{base64.b64encode(j).decode()}")\n'); print(size,name,len(j)//1024,'KB',end='; ')
cv2.imwrite('out/n_small.jpg',cv2.resize(n,(700,700))); cv2.imwrite('out/c_small.jpg',cv2.resize(c,(700,700)))
