import numpy as np,json,sys,cv2,base64,subprocess
k=sys.argv[1];z=np.load(f'g/{k}_bound.npz');W=z['W'];I=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,I,1);w[w<.004]=0;w/=w.sum(1)[:,None]
open(f'g/{k}.bin','wb').write(b''.join(np.asarray(a,np.float32).tobytes() for a in(z['P'],z['N'],z['U'],w,I,z['ao'],z['T'],z['tint'])))
json.dump(dict(n=len(W),t=len(z['T'])),open(f'g/{k}_hdr.json','w'))
tot=0
foe=k in('stalker','ripper','brute','thrall')
for s,q in(('c',86 if foe else 88),('r',82),('n',88)):
  im=cv2.imread(f'g/{k}_{s}.png')
  if foe and s!='c': im=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_AREA)
  j=cv2.imencode('.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,q,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444 if s!='c' else cv2.IMWRITE_JPEG_SAMPLING_FACTOR_420])[1].tobytes();tot+=len(j)
  n={'c':'c','r':'h','n':'n'}[s];open(f'repo/game/assets/actors/tex_{k}_{n}.js','w').write(f'ACTOR("tex_{k}_{n}",null,"{base64.b64encode(j).decode()}")\n');print(k,s,len(j)//1024,'KB')
print(subprocess.run(['node','pack.mjs',k],capture_output=True,text=True))
