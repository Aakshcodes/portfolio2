import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const hero=document.querySelector('.hero')
async function start(){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 const {scene:asset}=await new GLTFLoader().loadAsync('assets/dame.glb')
 const model=asset.getObjectByName("Bottle_Root")
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.01,100)
 scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),0,.1,100,{size:64}).texture
 const box=new T.Box3().setFromObject(model), pivot=new T.Group()
 model.position.sub(box.getCenter(new T.Vector3()))
 pivot.add(model)
 pivot.scale.setScalar(2/box.getSize(new T.Vector3()).y)
 scene.add(pivot)
 camera.position.z=4.4
 const view=renderer.domElement
 view.className='bottle'
 view.tabIndex=0
 view.setAttribute('aria-label','VAITY / DAME perfume. Drag or use arrow keys to rotate.')
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.25))
 hero.append(view)
 function draw(){renderer.render(scene,camera)}
 new ResizeObserver(()=>{
 camera.aspect=view.clientWidth/view.clientHeight
 camera.updateProjectionMatrix()
 renderer.setSize(view.clientWidth,view.clientHeight,false)
 draw()
 hero.classList.add('loaded')
 }).observe(view)
 view.onpointerdown=e=>view.setPointerCapture(e.pointerId)
 view.onpointermove=e=>{
 if(view.hasPointerCapture(e.pointerId)){pivot.rotation.y+=e.movementX*.018;draw()}
 }
 view.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pivot.rotation.y+=e.key==='ArrowLeft'?-.3:.3;draw()}
 }
}
start().catch(error=>console.warn(error) || hero.querySelector('.bottle')?.remove())
