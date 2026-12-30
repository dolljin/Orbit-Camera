function buildSimulation(T,scene){
const root=new T.Mesh(new T.BoxGeometry(2,2,2),new T.MeshStandardMaterial({color:0xc6c9cd,roughness:.72}))
root.position.y=1
root.castShadow=root.receiveShadow=true
scene.add(root)
const shot=(at,p,f)=>({at,c:{p,t:[0,1,0],r:0,f}})
const shots=[shot(0,[4,3.6,5.5],36),shot(4,[.2,2.2,6.4],36),shot(7,[-3.6,3,5],38),shot(10,[-5,4,2.5],36)]
return {demo:true,root,initialCamera:shots[0].c,shots,bounds:[[-1,0,-1],[1,2,1],[-1,2,1],[1,0,-1]],update(){}}
}
