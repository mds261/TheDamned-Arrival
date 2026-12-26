"""python pack.py <build dir> <game assets dir>: turns the built actors into script files that also load from file://"""
import sys, base64, json, glob, os, cv2
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
b64 = lambda b: base64.b64encode(b).decode()
for f in glob.glob(os.path.join(src, '*.json')):
    n = os.path.basename(f)[:-5]
    with open(os.path.join(out, n + '.js'), 'w', newline='\n') as o: o.write('ACTOR(%s,%s,"%s")\n' % (json.dumps(n), open(f).read(), b64(open(f[:-5] + '.bin', 'rb').read())))
for f in glob.glob(os.path.join(src, '*.ppm')):
    n = os.path.basename(f)[:-4]; im = cv2.imread(f)
    ok, j = cv2.imencode('.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 84])
    with open(os.path.join(out, 'tex_' + n + '.js'), 'w', newline='\n') as o: o.write('ACTOR(%s,null,"%s")\n' % (json.dumps('tex_' + n), b64(j.tobytes())))
    print(n, im.shape, len(j) // 1024, 'KB')
