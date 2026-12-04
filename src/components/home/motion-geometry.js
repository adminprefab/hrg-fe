import * as THREE from "three";
const clamp = p => Math.min(1, Math.max(0, p));
const ease = p => {p=clamp(p);return p*p*(3-2*p);};
const lerp = (a,b,p) => a+(b-a)*p;
let engine;
let tried = false;
  function createEngine(T) {
    const renderer = new T.WebGLRenderer({antialias:true, alpha:true});
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.domElement.addEventListener('webglcontextlost', e => {e.preventDefault(); engine=null;});
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(38,1,.06,110);
    const mat = (color,extra) => new T.MeshStandardMaterial({color,roughness:.78,...extra});
    const ground=mat(0x7c8865), gravel=mat(0xc0ab8a), plaster=mat(0xdce1d3), wood=mat(0xbd8557), woodLight=mat(0xd1a171), dark=mat(0x41534b), battens=mat(0x56695d), steel=mat(0x29342f), concrete=mat(0x9e9d90), warm=mat(0xffd695,{emissive:0xffbc65,emissiveIntensity:.55}), glass=mat(0xa7c4bd,{transparent:true,opacity:.37,roughness:.2,depthWrite:false});
    const moss=mat(0x526b50), moss2=mat(0x657950), linen=mat(0xd9c6a9);
    const boxGeo=new T.BoxGeometry();
    const box=(group,w,h,d,x,y,z,m,shadow=true)=>{
      const mesh=new T.Mesh(boxGeo,m);
      mesh.scale.set(w,h,d); mesh.position.set(x,y,z);
      mesh.castShadow=shadow && m!==glass; mesh.receiveShadow=true; group.add(mesh); return mesh;
    };
    const group=(parent=scene)=>{const value=new T.Group();parent.add(value);return value;};
    const hemisphere=new T.HemisphereLight(0xffe7cf,0x647c6f,2.1);
    scene.add(hemisphere);
    const sun=new T.DirectionalLight(0xffcf99,3.15);
    sun.position.set(-6,10,8);sun.castShadow=true;
    sun.shadow.mapSize.set(1024,1024);
    Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,far:40});sun.shadow.normalBias=.035;
    scene.add(sun);
    const fill=new T.DirectionalLight(0xc3ddff,1.1);fill.position.set(7,4,-6);scene.add(fill);
    const lot=group();box(lot,160,.22,160,0,-.145,0,ground,false);
    box(lot,12,.04,10,0,-.015,.4,gravel,false);
    for(let i=0;i<10;i++) box(lot,.64,.04,.5,-1.25,.012,3+i*.63,concrete,false);
    const shrub=new T.IcosahedronGeometry(1,1);
    for(let i=0;i<32;i++){
      const t=i*2.399963, rx=7.5+(i%4)*1.3;
      const m=new T.Mesh(shrub,i%2?moss:moss2);
      m.position.set(Math.cos(t)*rx,.43+(i%3)*.14,Math.sin(t)*rx);
      m.scale.set(.55+(i%4)*.26,.58+(i%3)*.41,.61+(i%5)*.13);m.castShadow=true;lot.add(m);
      if(i%4===0)box(lot,.12,1.8,.12,m.position.x,.8,m.position.z,wood);
    }
    for(let i=0;i<42;i++)box(lot,.31,1.15,.08,i*.32-6.55,.55,-5.4,i%4?wood:woodLight);
    const foundation=group();box(foundation,7.72,.27,5.61,0,.135,0,concrete);
    const deck=group();
    for(let i=0;i<34;i++)box(deck,.213,.135,2.15,i*.222-3.66,.15,3.78,i%4===0?woodLight:wood);
    box(deck,7.63,.12,.37,0,.063,5.02,wood);
    const panels=[];
    function panel(x,z,w,d){const g=group();g.position.set(x,0,z);panels.push({g,x,z});box(g,w,2.56,d,0,1.56,0,dark);return g;}
    panel(0,-2.68,7.54,.15);
    const left=panel(-3.7,0,.15,5.26);
    const right=panel(3.7,0,.15,5.26);
    for(let i=0;i<24;i++){const z=i*.218-2.5;box(left,.034,2.52,.032,-.086,1.56,z,battens);box(right,.034,2.52,.032,.086,1.56,z,battens);}
    const front=panel(-2.58,2.66,2.24,.16); front.children[0].material=wood;
    for(let i=0;i<14;i++) box(front,.027,2.52,.031,i*.156-1.025,1.56,.09,woodLight);
    panel(3.37,2.66,.68,.16);
    const header=group();box(header,4.8,.39,.19,.76,2.62,2.67,dark);
    const slider=group();
    for(let j=0;j<2;j++){
      const g=group(slider);g.position.set(j*2.166-.42,0,2.718-j*.06);
      box(g,2.095,2.17,.045,0,1.39,0,glass);
      for(const x of [-1.052,1.052])box(g,.068,2.2,.085,x,1.39,0,steel);
      for(const y of [.303,2.48])box(g,2.16,.061,.086,0,y,0,steel);
    }
    const roof=group();
    const cap=box(roof,7.9,.21,5.87,0,2.94,0,steel);cap.rotation.x=.025;
    box(roof,7.7,.14,5.7,0,2.78,0,wood);
    const interior=group();
    box(interior,7.34,.039,5.22,0,.285,0,woodLight);
    box(interior,7.1,2.4,.075,0,1.48,-2.57,plaster);
    box(interior,2.2,.6,.95,-1.75,.62,-1.52,linen);
    box(interior,2.21,.51,.23,-1.75,1.02,-1.9,linen);
    for(const x of [-2.74,-.76])box(interior,.21,.46,.86,x,.84,-1.51,linen);
    box(interior,1.45,.11,.68,-1.69,.72,-.45,wood);
    for(const x of [-2.28,-1.1])box(interior,.085,.42,.5,x,.48,-.45,dark);
    box(interior,2.3,.035,1.8,-1.7,.312,-.42,plaster);
    box(interior,2.02,.66,.64,2.12,.62,-2.15,wood);
    box(interior,2.08,.09,.69,2.12,.995,-2.15,plaster);
    box(interior,1,.64,.7,2.18,.61,-.37,wood);box(interior,1.12,.09,.77,2.18,.97,-.37,plaster);
    box(interior,.27,.065,.27,-1.78,2.37,-.12,warm);
    const lamp=new T.PointLight(0xffc17e,12,8);lamp.position.set(-.6,2.25,.4);interior.add(lamp);
    const lamps=group();box(lamps,.22,.29,.16,-1.6,2.04,2.79,warm);
    const cloth=new T.Mesh(new T.PlaneGeometry(7.5,5.4),new T.MeshBasicMaterial({color:0xd7dbac,transparent:true,opacity:.13,side:T.DoubleSide}));
    cloth.rotation.x=-Math.PI/2;cloth.position.y=.02;
    const outline=group();
    outline.add(cloth);
    const edges=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(7.52,2.74,5.42)),new T.LineBasicMaterial({color:0xfff5bb,transparent:true}));
    edges.position.y=1.39;outline.add(edges);
    const plan=new T.GridHelper(7.6,14,0xffe3af,0xd2cea3);plan.scale.z=.715;plan.position.y=.05;plan.material.transparent=true;plan.material.opacity=.63;outline.add(plan);
    const cable=group();box(cable,.025,5,.025,0,2.6,0,steel,false);box(cable,1.6,.055,.06,0,.16,0,steel,false);
    let lastW=0,lastH=0;
    return function render(canvas,w,h,name,p,variant=0){
      const hero=name==='hero'||name==='film', assembly=name==='assembly', pricing=name==='pricing', featured=name==='featured', virtual=name==='virtual';
      scene.background = new T.Color(hero?0xe6b994:assembly?0xb8aa97:0xcdbeab);
      scene.fog = new T.Fog(scene.background,23,58);
      ground.color.setHex(hero?0x7c8865:0x738068);
      dark.color.setHex([0x41534b,0x536858,0x3d504e,0x555452,0x4c5e48,0x6c6557,0x425d54][variant%7]);
      const mob=w/h<1.27;
      const e=ease(p);
      const reveal=hero?ease((p-.08)/.6):0;
      outline.visible=hero && reveal>.005;edges.material.opacity=reveal;cloth.material.opacity=.12*reveal;plan.material.opacity=.54*reveal;
      foundation.visible=!hero;foundation.position.y=pricing?-.35*e:0;
      deck.visible=!hero && (!assembly||p>.68);deck.position.set(0,pricing?.42*e:assembly?1.1*(1-ease((p-.68)/.23)):0,pricing?1.58*e:0);
      panels.forEach(({g,x,z},i)=>{
        const t=(p-.14-i*.094)/.29;
        g.visible=!hero&&(!assembly||t>0);
        g.position.set(x+(pricing?Math.sign(x)*1.15*e:0),assembly?3.5*(1-ease(t)):pricing?e*(1.03+i*.16):0,z+(pricing?Math.sign(z)*.94*e:0));
      });
      header.visible=slider.visible=!hero&&(!assembly||p>.55);
      header.position.set(0,pricing?1.9*e:assembly?2.4*(1-ease((p-.55)/.22)):0,pricing?1.75*e:0);
      slider.position.copy(header.position);
      const open=virtual?1:featured?ease((p-.24)/.5):0;
      slider.children[0].position.x=-.42-1.22*open;
      slider.children[1].position.x=1.746+1.27*open;
      roof.visible=!hero&&(!assembly||p>.64);
      roof.position.y=pricing?2.7*e:assembly?2.25*(1-ease((p-.64)/.3)):0;
      interior.visible=!hero&&(!assembly||p>.47);
      interior.position.y=pricing?.53*e:0;
      lamps.visible=!hero&&(!assembly||p>.85);
      lamps.position.y=header.position.y;
      cable.visible=assembly&&p>.14&&p<.72; cable.position.set(lerp(-1.8,1.8,e),lerp(4.1,2.5,e),lerp(-2.45,2.65,e));
      lamp.intensity=(assembly?ease((p-.78)/.22)*18:12);
      sun.intensity=assembly?lerp(3.2,2.05,e):3.15;
      if(virtual){
        camera.position.set(lerp(.62,.42,e),lerp(1.7,1.55,e),lerp(mob?11.2:9.1,1.17,e));
        camera.lookAt(lerp(.54,-1.54,e),lerp(1.19,1.22,e),lerp(.5,-1.74,e));
      }else if(featured){
        const angle=lerp(-1.40,1.74,e), radius=mob?15.1:12.9;
        camera.position.set(Math.sin(angle)*radius,5.7,Math.cos(angle)*radius);
        camera.lookAt(0,1.04,.15);
      }else if(hero){
        const y=lerp(4.4,8.0,e); camera.position.set(lerp(8,6.5,e),y,mob?15.5:12.8);camera.lookAt(0,.68,.1);
      }else{
        const r=mob?16.5:13.4;
        camera.position.set(lerp(r*.67,r*.54,e),pricing?lerp(6.1,7.7,e):lerp(6.2,5.65,e),r*.93);
        camera.lookAt(0,pricing?lerp(1.23,2.4,e):1.45,.3);
      }
      if(w!==lastW || h!==lastH){renderer.setSize(w,h,false);lastW=w;lastH=h;}
      camera.aspect=w/h;camera.updateProjectionMatrix();
      renderer.render(scene,camera);canvas.getContext('2d').drawImage(renderer.domElement,0,0,w,h);
    };
  }
  function drawnFallback(canvas,w,h,name,p,variant) {
    const ctx=canvas.getContext('2d'), hero=name==='hero'||name==='film', assembly=name==='assembly', pricing=name==='pricing', virtual=name==='virtual', featured=name==='featured';
    const scale=Math.min(w/720,h/440), x=w*.51,y=h*.57;
    const sky=ctx.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#dab597');sky.addColorStop(.61,'#eed6b4');sky.addColorStop(.62,'#829078');sky.addColorStop(1,'#576b58');
    ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    const iso=(a,b,c)=>[x+scale*(a-c)*40,y+scale*((a+c)*20-b*44)];
    const poly=(pts,color,stroke)=>{ctx.beginPath();pts.forEach((point,i)=>{const q=iso(...point);i?ctx.lineTo(...q):ctx.moveTo(...q);});ctx.closePath();if(color){ctx.fillStyle=color;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4*scale;ctx.stroke();}};
    const block=(a,b,c,d,e,f,colors)=>{poly([[a,b,f],[d,b,f],[d,e,f],[a,e,f]],colors[0]);poly([[d,b,c],[d,b,f],[d,e,f],[d,e,c]],colors[1]);poly([[a,e,c],[d,e,c],[d,e,f],[a,e,f]],colors[2]);};
    for(let i=0;i<24;i++){
      const bx=(i*137)%w,by=h*.63+(i%7)*3*scale;
      ctx.fillStyle=i%3?'#63785f':'#718164';ctx.beginPath();ctx.ellipse(bx,by,10*scale+(i%5)*4*scale,9*scale+(i%4)*4*scale,0,0,Math.PI*2);ctx.fill();
    }
    if(virtual&&p>.53){
      const v=ease((p-.53)/.47), g=(index)=>w*(index);
      ctx.fillStyle='#e3d0b3';ctx.fillRect(g(.12),h*.16,g(.76),h*.62);
      ctx.fillStyle='#bf936b';ctx.fillRect(g(.12),h*.61,g(.76),h*.18);
      ctx.fillStyle='#525e52';ctx.fillRect(g(.23),h*.24,g(.28),h*.30);
      ctx.fillStyle='#bccabe';ctx.fillRect(g(.24),h*.26,g(.26),h*.25);
      ctx.fillStyle='#d9bf99';ctx.fillRect(g(.25)-v*15,h*.53,g(.27),h*.16);
      ctx.fillStyle='#9c6e50';ctx.fillRect(g(.62),h*.48,g(.17),h*.21);
      return;
    }
    const slab=[[-3.4,0,-2.4],[3.4,0,-2.4],[3.4,0,2.7],[-3.4,0,2.7]];
    if(hero){
      poly(slab,'#d6bd8c','#f0dba9');
      if(p>.05) for(const q of [slab.map(([a,,c])=>[a,2.65,c]),[slab[0],slab[1],[3.4,2.65,-2.4],[-3.4,2.65,-2.4]],[slab[1],slab[2],[3.4,2.65,2.7],[3.4,2.65,-2.4]],[slab[2],slab[3],[-3.4,2.65,2.7],[3.4,2.65,2.7]]])poly(q,null,'#fff3c5');
      return;
    }
    block(-3.55,-.2,-2.55,3.55,.1,2.65,['#9d9989','#7a776c','#beb5a2']);
    if(!assembly||p>.68)block(-3.5,-.04,2.65,3.5,.11,4.1+(pricing?p:0),['#a87952','#836749','#bf9368']);
    if(assembly&&p<.17)return;
    const shift=pricing?p*1.0:assembly?2.5*(1-ease((p-.17)/.45)):0;
    block(-3.4,.12+shift,-2.45,3.4,2.55+shift,2.52,[[ '#566b5f','#687761','#515b57','#7e6a57'][variant%4],'#344e45','#a99781']);
    const zp=2.54; const opening=featured?ease((p-.22)/.55):0;
    poly([[-2.68,.23+shift,zp],[.63-opening*.8,.23+shift,zp],[.63-opening*.8,2.27+shift,zp],[-2.68,2.27+shift,zp]],'#b8beb0','#223f34');
    poly([[.72,.23+shift,zp],[3.1,.23+shift,zp],[3.1,2.27+shift,zp],[.72,2.27+shift,zp]],'#b5865d','#223f34');
    if(!assembly||p>.62){const r=pricing?p*2.8:assembly?1.4*(1-ease((p-.62)/.36)):0;block(-3.54,2.56+r,-2.56,3.54,2.77+r,2.66,['#566758','#354a41','#30443a']);}
  }

  function prep(canvas, el, ratio=1){
    const rect=el.getBoundingClientRect();
    const d=Math.min(1.6,devicePixelRatio||1,1450/Math.max(1,rect.width))*ratio;
    const w=Math.max(2,Math.round(rect.width*d)),h=Math.max(2,Math.round(rect.height*d));
    if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
    return [w,h];
  }

export function drawPrefab(canvas, frame, scene, progress) {
  const [w,h]=prep(canvas,frame);
  if (!tried) {
    tried=true;
    try { engine=createEngine(THREE); } catch { engine=null; }
  }
  if(engine){try { engine(canvas,w,h,scene,progress); return; } catch { engine=null; }}
  drawnFallback(canvas,w,h,scene,progress,0);
}
