# pixel.py <out>: shrinks the big sheet to real pixels, limits the colours, and adds the dark outline.
import sys, json, numpy as np
from PIL import Image
out=sys.argv[1]; colours=int(sys.argv[2]) if len(sys.argv)>2 else 96
meta=json.load(open(out+'.json')); K=meta['K']
a=np.asarray(Image.open(out+'.big.png').convert('RGBA')).astype(float)/255
h,w=a.shape[0]//K,a.shape[1]//K; a=a[:h*K,:w*K].reshape(h,K,w,K,4)
al=a[...,3].mean((1,3)); rgb=(a[...,:3]*a[...,3:]).sum((1,3))/np.maximum(a[...,3].sum((1,3)),1e-6)[...,None]
solid=al>=.5
# Sharper than an average: thin dark lines must stay dark.
bayer=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.47
d=np.tile(bayer,(h//4+1,w//4+1))[:h,:w,None]*.026
rgb=np.clip((rgb-.5)*1.06+.5+d,0,1)
flat=Image.fromarray((np.where(solid[...,None],rgb,0)*255).astype('uint8'))
pal=Image.fromarray((rgb[solid]*255).astype('uint8').reshape(-1,1,3)).quantize(colours,method=Image.Quantize.MEDIANCUT,kmeans=2)
q=np.asarray(flat.quantize(palette=pal,dither=Image.Dither.NONE).convert('RGB')).copy()
o=np.dstack([q,np.where(solid,255,0).astype('uint8')])
for f in meta['frames']:
    if not f['line']: continue
    s=np.s_[f['y']:f['y']+f['h'],f['x']:f['x']+f['w']]; m=np.pad(solid[s],1); c=o[s]
    near=(m[:-2,1:-1]|m[2:,1:-1]|m[1:-1,:-2]|m[1:-1,2:])&~m[1:-1,1:-1]; c[near]=(42,15,43,255)
full=Image.fromarray(o,'RGBA'); parts=[]
for f in meta['frames']:
    im=full.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])); b=im.getbbox(); parts.append((f['name'],im.crop(b),b[0]-f['ox'],b[1]-f['oy']))
W=int(sys.argv[3]) if len(sys.argv)>3 else 512; x=y=row=0; atlas={}; pos=[]
for i in sorted(range(len(parts)),key=lambda i:-parts[i][1].height):
    n,im,dx,dy=parts[i]
    if x+im.width>W: x=0; y+=row; row=0
    pos.append((im,x,y)); atlas[n]=[x,y,im.width,im.height,dx,dy]; x+=im.width; row=max(row,im.height)
sheet=Image.new('RGBA',(W,y+row),(0,0,0,0))
for im,x,y in pos: sheet.paste(im,(x,y))
# One palette with a see-through colour keeps the file small.
arr=np.asarray(sheet); cols=np.unique(arr[arr[...,3]>0][:,:3],axis=0); lut={tuple(c):i+1 for i,c in enumerate(cols)}
idx=np.zeros(arr.shape[:2],'uint8'); ys,xs=np.nonzero(arr[...,3])
idx[ys,xs]=[lut[tuple(arr[y,x,:3])] for y,x in zip(ys,xs)]
im=Image.fromarray(idx,'P'); im.putpalette([0,0,0]+[int(v) for c in cols for v in c]); im.save(out+'.png',transparency=0,optimize=True)
json.dump(atlas,open(out+'.atlas.json','w'),separators=(',',':')); print(out.split('/')[-1],sheet.size,len(cols),'colours')
