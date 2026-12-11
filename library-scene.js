import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

(() => {
  const host = document.querySelector(".cinematic-library");
  const canvas = document.querySelector("#librarySceneCanvas");
  if (!host || !canvas || !window.WebGLRenderingContext) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 760px)").matches;
  let renderer, scene, camera, frame = 0, clock, resizeObserver, catRoot, orbLight, flameLights = [];
  const movers = [];
  const material = (color, roughness=0.7, metalness=0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const wood = material("#3a1b0e", .42), woodLight = material("#70401e", .38), trim = material("#b17a3d", .34, .55);
  const leather = ["#381b16","#4b2417","#241b2a","#24302d","#5a2b16","#302019"].map(c=>material(c,.48));
  const gold = material("#c7954e",.28,.72), pageMat = material("#b99a6d",.82), black = material("#08090b",.92);
  const sphere = (r, mat, w=24,h=16) => new THREE.Mesh(new THREE.SphereGeometry(r,w,h),mat);
  const box = (x,y,z, sx,sy,sz, mat, parent=scene) => { const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat);m.position.set(x,y,z);parent.add(m);return m; };
  const point = (x,y,z,color,intensity,distance) => {const l=new THREE.PointLight(color,intensity,distance,2);l.position.set(x,y,z);scene.add(l);return l;};

  function makeWoodTexture() {
    const c=document.createElement("canvas");c.width=512;c.height=512;const g=c.getContext("2d");
    g.fillStyle="#28130b";g.fillRect(0,0,512,512);
    for(let i=0;i<170;i++){const y=Math.random()*512;g.strokeStyle=i%3?"rgba(190,117,53,.07)":"rgba(0,0,0,.18)";g.lineWidth=Math.random()*3+1;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(120,y-14,330,y+18,512,y-8);g.stroke();}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t;
  }
  function makeBook(x,y,z,w,h,d,index,parent=scene) {
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),leather[index%leather.length]);m.position.set(x,y,z);parent.add(m);
    const spine=new THREE.Mesh(new THREE.BoxGeometry(w*.92,h*.92,.012),leather[index%leather.length]);spine.position.set(x,y,z+d/2+.007);parent.add(spine);
    for(const yy of [-.36,.34]){const band=box(x,y+yy*h,z+d/2+.017,w*.88,.018,.012,gold,parent);band.castShadow=true;}
    const title=box(x,y,z+d/2+.018,w*.42,.012,.012,trim,parent);title.position.y=y;return m;
  }
  function buildRoom() {
    const wall=material("#1b0d09",.92), floorMat=material("#120a07",.36);
    const wallTex=makeWoodTexture();wood.map=wallTex;wood.needsUpdate=true;
    box(0,3.1,-4,12,.2,8,wall);
    box(0,6.2,-.1,12,.22,8,wood);
    const floor=box(0,-.05,0,13,.12,13,floorMat);floor.receiveShadow=true;
    // Deep walnut wall panels and gilded mouldings
    for(let x=-5.7;x<=5.71;x+=1.9){box(x,3.1,-3.82,.075,5.8,.12,trim);box(x+.88,.35,-3.82,1.62,.08,.12,woodLight);}
    for(let y=1.2;y<5.8;y+=1.42)box(0,y,-3.78,11.5,.055,.1,trim);
    // Grand rear bookcases. Books are instanced to keep the iPhone draw-call budget low.
    const shelfBookGeo=new THREE.BoxGeometry(1,1,1);
    const shelfBandGeo=new THREE.BoxGeometry(1,1,1);
    const shelfBookMeshes=leather.map(mat=>{const mesh=new THREE.InstancedMesh(shelfBookGeo,mat,160);mesh.castShadow=true;scene.add(mesh);return mesh;});
    const shelfBandMeshes=leather.map(()=>{const mesh=new THREE.InstancedMesh(shelfBandGeo,gold,320);scene.add(mesh);return mesh;});
    const bookCounts=new Array(leather.length).fill(0),bandCounts=new Array(leather.length).fill(0);
    const dummy=new THREE.Object3D();
    for(let x=-5.25;x<=5.26;x+=2.1){
      box(x,3.25,-3.48,.13,5.8,.42,woodLight);
      box(x,6.1,-3.48,2.12,.16,.62,trim);
      for(let y=1.12;y<=5.35;y+=1.08){
        box(x,y,-3.42,2.05,.13,.62,woodLight);
        box(x,y+.095,-3.1,2.0,.028,.12,trim);
        for(let j=0;j<5;j++){
          const idx=((j+Math.round(y*2)+Math.round(x))%leather.length+leather.length)%leather.length;
          const w=.16+((j*7+Math.round(x*10))%4)*.018, h=.68+((j*3+Math.round(y*10))%5)*.055;
          const px=x-.78+j*.38, py=y+.13+h/2, pz=-3.48;
          dummy.position.set(px,py,pz);dummy.rotation.set(0,0,((j%3)-1)*.018);dummy.scale.set(w,h,.35);dummy.updateMatrix();
          shelfBookMeshes[idx].setMatrixAt(bookCounts[idx]++,dummy.matrix);
          for(const off of [-.34,.33]){
            dummy.position.set(px,py+off*h,pz+.184);dummy.rotation.set(0,0,0);dummy.scale.set(w*.88,.018,.012);dummy.updateMatrix();
            shelfBandMeshes[idx].setMatrixAt(bandCounts[idx]++,dummy.matrix);
          }
        }
      }
    }
    shelfBookMeshes.forEach((m,i)=>{m.count=bookCounts[i];m.instanceMatrix.needsUpdate=true;});
    shelfBandMeshes.forEach((m,i)=>{m.count=bandCounts[i];m.instanceMatrix.needsUpdate=true;});
    // Arched moon window, deep blue glass and mullions
    const wx=-2.7, wz=-3.18;
    const glass=new THREE.Mesh(new THREE.PlaneGeometry(2.05,3.25),new THREE.MeshBasicMaterial({color:"#18243b"}));glass.position.set(wx,3.85,wz);scene.add(glass);
    const arch=new THREE.Mesh(new THREE.TorusGeometry(1.025,.075,12,48,Math.PI),trim);arch.position.set(wx,5.47,wz);arch.rotation.z=Math.PI;scene.add(arch);
    box(wx-1.02,3.85,wz,.14,3.3,.18,woodLight);box(wx+1.02,3.85,wz,.14,3.3,.18,woodLight);box(wx,2.22,wz,2.12,.14,.2,woodLight);
    box(wx,3.9,wz+.04,.055,3.25,.1,trim);box(wx,3.65,wz+.04,2.0,.055,.1,trim);box(wx,4.6,wz+.04,2.0,.055,.1,trim);
    const moon=sphere(.36,new THREE.MeshBasicMaterial({color:"#f4e6c9"}),32,24);moon.position.set(wx-.42,4.95,wz+.06);scene.add(moon);
    const moonGlow=point(wx-.42,4.95,-2.8,"#9eb9ff",5,7);movers.push({type:"light",object:moonGlow,base:5,phase:1.1});
    // Side shelves
    for(const side of [-1,1]){
      const x=side*5.7;
      box(x,3.1,-.4,.28,6.2,7.2,wood);
      for(let z=-3.3;z<3.1;z+=1.25)box(x-side*.18,3.1,z,.22,5.9,.34,woodLight);
      for(let y=1.05;y<5.9;y+=1.08)box(x-side*.18,y,0,.28,6.4,.4,trim);
    }
    // Antique desk, broad polished surface and carved front
    const deskTop=box(0,.98,1.15,10,.24,4.2,woodLight);deskTop.castShadow=true;deskTop.receiveShadow=true;
    box(0,.83,1.12,9.7,.08,4.05,trim);
    box(0,.56,2.95,8.4,.7,.24,wood);
    box(0,.93,3.08,8.5,.07,.08,gold);
    for(const x of [-4.5,4.5])for(const z of [-.55,2.75])box(x,.43,z,.24,.88,.24,woodLight);
    // Aged gold edge lines
    for(const z of [-.94,3.24])box(0,1.105,z,9.9,.025,.035,gold);
    // Large stacked leather books
    makeBook(-.45,1.2,1.2,2.8,.34,1.9,0);
    makeBook(-.28,1.52,1.16,2.45,.32,1.72,1);
    makeBook(-.36,1.82,1.12,2.15,.28,1.55,2);
    // Book page edges
    for(let i=0;i<3;i++)box(.95,1.2+i*.31,2.18-i*.03,.045,.22-i*.02,1.42-i*.12,pageMat);
    // Candle holders and candles
    function candle(x,y,z,scale=1){
      const holder=sphere(.19*scale,gold,18,10);holder.scale.y=.32;holder.position.set(x,y+.08*scale,z);scene.add(holder);
      const stem=box(x,y+.24*scale,z,.075*scale,.34*scale,.075*scale,gold);
      const wax=new THREE.Mesh(new THREE.CylinderGeometry(.09*scale,.105*scale,.56*scale,16),material("#d8c39c",.9));wax.position.set(x,y+.65*scale,z);scene.add(wax);
      const flame=new THREE.Mesh(new THREE.SphereGeometry(.055*scale,12,10),new THREE.MeshBasicMaterial({color:"#ffb348"}));flame.scale.set(.75,1.7,.75);flame.position.set(x,y+.99*scale,z);scene.add(flame);
      const light=point(x,y+1.05*scale,z,"#ff9a35",4*scale,4.5);flameLights.push(light);movers.push({type:"flame",object:flame,phase:Math.random()*6});
    }
    candle(-4.1,1.12,.45,1.05);candle(1.75,1.12,.3,.78);candle(4.5,1.12,.55,.95);
    // Lantern hanging above the desk
    const chain=box(1.8,5.25,-.1,.035,1.2,.035,gold);
    const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.23,.31,.55,12,1,true),new THREE.MeshStandardMaterial({color:"#6a3a17",metalness:.7,roughness:.28,side:THREE.DoubleSide}));lamp.position.set(1.8,4.75,-.1);scene.add(lamp);
    const lampGlow=sphere(.13,new THREE.MeshBasicMaterial({color:"#ffb54f"}));lampGlow.position.set(1.8,4.75,-.1);scene.add(lampGlow);point(1.8,4.7,-.1,"#ff9b35",14,8);
    // Orbital armillary detail at right
    const armillary=new THREE.Group();armillary.position.set(4.35,2.4,-1.65);scene.add(armillary);
    for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.8+i*.11,.022,8,64),gold);ring.rotation.set(i*.8,.3+i*.5,i*.35);armillary.add(ring);}
    const core=sphere(.23,new THREE.MeshStandardMaterial({color:"#d79b4e",metalness:.82,roughness:.22,emissive:"#4a250a"}));armillary.add(core);movers.push({type:"armillary",object:armillary});
    // Crystal orb on a small brass stand
    const orbBase=new THREE.Mesh(new THREE.CylinderGeometry(.42,.58,.22,32),gold);orbBase.position.set(3.35,1.23,.45);scene.add(orbBase);
    const orb=sphere(.49,new THREE.MeshPhysicalMaterial({color:"#9e57ff",emissive:"#4b0d9c",emissiveIntensity:1.6,roughness:.08,metalness:.18,transparent:true,opacity:.78,transmission:.24,thickness:.7,clearcoat:1}));orb.position.set(3.35,1.83,.45);scene.add(orb);movers.push({type:"orb",object:orb});
    const aura=sphere(.68,new THREE.MeshBasicMaterial({color:"#a64dff",transparent:true,opacity:.16,side:THREE.BackSide}));aura.position.copy(orb.position);scene.add(aura);movers.push({type:"aura",object:aura});
    orbLight=point(3.35,1.85,.45,"#a34bff",11,6);
    // Floating dust
    const count=small?240:520, positions=new Float32Array(count*3), speeds=new Float32Array(count);
    for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*11;positions[i*3+1]=Math.random()*5.7+.25;positions[i*3+2]=(Math.random()-.5)*7-1; speeds[i]=.15+Math.random()*.5;}
    const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:"#f6d39a",size:small ? 0.025 : 0.032,transparent:true,opacity:.68,depthWrite:false}));scene.add(dust);movers.push({type:"dust",object:dust,positions,speeds});
  }
  function makeFallbackCat(){
    const g=new THREE.Group();g.name="Sleeping black cat fallback";g.position.y=-.3;
    const coat=new THREE.MeshStandardMaterial({color:"#07080a",roughness:.94});
    const body=sphere(.57,coat,32,20);body.scale.set(1.22,.62,.82);body.position.set(0,.08,0);g.add(body);
    const head=sphere(.36,coat,28,18);head.position.set(-.45,.26,.28);g.add(head);
    for(const s of [-1,1]){const ear=new THREE.Mesh(new THREE.ConeGeometry(.12,.28,4),coat);ear.position.set(-.58,.53,.2+s*.2);ear.rotation.z=-.2;g.add(ear);}
    const tailCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(.45,.05,-.12),new THREE.Vector3(.85,.02,-.1),new THREE.Vector3(.95,.22,.04),new THREE.Vector3(.7,.32,.16)]);
    const tail=new THREE.Mesh(new THREE.TubeGeometry(tailCurve,32,.085,10,false),coat);g.add(tail);
    for(const s of [-1,1]){const paw=sphere(.2,coat,16,10);paw.scale.set(1,.45,.7);paw.position.set(-.12,.02,.5+s*.18);g.add(paw);}
    const eyes=new THREE.Mesh(new THREE.TorusGeometry(.065,.012,6,18,Math.PI),material("#8b725b"));eyes.position.set(-.47,.2,.59);eyes.rotation.x=Math.PI/2;g.add(eyes);
    return g;
  }
  async function loadCat(){
    catRoot=new THREE.Group();catRoot.position.set(-.2,2.53,1.35);catRoot.rotation.y=-.2;scene.add(catRoot);
    try{
      const gltf=await new GLTFLoader().loadAsync("/.netlify/functions/library-asset?asset=sleeping-cat");
      const model=gltf.scene;const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
      model.position.sub(center);const factor=1.55/Math.max(size.x,size.y,size.z);model.scale.setScalar(factor);
      model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const mats=Array.isArray(o.material)?o.material:[o.material];for(const mat of mats){if(!mat)continue;if(!/pink|nose|pinna/i.test(o.name||""))mat.color?.set("#08090b");mat.roughness=Math.max(.72,mat.roughness||.8);}}});
      catRoot.add(model);catRoot.userData.loadedExternal=true;
      window.__shoshoLibraryScene.catAsset="loaded";
      if(reduced)renderer.render(scene,camera);if(window.__shoshoLibraryScene){window.__shoshoLibraryScene.renderCalls=renderer.info.render.calls;window.__shoshoLibraryScene.triangles=renderer.info.render.triangles;}
    }catch(error){catRoot.add(makeFallbackCat());window.__shoshoLibraryScene.catAsset="fallback";window.__shoshoLibraryScene.catError=String(error?.message||error);
      if(reduced)renderer.render(scene,camera);if(window.__shoshoLibraryScene){window.__shoshoLibraryScene.renderCalls=renderer.info.render.calls;window.__shoshoLibraryScene.triangles=renderer.info.render.triangles;}}
  }
  function init(){
    try{
      renderer=new THREE.WebGLRenderer({canvas,antialias:!small,alpha:false,powerPreference:"high-performance"});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,small?1.35:1.7));
      renderer.setSize(host.clientWidth,host.clientHeight,false);
      renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
      scene=new THREE.Scene();scene.background=new THREE.Color("#100805");scene.fog=new THREE.FogExp2("#100805",.026);
      camera=new THREE.PerspectiveCamera(small?72:39,host.clientWidth/host.clientHeight,.1,80);
      camera.position.set(.1,small?2.8:2.85,small?7.8:9.6);camera.lookAt(0,2.05,-1.15);
      scene.add(new THREE.HemisphereLight("#b6b6d0","#28130a",1.15));
      const warm=new THREE.DirectionalLight("#ffcf91",2.1);warm.position.set(-3,7,5);warm.castShadow=true;warm.shadow.mapSize.set(small?512:1024,small?512:1024);scene.add(warm);
      const back=new THREE.PointLight("#b7c9ff",3.2,16);back.position.set(-3,4.8,-2.8);scene.add(back);
      point(0,3.2,3.5,"#d77b35",2.8,8);
      buildRoom();clock=new THREE.Clock();
      window.__shoshoLibraryScene={ready:true,renderer:"three.js",catAsset:"loading",assetUrl:"/.netlify/functions/library-asset?asset=sleeping-cat",animated:true};
      loadCat();
      host.classList.add("library-scene-ready");
      const resize=()=>{if(!renderer)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
      resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);
      document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(frame);}else if(!reduced)animate();});
      const animate=()=>{
        frame=requestAnimationFrame(animate);const t=clock.getElapsedTime();
        if(!reduced){camera.position.x=Math.sin(t*.12)*.12;camera.position.y=2.85+Math.sin(t*.17)*.045;camera.lookAt(Math.sin(t*.09)*.1,2.02,-1.15);}
        for(const m of movers){
          if(m.type==="orb"){m.object.scale.setScalar(1+Math.sin(t*1.8)*.035);}
          if(m.type==="aura"){m.object.scale.setScalar(1.02+Math.sin(t*1.4)*.12);m.object.material.opacity=.12+Math.sin(t*1.4)*.06;}
          if(m.type==="armillary")m.object.rotation.y=t*.09;
          if(m.type==="flame"){m.object.scale.x=.8+Math.sin(t*7+m.phase)*.12;m.object.scale.y=1.5+Math.sin(t*9+m.phase)*.3;}
          if(m.type==="light")m.object.intensity=m.base+Math.sin(t*1.6+m.phase)*.65;
          if(m.type==="dust"){const a=m.object.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+m.speeds[i]*.006;if(y>6)y=.2;a.setY(i,y);}a.needsUpdate=true;}
        }
        if(orbLight)orbLight.intensity=10+Math.sin(t*1.5)*2.2;
        flameLights.forEach((l,i)=>l.intensity=3.6+Math.sin(t*8+i*2)*.65);
        if(catRoot&&catRoot.children.length)catRoot.scale.y=1+Math.sin(t*1.4)*.008;
        renderer.render(scene,camera);if(window.__shoshoLibraryScene){window.__shoshoLibraryScene.renderCalls=renderer.info.render.calls;window.__shoshoLibraryScene.triangles=renderer.info.render.triangles;}
      };
      if(!reduced)animate();else renderer.render(scene,camera);if(window.__shoshoLibraryScene){window.__shoshoLibraryScene.renderCalls=renderer.info.render.calls;window.__shoshoLibraryScene.triangles=renderer.info.render.triangles;}
      window.__shoshoLibraryScene.rendered=true;
    }catch(error){
      window.__shoshoLibraryScene={ready:false,error:String(error?.message||error)};
      host.classList.add("library-scene-fallback");
      console.error("Shosho 3D library failed",error);
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
