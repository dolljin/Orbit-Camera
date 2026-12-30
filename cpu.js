function software(canvas){
const ctx=canvas.getContext('2d'),cache=new WeakMap()
let w,h,img,depth,pixels
function setSize(W,H){if(w===W&&h===H)return;canvas.width=w=W;canvas.height=h=H;img=ctx.createImageData(w,h);depth=new Float32Array(w*h);pixels=img.data}
function render(scene,cam){
scene.updateMatrixWorld();cam.updateMatrixWorld();depth.fill(0)
let wide=canvas.id==="overview",ortho=cam.isOrthographicCamera,f=ortho?h/(2*cam.top):h*.5/Math.tan(cam.fov*Math.PI/360),m=cam.matrixWorld.elements,p=cam.position
for(let y=0,i=0;y<h;y++){
let v=(h*.5-y)/f
for(let x=0;x<w;x++,i++){
let u=(x-w*.5)/f,t=ortho?(p.y+m[1]*u+m[5]*v)/m[9]:-p.y/(m[1]*u+m[5]*v-m[9]),l=0
if((grid.visible||floor.visible)&&t>0&&t<(ortho?20000:150)){
let a=ortho?p.x+m[0]*u+m[4]*v-m[8]*t:p.x+t*(m[0]*u+m[4]*v-m[8]),b=ortho?p.z+m[2]*u+m[6]*v-m[10]*t:p.z+t*(m[2]*u+m[6]*v-m[10])
let d=Math.min(Math.abs(a-Math.round(a)),Math.abs(b-Math.round(b)))
let line=grid.visible?Math.max(0,1-d*f/(ortho?1:t)*.87)*22:0
if(floor.visible){let shadow=0
l=(line-14-44*shadow)*(wide?1:1-Math.min(1,t/36))
depth[i]=1/t}else l=line
}
pixels[4*i]=134+l;pixels[4*i+1]=137+l;pixels[4*i+2]=140+l;pixels[4*i+3]=255
}}
let matrix=new T.Matrix4(),normal=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3()
scene.traverseVisible(o=>{
if(!o.isMesh||o===floor)return
let g=o.geometry,a=g.attributes.position,norm=g.attributes.normal,idx=g.index?.array,mat=Array.isArray(o.material)?o.material[0]:o.material
if(!a||!mat.color)return
let rgb=mat.color.clone().convertLinearToSRGB().multiplyScalar(255),src=mat.map?.image,tex
if(src&&src.width&&g.attributes.uv){
if(!cache.has(src)){try{let tmp=document.createElement('canvas');tmp.width=tmp.height=256;let c=tmp.getContext('2d');c.drawImage(src,0,0,256,256);cache.set(src,c.getImageData(0,0,256,256).data)}catch{cache.set(src,null)}}
tex=cache.get(src)}
matrix.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld);normal.getNormalMatrix(o.matrixWorld)
let data=new Float32Array(a.count*4)
for(let j=0;j<a.count;j++){
v.fromBufferAttribute(a,j).applyMatrix4(matrix)
let z=-1/v.z,k=j*4
data[k]=w*.5+v.x*f*(ortho?1:z);data[k+1]=h*.5-v.y*f*(ortho?1:z);data[k+2]=z
if(norm)n.fromBufferAttribute(norm,j).applyMatrix3(normal).normalize()
let spec=Math.max(0,n.x*.45+n.y*.8+n.z*.395)
data[k+3]=mat.isMeshBasicMaterial?1:.61+.52*spec+.085*n.y
}
for(let j=0;j<(idx?idx.length:a.count);j+=3){
let A=idx?idx[j]:j,B=idx?idx[j+1]:j+1,C=idx?idx[j+2]:j+2,i=A*4,k=B*4,l=C*4
let ax=data[i],ay=data[i+1],az=data[i+2],bx=data[k],by=data[k+1],bz=data[k+2],cx=data[l],cy=data[l+1],cz=data[l+2]
if(Math.min(az,bz,cz)<=0)continue
let det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
if(!det||det>0&&mat.side===0)continue
let x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.max(ax,bx,cx)),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.max(ay,by,cy))
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
let u=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/det,vv=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/det,r=1-u-vv
if(u<0||vv<0||r<0)continue
let z=az*u+bz*vv+cz*r,b=y*w+x
if(z<=depth[b])continue
let light=data[i+3]*u+data[k+3]*vv+data[l+3]*r,red=rgb.r,gr=rgb.g,bl=rgb.b
if(tex){let uv=g.attributes.uv,U=(uv.getX(A)*az*u+uv.getX(B)*bz*vv+uv.getX(C)*cz*r)/z,W=(uv.getY(A)*az*u+uv.getY(B)*bz*vv+uv.getY(C)*cz*r)/z
let off=4*(((U*256)&255)+256*(((mat.map.flipY?1-W:W)*256)&255));if(tex[off+3]<100)continue
red*=tex[off]/255;gr*=tex[off+1]/255;bl*=tex[off+2]/255}
depth[b]=z;pixels[4*b]=red*light;pixels[4*b+1]=gr*light;pixels[4*b+2]=bl*light
}
}
})
ctx.putImageData(img,0,0)}
return {setSize,render,shadowMap:{},cpu:true}
}
