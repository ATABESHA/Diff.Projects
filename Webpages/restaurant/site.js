/* ============ FILL THIS IN ============
   Anything left as '' stays hidden on the page.
   whatsapp: digits only, with country code. When it is set, the booking form opens WhatsApp with the request written out. */
const CAFE={
 address:{ka:'',en:''},
 mapUrl:'',
 phone:'+995 558 46 48 41', // from the exhibition poster
 whatsapp:'',
 hours:{ka:'',en:''},   // use \n for a new line
 // the map shows this place; replace it with the street address once you have it
 mapQuery:'Glitsinia cafe, Baghdati, Georgia',
 // full links to the café's accounts; each one that is filled in shows its logo in the footer and on Contact
 instagram:'https://www.instagram.com/cafe.glitsinia/',
 facebook:'',
 tiktok:'',
 youtube:'',
 telegram:'',
 tripadvisor:'',
 googleMaps:''   // the café's Google Maps page; when empty the logo opens a search for mapQuery
};
/* Dated events. Each one shows in the Events section until its day has passed. Example:
 {date:'2027-01-16',time:'18:00',ka:'ჭადრაკის ჩემპიონატი',en:'Chess championship'}, */
const EVENTS=[
];
/* Kinds of events, shown as swipeable cards on the Events page; a tap opens the longer description. */
const EVENT_KINDS=[
 {id:'karaoke',video:'video/evening.mp4',pic:'video/evening.jpg',alt:'Music, dancing and long tables in the café garden',
  when:['ყოველ პარასკევს, საღამოს','Every Friday evening'],t:['კარაოკე','Karaoke'],
  s:['აირჩიეთ სიმღერა და აიღეთ მიკროფონი.','Pick a song and take the microphone.'],
  l:['ყოველ პარასკევს საღამოს ბაღი სცენად იქცევა. აირჩიეთ სიმღერა და იმღერეთ მეგობრებთან ერთად, ან უბრალოდ მოუსმინეთ ვახშმის დროს.\nპარასკევობით მაგიდები სწრაფად ივსება, ამიტომ წინასწარ დაჯავშნეთ. ხანდახან პროგრამა იცვლება — მოსვლამდე დაგვირეკეთ.',
     'Every Friday evening the garden becomes a stage. Pick a song and sing with your friends, or just listen over dinner.\nTables fill up fast on Fridays, so book ahead. The programme sometimes changes, so call us before you come.'],book:{for:'friday'}},
 {id:'exhibitions',pic:'events/exhibition.webp',alt:'Poster: photo exhibition by students of Giorgi Tsaava’s photo school, 27 June, 17:00, free entry',
  when:['თარიღებს Instagram-ზე ვაცხადებთ','Dates on our Instagram'],t:['გამოფენები','Exhibitions'],
  s:['მხატვრები და ფოტოგრაფები ჩვენს კედლებზე.','Painters and photographers on our walls.'],
  l:['მხატვრები და ფოტოგრაფები ნამუშევრებს ჩვენს დარბაზში და ბაღში გამოფენენ. აქ გაიმართა გიორგი ცაავას ფოტოსკოლის სტუდენტების გამოფენაც.\nთუ გსურთ თქვენი ნამუშევრების გამოფენა, მოგვწერეთ.',
     'Painters and photographers show their work in our rooms and garden. Students of Giorgi Tsaava’s photo school held their exhibition here.\nIf you would like to show your own work, write to us.']},
 {id:'concerts',pic:'real/terrace.webp',alt:'Garden terrace with string lights, birdhouses and tall plants',
  when:['თბილ საღამოებს','On warm evenings'],t:['კონცერტები','Concerts'],
  s:['ცოცხალი მუსიკა ბაღის სცენაზე.','Live music on the garden stage.'],
  l:['თბილ საღამოებს ბაღის სცენაზე ცოცხალი მუსიკა ჟღერს. კონცერტების თარიღებს Instagram-ზე ვაცხადებთ.\nკონცერტის საღამოს მაგიდა წინასწარ დაჯავშნეთ.',
     'On warm evenings there is live music on the garden stage. We announce concert dates on Instagram.\nBook a table ahead for a concert night.']},
 {id:'chess',pic:'events/chess.svg',alt:'Chess board with a knight',
  when:['თარიღებს Instagram-ზე ვაცხადებთ','Dates on our Instagram'],t:['ჭადრაკი','Chess'],
  s:['ჭადრაკის ჩემპიონატები კაფის მაგიდებთან.','Chess championships at the café tables.'],
  l:['კაფის მაგიდებთან ჭადრაკის ჩემპიონატებს ვმასპინძლობთ. მოდით სათამაშოდ ან უბრალოდ საყურებლად.\nშემდეგი ტურნირის შესახებ გვკითხეთ.',
     'We host chess championships at the café tables. Come to play, or just to watch.\nAsk us about the next tournament.']},
 {id:'children',pic:'events/children.webp',alt:'Drawing of children around a library table with books and ribbons',
  when:['ბიბლიოთეკაში','In the library'],t:['ბავშვებისთვის','For children'],
  s:['წიგნები და ხელსაქმე ბიბლიოთეკაში.','Books and crafts in the library.'],
  l:['ბიბლიოთეკაში ბავშვებისთვის წიგნები და ხელსაქმეა.\nშემდეგი შეხვედრის შესახებ გვკითხეთ.',
     'Books and crafts for children in our library.\nAsk us when the next afternoon is.'],book:{seat:'library'}}
];

/* menu: [ka, en, price (null = ask), picture in dishes/, ka description, en description] */
const menu=[
 {ka:'ცომეული და პიცა',en:'Bakery & pizza',items:[
  ['აჭარული ხაჭაპური','Adjarian khachapuri',18,'adjaruli','ნავის ფორმის ხაჭაპური კვერცხის გულით და კარაქით.','Boat-shaped cheese bread with egg yolk and butter.'],
  ['იმერული ხაჭაპური','Imeretian khachapuri',18,'imeruli','მრგვალი ხაჭაპური იმერული ყველით.','Round bread filled with Imeretian cheese.'],
  ['ხაჭაპური პიტნით','Khachapuri with mint',15,'khachapuri-mint','ყველით და ახალი პიტნით.','Cheese bread with fresh mint.'],
  ['მჭადის სენდვიჩი','Cornbread sandwich',null,'mchadi-sandwich','სენდვიჩი მჭადში, ახალი მწვანილით.','A sandwich in cornbread with fresh greens.'],
  ['ბაღდათელი ქლაბ სენდვიჩი','Baghdati club sandwich',19,'club','ქლაბ სენდვიჩი ბაღდათურად.','A club sandwich, Baghdati style.'],
  ['განსხვავებული ლობიანი','Lobiani, our own way',25,'lobiani','ლობიანი ჩვენებური რეცეპტით.','Georgian bean pie made our own way.'],
  ['ლობიანი სულგუნით','Lobiani with sulguni',21,'lobiani-sulguni','ლობიანი სულგუნის ყველით.','Bean pie with sulguni cheese.'],
  ['პიცა მარგარიტა','Margherita pizza',23,'margherita','ტომატის სოუსი, მოცარელა, რეჰანი.','Tomato sauce, mozzarella and basil.'],
  ['პიცა პეპერონი','Pepperoni pizza',19,'pepperoni','ტომატის სოუსი, მოცარელა, პეპერონი.','Tomato sauce, mozzarella and pepperoni.']]},
 {ka:'ცხელი კერძები და წვნიანი',en:'Hot dishes & soups',items:[
  ['ოსპის წვნიანი','Lentil soup',16,'lentil-soup','თბილი, სახლური ოსპის წვნიანი.','A warm, homemade lentil soup.'],
  ['ქათმის ბურთულები სოუსში','Chicken balls in sauce',17,'chicken-balls','ქათმის ბურთულები სოუსში, მჭადით.','Chicken balls in sauce, served with mchadi.'],
  ['მჭადის ბურთულები ქინძის ბაჟეში','Mchadi balls in cilantro sauce',15,'mchadi-balls','მჭადის ბურთულები ქინძის ბაჟეში.','Cornbread balls in cilantro walnut sauce.'],
  ['იმერული პასტა','Imeretian pasta',17,'pasta','პასტა იმერულად.','Pasta, Imeretian style.'],
  ['ომლეტი','Omelette',16,'omelette','ფაფუკი ომლეტი.','A soft, fluffy omelette.'],
  ['შემწვარი კარტოფილი','Fried potatoes',16,'fried-potatoes','ტაფაზე შემწვარი კარტოფილი მწვანილით.','Pan-fried potatoes with herbs.'],
  ['კარტოფილი ფრი','French fries',23,'fries','ხრაშუნა კარტოფილი ფრი.','Crispy French fries.'],
  ['მჭადი','Mchadi (cornbread)',null,'mchadi','ქართული სიმინდის პური.','Georgian cornbread.']]},
 {ka:'სალათები და ყველი',en:'Salads & cheese',items:[
  ['კიტრი-პამიდვრის სალათა ნიგვზით','Cucumber & tomato salad with walnuts',15,'salad','კიტრი, პამიდორი და ნიგოზი.','Cucumber, tomato and walnuts.'],
  ['სულგუნი','Sulguni cheese',13,'sulguni','ქართული სულგუნის ყველი.','Georgian sulguni cheese.'],
  ['იმერული ყველი','Imeretian cheese',13,'imeruli-cheese','ახალი იმერული ყველი.','Fresh Imeretian cheese.']]},
 {ka:'დესერტები',en:'Desserts & sweets',items:[
  ['ბელგიური ვაფლი','Belgian waffle',12,'waffle','ბელგიური ვაფლი კენკრით.','Belgian waffle with berries.'],
  ['ფანქეიქი','Pancakes',15,'pancakes','ფუმფულა ფანქეიქების კოშკი.','A stack of fluffy pancakes.'],
  ['ბლინი არაჟნით და მურაბით','Crêpes with sour cream and jam',14,'blini-jam','თხელი ბლინები არაჟნით და მურაბით.','Thin crêpes with sour cream and jam.'],
  ['ბლინი შოკოლადით და ნაყინით','Crêpes with chocolate and ice cream',14,'blini-choco','ბლინები შოკოლადით და ნაყინით.','Crêpes with chocolate and ice cream.'],
  ['ნაყინი','Ice cream',5,'icecream','ნაყინის ბურთულები.','Scoops of ice cream.']]}
];
/* Dishes in the big carousel: [category, item, photo, colour, [ka thin, ka heavy], [en thin, en heavy]] */
const FAVS=[
 [0,0,'adjaruli','#f0bd45',['აჭარული','ხაჭაპური'],['Adjarian','Khachapuri']],
 [0,1,'imeruli','#eba05c',['იმერული','ხაჭაპური'],['Imeretian','Khachapuri']],
 [0,2,'cheese-bread','#8cc487',['ხაჭაპური','პიტნით'],['Khachapuri','with mint']],
 [3,0,'waffle','#ec8f9b',['ბელგიური','ვაფლი'],['Belgian','Waffle']],
 [3,1,'pancakes','#93a5ea',['ფუმფულა','ფანქეიქი'],['Fluffy','Pancakes']],
 [0,8,'pepperoni','#e88a6a',['პიცა','პეპერონი'],['Pepperoni','Pizza']]
];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const both=(k,e)=>`<span class="ka">${k}</span><span class="en">${e}</span>`;
const isKa=()=>document.documentElement.lang==='ka';
try{const l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('gl-lang');if(l==='en')document.documentElement.lang='en'}catch(e){}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,onHome=()=>(root.dataset.page||'home')==='home';

/* ---- menu ---- */
if($('#groups')){
$('#cats').innerHTML=menu.map((m,k)=>`<li><a href="#cat${k+1}">${both(m.ka,m.en)}</a></li>`).join('');
$('#groups').innerHTML=menu.map((m,k)=>`<div class="group" id="cat${k+1}"><h3>${both(m.ka,m.en)}</h3><ul class="dishes">${m.items.map(it=>`<li><div class="dish"><img src="dishes/${it[3]}.webp" alt="" width="320" height="320" loading="lazy"></div><div><h4>${both(it[0],it[1])}</h4><p>${both(it[4],it[5])}</p></div><span class="p${it[2]?'':' q'}">${it[2]?it[2]+' ₾':both('იკითხეთ ფასი','ask for price')}</span></li>`).join('')}</ul></div>`).join('');
}

/* ---- living wisteria: hanging flowers on springs, and petals in the air ----
   Scrolling, moving the mouse, dragging a finger and changing a dish all push the same air. */
const flora=(()=>{
 // Wisteria hangs in the free spaces of the bar: outside the logo, between logo and links, and outside the last button.
 const bar=$('.top'),vine=$('#vine');let hangs=[],key='';
 const plant=()=>{const W=document.documentElement.clientWidth,seen=[...bar.querySelectorAll('.wrap>*')].filter(e=>e.offsetWidth).map(e=>e.getBoundingClientRect()),a=seen[0],b=seen[1],z=seen[seen.length-1];
  const k=[W,innerHeight,a.right,b.left,z.right].map(Math.round).join();if(k===key)return rise();key=k;
  const out=[],put=(img,x,w,f,top)=>out.push({img,x,w,f,top,h:w*(img==='branch'?552/528:389/206)}),edge=Math.max(a.left-8,14),gap=b.left-a.right,m=a.right;
  const eb=Math.min(330,Math.max(96,edge*1.9));put('branch',edge-eb/2,eb,0,-eb*.1);put('branch',W-edge+eb/2,eb,1,-eb*.1);
  if(edge>170){put('cluster',edge-40,78,0,-14);put('cluster',W-edge+46,70,1,-20)}
  if(gap>330){const w=Math.min(330,gap*.5,innerHeight>W?innerHeight*.15:999);put('cluster',m+gap*.11,Math.min(92,gap*.17),0,-12);put('branch',m+gap*.46,w,0,-w*.1);put('cluster',m+gap*.88,Math.min(84,gap*.16),1,-26)}
  else if(gap>60){const w=Math.min(gap*.8,150);put('branch',m+gap*.42,w,0,-w*.1);put('cluster',m+gap*.84,w*.34,1,-8)}
  vine.innerHTML=out.map(o=>`<img src="wis/${o.img}.webp" alt="" style="width:${o.w.toFixed(1)}px;height:${o.h.toFixed(1)}px">`).join('');
  hangs=out.map((o,i)=>({...o,el:vine.children[i],ang:0,vel:0,s:i*1.7,dir:i%2?1:-1}));[...hangs].sort((a,b)=>a.x-b.x).forEach((h,i)=>h.rank=i);rise()};
 // Scrolling draws the flowers up until only their tips hang in the bar.
 // While the page loads they sit along the crown of the arch; "away" carries them from there (0) to the bar (1).
 let up=0,away=1,arch=null;const rise=()=>{const h=onHome(),b=h?.3:.6;up=Math.min(1,b+(1-b)*scrollY/(h?innerHeight*.6:260));hangs.forEach(pose)};
 // While the arch is on screen each flower sits on its crown and grows with it; "away" (0 to 1) hands it over to its place in the bar.
 // Position moves in a straight blend and size in a logarithmic one, so nothing jumps or races ahead of the arch.
 const pose=(h,i)=>{i??=hangs.indexOf(h);h.y=h.top-up*Math.max(0,h.top+h.h-bar.offsetHeight-6);let x=h.x,y=h.y,s=1;
  if(away<1&&arch){const a=Math.PI*(1-(h.rank+.5)/hangs.length),k=away,ax=arch.x+arch.w*(.5+.375*Math.cos(a)),ay=arch.y+arch.w*(.47-.43*Math.sin(a)),as=arch.w*(h.img==='branch'?.25:.105)/h.w;
   x=ax+(x-ax)*k;y=ay+(y-ay)*k;s=Math.exp(Math.log(as)*(1-k))}
  h.el.style.transform=`translate(${(x-h.w/2).toFixed(1)}px,${y.toFixed(1)}px) rotate(${h.ang.toFixed(3)}deg) scale(${(h.f?-s:s).toFixed(4)},${s.toFixed(4)})`};
 new ResizeObserver(plant).observe(bar);$$('.top .wrap>*').forEach(e=>new ResizeObserver(plant).observe(e));addEventListener('resize',plant);addEventListener('scroll',rise,{passive:true});plant();
 const carry=(q,a)=>{away=q;arch=a;hangs.forEach(pose)};
 if(still)return{shake(){},carry,rise};
 const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,m)=>Math.max(-m,Math.min(m,v));

 /* petal pictures, painted once after the real flower: pale round banner petals with a white and yellow base, violet wing petals */
 const S=160,paint=(kind,back,light)=>{const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.translate(S/2,S/2);
  const P=new Path2D(kind.path);g.save();g.clip(P);
  let q=g.createRadialGradient(0,52,4,0,20,104);kind.col.forEach((k,i)=>q.addColorStop(i/(kind.col.length-1),k));g.fillStyle=q;g.fillRect(-80,-80,160,160);
  if(kind.base&&!back){q=g.createRadialGradient(0,30,2,0,18,34);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.save();g.scale(.62,1.25);g.fillRect(-80,-80,160,160);g.restore()}
  g.lineWidth=.9;for(let i=-13;i<=13;i++){const a=i/13;g.strokeStyle=`rgba(${kind.vein},${back?.2:.13+.1*Math.abs(Math.sin(i*2.3))})`;g.beginPath();g.moveTo(a*5,60);g.bezierCurveTo(a*26,30,a*62,4,a*78,-64+Math.abs(a)*46);g.stroke()}
  if(kind.base&&!back){q=g.createRadialGradient(0,47,1,0,44,17);q.addColorStop(0,'rgba(214,172,20,.95)');q.addColorStop(.5,'rgba(240,212,80,.7)');q.addColorStop(1,'rgba(250,235,150,0)');g.fillStyle=q;g.fillRect(-40,10,80,60)}
  // cupped: soft light along the top, shade beside the midrib
  q=g.createLinearGradient(-66,0,66,0);q.addColorStop(0,'rgba(60,30,120,.2)');q.addColorStop(.28,'rgba(255,255,255,.2)');q.addColorStop(.5,'rgba(70,40,140,.16)');q.addColorStop(.72,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(60,30,120,.2)');g.fillStyle=q;g.fillRect(-80,-80,160,160);
  if(back){g.fillStyle='rgba(246,240,255,.3)';g.fillRect(-80,-80,160,160)}
  g.fillStyle=`rgba(52,28,104,${[0,.12,.26][light]})`;g.fillRect(-80,-80,160,160);g.restore();
  g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1.4;g.stroke(P);return c};
 const round='M0 62C-8 54-62 46-67 0-70-42-34-64 0-52 34-64 70-42 67 0 62 46 8 54 0 62Z',wing='M-2 64C-26 48-50 8-38-30-30-60 6-72 26-50 50-22 40 34-2 64Z';
 const KINDS=[{path:round,base:1,vein:'96,72,180',col:['#fffdf6','#e6dffb','#c3b7f0','#a897e4']},{path:round,base:1,vein:'120,70,170',col:['#fffaf8','#ecdcf8','#d0b4ee','#b592de']},{path:wing,vein:'74,34,140',col:['#eadcf6','#c79fe6','#9766d2','#6c42b6']},{path:wing,vein:'90,50,150',col:['#f1e6fa','#d7b9ee','#b18ae0','#8c62cc']}]
  .map(k=>[0,1].map(b=>[0,1,2].map(l=>paint(k,b,l))));

 const cv=$('#petals'),cx=cv.getContext('2d');let W,H,pts=[];
 const air={x:0,y:0},m={x:-999,y:-999,dx:0,dy:0};let sy=scrollY,t0=0,raf=0;
 const make=(x,y,extra)=>{const z=rnd(.55,1);return{x:x??rnd(0,W),y:y??rnd(-H,H),z,r:z*rnd(W<700?13:16,W<700?20:26),k:KINDS[Math.random()*4|0],vx:0,vy:0,fall:z*rnd(.75,1.25),a:rnd(0,6.3),va:rnd(-.012,.012),tilt:rnd(0,6.3),vt:rnd(.012,.03)*(Math.random()<.5?-1:1),cup:rnd(.35,.75),s:rnd(0,99),extra}};
 const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const want=Math.round(Math.max(15,Math.min(40,W/38)));pts=pts.filter(p=>!p.extra).slice(0,want);while(pts.length<want)pts.push(make());};
 const shed=(h,n)=>{for(let i=0;i<n&&pts.length<90;i++){const p=make(h.x+rnd(-.35,.35)*h.w,h.y+rnd(.3,.85)*h.h,true);p.vx=-h.vel*rnd(.5,2);pts.push(p)}};

 // half a petal on each side of the midrib, each turned a little differently, so it folds and cups as it tumbles
 const half=(p,side)=>{const c=Math.cos(p.tilt+side*p.cup),l=Math.abs(c),img=p.k[c<0?1:0][l>.7?0:l>.35?1:2],r=p.r,w=Math.max(.06,l)*(c<0?-1:1)*side;
  cx.save();cx.scale(w,1);cx.drawImage(img,S/2,0,S/2,S,-.3,-r,r+.3,r*2);cx.restore()};

 const tick=now=>{raf=requestAnimationFrame(tick);const k=Math.min(3,(now-t0)/16.7||1);t0=now;
  const sd=clamp(scrollY-sy,260);sy=scrollY;const mdx=clamp(m.dx,90),mdy=clamp(m.dy,90);m.dx=m.dy=0;
  air.x=clamp(air.x+mdx*.006,3.2)*Math.pow(.965,k);air.y=clamp(air.y-sd*.03,9)*Math.pow(.93,k);
  const breeze=Math.sin(now/3100)*.28+Math.sin(now/1270)*.12;
  for(const h of hangs){const top=h.y;
   const near=m.x>h.x-h.w*.6&&m.x<h.x+h.w*.6&&m.y>top&&m.y<top+h.h*1.05,reach=near?(m.y-top)/h.h:0;
   if(near&&Math.abs(mdx)+Math.abs(mdy)>34&&Math.random()<.3)shed(h,1);
   h.vel+=(-.0065*h.ang-(breeze+Math.sin(now/1900+h.s)*.25)*.011-air.x*.012-mdx*reach*.012+sd*h.dir*.0016)*k;h.vel*=Math.pow(.972,k);h.ang=clamp(h.ang+h.vel*k,17);
   pose(h)}
  cx.clearRect(0,0,W,H);
  for(let i=pts.length;i--;){const p=pts[i],gx=p.x-m.x,gy=p.y-m.y,d=Math.hypot(gx,gy);
   if(d<190&&(mdx||mdy)){const f=(1-d/190)**2;p.vx+=(mdx*.11+gx/(d+9)*Math.hypot(mdx,mdy)*.05)*f;p.vy+=(mdy*.11+gy/(d+9)*Math.hypot(mdx,mdy)*.05)*f;p.vt+=(mdx+mdy)*f*.0007;p.va+=mdx*f*.0005}
   // flutter: a petal slides sideways as it tilts and falls faster edge-on
   const flat=Math.abs(Math.cos(p.tilt)),tx=Math.sin(p.tilt)*.85+breeze*1.6+air.x*p.z+Math.sin(now/700+p.s)*Math.abs(air.y)*.35,ty=p.fall*(1.35-.6*flat)+air.y*p.z*.8;
   const drag=1-Math.pow(.94,k);p.vx+=(tx-p.vx)*drag;p.vy+=(ty-p.vy)*drag;p.x+=p.vx*k;p.y+=p.vy*k-sd*.3*p.z;
   p.vt=clamp(p.vt,.16);p.vt+=(Math.sign(p.vt||1)*(.02+Math.abs(air.y)*.005)-p.vt)*.03*k;p.va=clamp(p.va,.09)*Math.pow(.99,k)+Math.sin(now/1500+p.s)*.0003*k;p.tilt+=p.vt*k;p.a+=p.va*k;
   if(p.y>H+40){if(p.extra){pts.splice(i,1);continue}p.y=-40;p.x=rnd(0,W)}else if(p.y<-60&&p.vy<0||p.y<-H){if(p.extra){pts.splice(i,1);continue}p.y=H+30;p.x=rnd(0,W)}
   if(p.x<-40)p.x=W+30;else if(p.x>W+40)p.x=-30;
   cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.globalAlpha=.55+.45*p.z;half(p,-1);half(p,1);cx.restore()}};
 addEventListener('pointermove',e=>{if(m.x>-900){m.dx+=e.clientX-m.x;m.dy+=e.clientY-m.y}m.x=e.clientX;m.y=e.clientY},{passive:true});
 const off=()=>{m.x=m.y=-999};document.addEventListener('pointerleave',off);addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')off()});addEventListener('pointercancel',off);
 size();new ResizeObserver(size).observe(document.body);addEventListener('resize',size);addEventListener('load',size);
 const run=()=>{cancelAnimationFrame(raf);if(!document.hidden){t0=performance.now();sy=scrollY;raf=requestAnimationFrame(tick)}};
 document.addEventListener('visibilitychange',run);run();
 return{carry,rise,shake(d){hangs.forEach(h=>{h.vel-=d*.2;shed(h,2)});air.x=clamp(air.x+d*.9,3.2)},tick,state:()=>({hangs:hangs.map(h=>+h.ang.toFixed(2)),pts,air})};
})();

/* ---- main page: the arch appears in the middle of the screen, waits, then the page opens through it by itself ---- */
(()=>{const sc=$('.scene');if(!sc)return;
 const root=document.documentElement,view=$('.view'),pic=$('.view img'),gate=$('.gate'),arrive=$('.arrive'),logo=[...$('.biglogo').children],PW=960,PH=524.5;
 // the opening, measured on the arch picture as fractions of its width
 const O={l:.228,r:.766,top:.25,mid:.522,bottom:1.03,cx:.497,cy:.64},mix=(a,b,t)=>a+(b-a)*t;
 const st={show:0,z:1};let W,H,V,gw,max;
 const size=()=>{W=sc.offsetWidth;H=sc.offsetHeight;V=H-(parseFloat(getComputedStyle(sc.parentNode).getPropertyValue('--under'))||0);gw=Math.min(W*.9,V*.8/1.048,620);max=Math.max(W/(gw*(O.r-O.l)),H/(gw*(O.bottom-O.mid)))*1.5;gate.style.width=gw+'px';gate.style.height='auto';draw()};
 const draw=()=>{const z=st.z,s=Math.pow(max,z),w=gw*s*mix(.94,1,st.show),cy=mix((V-gw*1.048)/2+gw*O.cy,V/2,z),x=W/2-O.cx*w,y=cy-O.cy*w;
  const l=x+O.l*w,r=x+O.r*w,t=y+O.top*w,m=y+O.mid*w,b=y+O.bottom*w,open=z>=1;
  // the garden fills the visible part of the opening and grows slower than the arch, so it feels further away
  const L=open?0:Math.max(0,l),Q=open?W:Math.min(W,r),T=open?0:Math.max(0,t),B=open?H:Math.min(H,b),q=Math.max((Q-L)/PW,(B-T)/PH)*1.02,dx=PW*q-(Q-L),dy=PH*q-(B-T);
  pic.style.transform=`translate(${L-dx/2}px,${T-dy*mix(.5,.5,z)}px) scale(${q})`;
  view.style.clipPath=open?'none':`path('M${l} ${b}V${m}A${(r-l)/2} ${m-t} 0 0 1 ${r} ${m}V${b}Z')`;
  if(open)return flora.carry(1);
  gate.style.transform=`translate(${x}px,${y}px) scale(${w/gw})`;gate.style.opacity=st.show*Math.min(1,(1-z)*7);view.style.opacity=st.show;
  // the flowers ride the arch as it starts to grow, then let go of it gently and settle at the top of the screen
  const k=Math.min(1,Math.max(0,(z-.02)/.66)),hand=k*k*(3-2*k);flora.carry(hand,{x,y,w})};
 new ResizeObserver(size).observe(sc);size();
 if(!root.classList.contains('intro'))return void gate.remove();
 const S='inset(-5% 0% -5% 0%)',ready=Promise.race([Promise.all([gate,pic,...$$('#vine img')].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,5000))]);
 ready.then(()=>{
  st.z=0;draw();gsap.set([view,arrive],{visibility:'visible'});view.style.setProperty('--veil',0);gsap.set([logo,[...arrive.children].slice(1)],{autoAlpha:0});
  const evs=['wheel','touchstart','keydown','pointerdown'],hurry=e=>{if(e.type==='wheel')e.preventDefault();tl.timeScale(5)};
  const tl=gsap.timeline({onComplete(){st.z=1;draw();gate.remove();evs.forEach(e=>removeEventListener(e,hurry))}});
  tl.to(st,{show:1,duration:1,ease:'power2.out',onUpdate:draw},0).to(['#vine','#petals'],{opacity:1,duration:1},0)
   .to(st,{z:1,duration:2.3,ease:'power2.inOut',onUpdate:draw},2.5).to(view,{'--veil':1,duration:1.1},3.7)
   .add(()=>root.classList.remove('intro'),4.1)
   .fromTo(logo[0],{autoAlpha:0,yPercent:-10,clipPath:'inset(0 74% 0 0)'},{autoAlpha:1,yPercent:0,clipPath:'inset(0 0% 0 0)',duration:.8,ease:'power2.out'},4.2)
   .to(logo[1],{autoAlpha:1,duration:.5},4.7).fromTo(logo[2],{autoAlpha:1,clipPath:'inset(-5% 100% -5% 0%)'},{clipPath:S,duration:1.3,ease:'power1.inOut'},4.8)
   .fromTo([...arrive.children].slice(1),{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.6,stagger:.12,ease:'power2.out'},5.3);
  // anyone in a hurry: a click, key, touch or scroll speeds it to the end
  evs.forEach(e=>addEventListener(e,hurry,{passive:false}));
 });
})();

/* ---- dish orbit carousel (plain-JS version of dish-orbit-carousel.tsx) ---- */
const orbit=$('.stage')&&(()=>{
 const n=FAVS.length,dish=FAVS.map(f=>menu[f[0]].items[f[1]]),stage=$('.stage'),canvas=$('.canvas'),path=$('.arc path');
 const SWING=50,REST=[[50,98],[46,124],[60,126],[40,100]];
 $('.plates').innerHTML=FAVS.map(f=>`<div class="orbit"><img src="round/${f[2]}.webp" alt="" width="520" height="520" draggable="false"></div>`).join('');
 $('.heads').innerHTML=FAVS.map(f=>`<div class="hd"><div><span class="t1">${both(f[4][0],f[5][0])}</span><span class="t2">${both(f[4][1],f[5][1])}</span></div></div>`).join('');
 $('.card').innerHTML=FAVS.map((f,i)=>`<div class="body"><span class="price" style="background:${f[3]}">${dish[i][2]} ₾</span><h3>${both(dish[i][0],dish[i][1])}</h3><p class="muted">${both(dish[i][4],dish[i][5])}</p></div>`).join('');
 $('.pager').innerHTML=FAVS.map(()=>`<button type="button"><i></i></button>`).join('');
 const arr=(d,k,e)=>`<button type="button" class="arrow"><span class="sr">${both(k,e)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
 $('.strip').innerHTML=arr('m15 5-7 7 7 7','წინა კერძი','Previous dish')+FAVS.map((f,i)=>`<button type="button" class="thumb"><img src="round/${f[2]}.webp" alt="" width="56" height="56" draggable="false"><span>${both(dish[i][0],dish[i][1])}</span></button>`).join('')+arr('m9 5 7 7-7 7','შემდეგი კერძი','Next dish');
 const plates=$$('.orbit'),heads=$$('.hd'),bodies=$$('.body'),thumbs=$$('.thumb'),pager=$$('.pager button'),arrows=$$('.arrow');
 let cur=0,tl=null;const arc={a0:REST[0][0],a1:REST[0][1]};

 // the coloured band: a tapering stroke along the plates' circular orbit
 const draw=()=>{const o=[],q=[];for(let i=0;i<=48;i++){const t=(1-Math.cos(Math.PI*i/48))/2,a=(arc.a0+(arc.a1-arc.a0)*t)*Math.PI/180,h=59*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.45),c=Math.cos(a),s=Math.sin(a);
  o.push((299+c*(650+h)).toFixed(1)+' '+(-450+s*(650+h)).toFixed(1));q.push((299+c*(650-h)).toFixed(1)+' '+(-450+s*(650-h)).toFixed(1))}
  path.setAttribute('d','M'+o.join('L')+'L'+q.reverse().join('L')+'Z')};
 const mark=()=>{[thumbs,pager].forEach(l=>l.forEach((b,i)=>i===cur?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')))};
 const label=()=>{pager.forEach((b,i)=>b.setAttribute('aria-label',dish[i][isKa()?0:1]))};
 const say=()=>{$('#live').textContent=`${cur+1} / ${n}: ${dish[cur][isKa()?0:1]}, ${dish[cur][2]} ₾`};
 const rest=i=>{plates.forEach((_,k)=>gsap.set([plates[k],heads[k],bodies[k]],{autoAlpha:k===i?1:0,rotation:0,y:0}));
  gsap.set(heads[i].querySelectorAll('.t1,.t2'),{clipPath:'inset(-30% 0% -30% 0%)'});gsap.set(bodies[i].children,{autoAlpha:1,y:0});
  [arc.a0,arc.a1]=REST[i%4];draw();gsap.set(path,{fill:FAVS[i][3]})};

 const select=(to,d)=>{if(to===cur)return;const from=cur;cur=to;mark();say();
  if(tl)tl.progress(1).kill();
  if(still)return rest(to);
  const A=heads[from],B=heads[to],q=(e,s)=>e.querySelector(s),H1='inset(-30% 0% -30% 100%)',H2='inset(-30% 100% -30% 0%)',S='inset(-30% 0% -30% 0%)',r=REST[to%4];
  flora.shake(d);
  tl=gsap.timeline({onComplete:()=>{tl=null}});
  tl.to(plates[from],{rotation:SWING*d,duration:.62,ease:'power2.in'},0).set(plates[from],{autoAlpha:0,rotation:0},.62)
   .fromTo(plates[to],{autoAlpha:1,rotation:-SWING*d},{rotation:0,duration:.95,ease:'power3.out'},.3)
   .to(q(A,'.t1'),{clipPath:H1,duration:.42,ease:'power2.in'},0).to(q(A,'.t2'),{clipPath:H2,duration:.42,ease:'power2.in'},.06)
   .set(A,{autoAlpha:0},.5).set(B,{autoAlpha:1},.5)
   .fromTo(q(B,'.t1'),{clipPath:H1},{clipPath:S,duration:.7,ease:'power3.out'},.55).fromTo(q(B,'.t2'),{clipPath:H2},{clipPath:S,duration:.7,ease:'power3.out'},.62)
   .to(bodies[from],{autoAlpha:0,y:-6,duration:.3},.05).set(bodies[to],{autoAlpha:1,y:0},.4)
   .fromTo(bodies[to].children,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.5,stagger:.06,ease:'power2.out'},.4)
   .to(arc,{a0:38,a1:146,duration:.6,ease:'power2.inOut',onUpdate:draw},0).to(arc,{a0:r[0],a1:r[1],duration:.85,ease:'power3.out',onUpdate:draw},.6)
   .to(path,{fill:FAVS[to][3],duration:1.1},.1)};

 const go=(to,d)=>{to=(to+n)%n;if(to!==cur)select(to,d??(to>cur?1:-1))};
 [thumbs,pager].forEach(l=>l.forEach((b,i)=>b.onclick=()=>go(i)));
 arrows[0].onclick=()=>go(cur-1,-1);arrows[1].onclick=()=>go(cur+1,1);
 canvas.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();go(cur+d,d)}});
 const pl=$('.plates');
 // The wheel changes dishes only when the pointer is already on the plate. Anywhere else the page just scrolls,
 // and a scroll that started elsewhere is never caught. Past the first or last dish the page scrolls on.
 let last=-1e4,own=false,acc=0,busy=0;
 addEventListener('wheel',e=>{if(e.timeStamp-last>220){own=pl.contains(e.target);acc=0}last=e.timeStamp},{passive:true,capture:true});
 pl.addEventListener('wheel',e=>{if(!own||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  const d=Math.sign(e.deltaY),t=e.timeStamp;if(t>busy&&(cur+d<0||cur+d>=n))return;
  e.preventDefault();if(t<busy)return;acc+=e.deltaY;if(Math.abs(acc)>30){acc=0;busy=t+650;go(cur+d,d)}},{passive:false});
 let sw=null;
 pl.addEventListener('pointerdown',e=>sw=[e.clientX,e.clientY]);pl.addEventListener('pointercancel',()=>sw=null);
 addEventListener('pointerup',e=>{if(!sw)return;const x=e.clientX-sw[0],y=e.clientY-sw[1];sw=null;if(Math.abs(x)>40&&Math.abs(x)>1.4*Math.abs(y))go(cur+(x<0?1:-1),x<0?1:-1)});

 // scale the canvas, then size each title line so it always fits (Georgian words are wide)
 const fit=()=>{canvas.style.setProperty('--s',Math.min(stage.clientWidth/980,(stage.clientHeight-16)/500,1.5));
  const box=$('.heads'),max=Math.min(innerWidth>700?84:56,canvas.offsetWidth===960?56:84,box.clientHeight/2.36);
  $$('.t1,.t2').forEach(t=>{t.style.fontSize=max+'px';const s=[...t.children].find(x=>x.offsetWidth);if(s&&s.offsetWidth>box.clientWidth)t.style.fontSize=max*box.clientWidth/s.offsetWidth*.99+'px'})};
 new ResizeObserver(fit).observe(stage);document.fonts.ready.then(fit);document.fonts.addEventListener('loadingdone',fit);
 rest(0);mark();
 return{lang(){label();fit()}};
})();


/* ---- contact details, map and the café's accounts ---- */
const L=o=>both(o.ka||o.en,o.en||o.ka),tel=()=>'tel:'+CAFE.phone.replace(/[^+\d]/g,'');
const mapsLink=CAFE.googleMaps||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CAFE.mapQuery);
const rows=[
 (CAFE.address.ka||CAFE.address.en)&&[both('მისამართი','Address'),`<a href="${mapsLink}" target="_blank" rel="noopener">${L(CAFE.address)}</a>`],
 (CAFE.hours.ka||CAFE.hours.en)&&[both('სამუშაო საათები','Opening hours'),L(CAFE.hours)],
 CAFE.phone&&[both('ტელეფონი','Phone'),`<a href="${tel()}">${CAFE.phone}</a>`]
].filter(Boolean);
if($('#info'))$('#info').innerHTML=rows.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
const NETS=[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['youtube','YouTube'],['telegram','Telegram'],['tripadvisor','Tripadvisor']];
const nets=[...NETS.filter(([k])=>CAFE[k]).map(([k,n])=>[CAFE[k],k,n]),CAFE.whatsapp&&['https://wa.me/'+CAFE.whatsapp.replace(/\D/g,''),'whatsapp','WhatsApp'],[mapsLink,'google-maps','Google Maps']].filter(Boolean);
$$('[data-social]').forEach(u=>u.innerHTML=nets.map(([href,k,n])=>`<li><a href="${href}" target="_blank" rel="noopener" title="${n}"><img src="icons/${k}.svg" alt="${n}" width="24" height="24"><span>${n}</span></a></li>`).join(''));
// the map loads only when Contact is first opened
const loadMap=()=>{const m=$('#map');if(!m||m.firstChild||!CAFE.mapQuery)return;
 m.innerHTML=`<iframe title="Map / რუკა" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(CAFE.mapQuery)}&z=15&output=embed"></iframe><a class="btn line" href="${mapsLink}" target="_blank" rel="noopener"><img src="icons/google-maps.svg" alt="" width="17" height="24">${both('Google Maps-ში გახსნა','Open in Google Maps')}</a>`};

/* ---- dates: dated events, and karaoke on every Friday ---- */
const pad=x=>String(x).padStart(2,'0'),day=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const longDate=(d,l)=>new Date(d+'T12:00').toLocaleDateString(l,{weekday:'long',day:'numeric',month:'long'});
const onDay=d=>{const list=EVENTS.filter(e=>e.date===d).map(e=>({ka:e.ka,en:e.en,time:e.time}));
 if(d&&new Date(d+'T12:00').getDay()===5)list.push({ka:'კარაოკე',en:'Karaoke night',kind:'karaoke'});return list};

/* ---- booking ---- */
const form=$('#bookform'),SEATS=[['any','სადაც ადგილია','Anywhere'],['garden','ბაღი','Garden'],['library','ბიბლიოთეკა','Library'],['vintage','ვინტაჟური ოთახი','Vintage room']];
const prefill=o=>{if(!form)return;if(SEATS.some(s=>s[0]===o.seat))form.place.value=o.seat;
 if(o.for==='friday'){const d=new Date();d.setDate(d.getDate()+(5-d.getDay()+7)%7);form.date.value=day(d);form.note.value=isKa()?'კარაოკე':'Karaoke';dayNote()}};
// when a chosen day has an event, say so under the date
const dayNote=()=>{const n=$('#daynote');if(!n)return;const l=onDay(form.date.value);
 n.innerHTML=l.length?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.127 22H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125"/><path d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0zM16 2v4M3 10h18M8 2v4"/></svg><span>${l.map(e=>`${both('ამ დღეს: ','On this day: ')}<b>${both(e.ka,e.en)}</b>${e.time?', '+e.time:''}${e.kind?` <a href="#events" data-ev="${e.kind}">${both('დაწვრილებით','More about it')}</a>`:''}`).join('<br>')}</span>`:''};
if(form){
form.place.innerHTML=SEATS.map(s=>`<option value="${s[0]}"></option>`).join('');
form.date.min=day(new Date());form.date.addEventListener('input',dayNote);form.date.addEventListener('change',dayNote);
const need=[['bname','დაწერეთ სახელი','Enter your name'],['bphone','დაწერეთ ტელეფონის ნომერი','Enter a phone number'],['bdate','აირჩიეთ დღეს ან მომდევნო თარიღი','Choose today or a later date'],['btime','აირჩიეთ მომავალი დრო','Choose a time that hasn’t passed']];
need.forEach(([id])=>{const f=$('#'+id),p=document.createElement('p');p.className='err';p.id=id+'-err';f.after(p);f.setAttribute('aria-describedby',p.id);f.addEventListener('input',()=>{p.textContent='';f.removeAttribute('aria-invalid')})});
form.addEventListener('submit',e=>{e.preventDefault();const msg=$('#bookmsg');msg.innerHTML='';let first=null;const now=new Date();
 need.forEach(([id,ka,en])=>{const f=$('#'+id),bad=!f.checkValidity()||!f.value.trim()||(id==='btime'&&form.date.value===day(now)&&f.value<=`${pad(now.getHours())}:${pad(now.getMinutes())}`);
  $('#'+id+'-err').innerHTML=bad?both(ka,en):'';bad?f.setAttribute('aria-invalid','true'):f.removeAttribute('aria-invalid');if(bad&&!first)first=f});
 if(first)return first.focus();
 if(CAFE.whatsapp){const k=isKa(),s=SEATS.find(x=>x[0]===form.place.value),v=x=>form[x].value.trim();
  const text=[k?'გამარჯობა! მინდა მაგიდის დაჯავშნა.':'Hello! I would like to book a table.',`${k?'სახელი':'Name'}: ${form.elements.name.value.trim()}`,`${k?'ტელეფონი':'Phone'}: ${v('phone')}`,`${k?'თარიღი':'Date'}: ${v('date')} ${v('time')}`,`${k?'სტუმრები':'Guests'}: ${v('guests')}`,`${k?'ადგილი':'Seating'}: ${s[k?1:2]}`,v('note')&&`${k?'სურვილი':'Request'}: ${v('note')}`].filter(Boolean).join('\n');
  window.open(`https://wa.me/${CAFE.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(text)}`,'_blank','noopener');
  msg.innerHTML=both('WhatsApp გაიხსნა. ჯავშნის მოსათხოვნად იქ დააჭირეთ გაგზავნას.','WhatsApp has opened. Press send there to request your booking.')}
 else msg.innerHTML=both('ონლაინ დაჯავშნა ჯერ არ მუშაობს და მოთხოვნა არ გაგზავნილა.','Online booking isn’t working yet, so your request was not sent.')+(CAFE.phone?` <a href="${tel()}">${CAFE.phone}</a>`:'')});
}

/* ---- events: swipeable cards, and a description that opens over the page ---- */
const rail=$('#evrail'),dlg=$('#evdlg');
const playIcon=on=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${on?'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z':'M8 5v14l11-7z'}"/></svg>`;
if(rail){
 const dated=EVENTS.filter(e=>e.date>=day(new Date())).sort((a,b)=>a.date<b.date?-1:1);
 rail.innerHTML=EVENT_KINDS.map((e,i)=>`<li><button type="button" class="evcard" data-ev="${e.id}"><span class="pic">${e.video?`<video src="${e.video}" poster="${e.pic}" muted loop playsinline preload="none" aria-label="${e.alt}"></video>`:`<img src="${e.pic}" alt="${e.alt}" loading="lazy">`}</span><span class="evtxt"><span class="when">${both(...e.when)}</span><span class="h">${both(...e.t)}</span><span class="s">${both(...e.s)}</span><span class="more">${both('დაწვრილებით','Read more')} →</span></span></button>${e.video?`<button type="button" class="playb"></button>`:''}</li>`).join('');
 const dots=$('#evdots');dots.innerHTML=EVENT_KINDS.map(()=>'<i></i>').join('');
 const cards=$$('.evrail>li'),step=d=>{const w=cards[0].offsetWidth+parseFloat(getComputedStyle(rail).columnGap||0);rail.scrollBy({left:d*w,behavior:still?'auto':'smooth'})};
 $$('.evnav .arrow').forEach(b=>b.onclick=()=>step(+b.dataset.step));
 const sync=()=>{const max=rail.scrollWidth-rail.clientWidth,i=max<=0?0:Math.round(rail.scrollLeft/max*(cards.length-1));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));
  const [p,n]=$$('.evnav .arrow');p.disabled=rail.scrollLeft<4;n.disabled=rail.scrollLeft>max-4};
 rail.addEventListener('scroll',sync,{passive:true});new ResizeObserver(sync).observe(rail);
 // a mouse can drag the row too; a drag never opens a card
 let drag=null,moved=0;
 rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,l:rail.scrollLeft};moved=0});
 addEventListener('pointermove',e=>{if(!drag)return;moved=Math.max(moved,Math.abs(e.clientX-drag.x));if(moved>6){rail.classList.add('drag');rail.scrollLeft=drag.l-(e.clientX-drag.x)}});
 addEventListener('pointerup',()=>{if(!drag)return;drag=null;rail.classList.remove('drag');if(moved>6){const w=cards[0].offsetWidth,g=parseFloat(getComputedStyle(rail).columnGap||0);rail.scrollTo({left:Math.round(rail.scrollLeft/(w+g))*(w+g),behavior:'smooth'})}});
 rail.addEventListener('click',e=>{if(moved>6){e.stopPropagation();e.preventDefault();moved=0}},true);
 // the karaoke film plays only while it is on screen; its button stops it for good
 const v=rail.querySelector('video'),pb=rail.querySelector('.playb');let held=still;
 const face=()=>{pb.innerHTML=`<span class="sr">${!v.paused?both('ვიდეოს გაჩერება','Pause the film'):both('ვიდეოს ჩართვა','Play the film')}</span>`+playIcon(!v.paused)};
 v.onplay=v.onpause=face;face();pb.onclick=()=>{held=!v.paused;held?v.pause():v.play()};
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause();else if(!held)v.play().catch(()=>{})},{threshold:.4}).observe(v);
 // coming up: dated events, then the next Fridays' karaoke
 const fr=[];for(let d=new Date(),k=0;fr.length<3&&k<30;k++,d.setDate(d.getDate()+1))if(d.getDay()===5)fr.push({date:day(d),ka:'კარაოკე',en:'Karaoke night',kind:'karaoke'});
 $('#soon').innerHTML=[...dated,...fr].sort((a,b)=>a.date<b.date?-1:1).slice(0,6).map(e=>`<li><time datetime="${e.date}">${both(longDate(e.date,'ka'),longDate(e.date,'en-GB'))}${e.time?', '+e.time:''}</time><span>${both(e.ka,e.en)}</span>${e.kind?`<a href="#events" data-ev="${e.kind}">${both('დაწვრილებით','More')}</a>`:''}</li>`).join('');
}
let dlgVideo=null;
const openEvent=id=>{const e=EVENT_KINDS.find(x=>x.id===id);if(!e||!dlg)return;
 dlg.querySelector('.dpic').innerHTML=e.video?`<video src="${e.video}" poster="${e.pic}" muted loop playsinline autoplay aria-label="${e.alt}"></video>`:`<img src="${e.pic}" alt="${e.alt}">`;
 dlg.querySelector('.when').innerHTML=both(...e.when);$('#evdlg-t').innerHTML=both(...e.t);
 dlg.querySelector('.long').innerHTML=e.l[0].split('\n').map((p,i)=>`<p>${both(p,e.l[1].split('\n')[i])}</p>`).join('');
 const b=dlg.querySelector('.btn');b.dataset.for=e.book?.for||'';b.dataset.seat=e.book?.seat||'';
 dlgVideo=dlg.querySelector('video');if(dlgVideo&&still)dlgVideo.removeAttribute('autoplay');
 dlg.showModal();if(!still)gsap.fromTo(dlg,{y:innerWidth<700?60:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.38,ease:'power3.out'})};
const closeEvent=()=>{if(!dlg?.open)return;if(still)return dlg.close();gsap.to(dlg,{y:innerWidth<700?60:12,autoAlpha:0,duration:.22,ease:'power2.in',onComplete:()=>{dlg.close();gsap.set(dlg,{clearProps:'all'})}})};
if(dlg){dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))closeEvent()});dlg.addEventListener('cancel',e=>{e.preventDefault();closeEvent()});dlg.addEventListener('close',()=>{dlg.querySelector('.dpic').innerHTML=''})}

/* ---- pages: one document, each part shown by the address after # ---- */
const pagesEl=$$('.page'),main=$('#main'),land=$('.land');
const where=h=>{if(!h||h==='home')return['home',null];const el=document.getElementById(h),p=el?.closest('.page');return p?[p.id,el===p?null:el]:['home',null]};
const phone=matchMedia('(max-width:700px),(max-width:1000px) and (orientation:portrait)');
const heroState=()=>{const on=!!(root.dataset.page==='home'&&land&&scrollY<land.offsetHeight-$('.top').offsetHeight),was=root.classList.contains('hero');root.classList.toggle('hero',on);
 // the bar was scrolling with the photo; when it pins again it slides in from the top
 if(was&&!on&&phone.matches&&!still&&scrollY>0){root.classList.remove('barin');void root.offsetWidth;root.classList.add('barin');setTimeout(()=>root.classList.remove('barin'),500)}
 $('meta[name=theme-color]').content=on?'#6f6081':'#faf8fd'};
const swap=(id,el)=>{pagesEl.forEach(p=>p.hidden=p.id!==id);root.dataset.page=id;
 $$('.links a,.foot a,.logo').forEach(a=>{const t=a.getAttribute('href').slice(1);t===id||(id==='home'&&t==='home')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const d=$('#'+id).dataset;document.title=isKa()?d.ka:d.en;
 if(id==='contact')loadMap();
 const y=el?el.getBoundingClientRect().top+scrollY-$('.top').offsetHeight-8:0;scrollTo({top:y<innerHeight*.6?0:y,behavior:'instant'});flora.rise();heroState()};
let cur=null;
const show=(h,quiet)=>{const [id,el]=where(h);closeEvent();
 if(id===cur){if(el)el.scrollIntoView({behavior:still?'auto':'smooth'});else scrollTo({top:0,behavior:still?'auto':'smooth'});return}
 const first=cur===null;cur=id;
 if(first||still)return swap(id,el);
 // a soft change: the page sinks away, the new one rises in; the bar, the flowers and the petals never move
 gsap.killTweensOf(main);gsap.to(main,{autoAlpha:0,y:8,duration:.16,ease:'power1.in',onComplete(){swap(id,el);flora.shake(.6);
  gsap.fromTo(main,{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.36,ease:'power2.out',clearProps:'transform,opacity,visibility'});if(!quiet)main.focus({preventScroll:true})}})};
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]:not([data-plain])');
 const card=e.target.closest('.evcard');if(card)return openEvent(card.dataset.ev);
 if(!a)return;e.preventDefault();const h=a.getAttribute('href').slice(1);
 if(a.dataset.ev){if(cur!=='events'){history.pushState(null,'','#events');lastHash=location.hash;show('events')}return setTimeout(()=>openEvent(a.dataset.ev),cur==='events'?0:420)}
 prefill({seat:a.dataset.seat,for:a.dataset.for});
 const [id]=where(h);(id===cur?history.replaceState:history.pushState).call(history,null,'',h==='home'?location.pathname+location.search:'#'+h);lastHash=location.hash;show(h)});
let lastHash=location.hash;const follow=()=>{if(location.hash===lastHash&&cur!==null)return;lastHash=location.hash;show(location.hash.slice(1),true)};
addEventListener('popstate',follow);addEventListener('hashchange',follow);
addEventListener('scroll',heroState,{passive:true});addEventListener('resize',heroState);

/* ---- language: a small menu in the bar ---- */
const lb=$('.langbtn'),lm=$('#langmenu');
const langOpen=o=>{lm.hidden=!o;lb.setAttribute('aria-expanded',o);if(o)lm.querySelector('[aria-current]')?.focus()};
lb.onclick=()=>langOpen(lm.hidden);
addEventListener('click',e=>{if(!lm.hidden&&!e.target.closest('.lang'))langOpen(false)});
lm.addEventListener('keydown',e=>{const b=[...lm.querySelectorAll('button')],i=b.indexOf(document.activeElement);
 if(e.key==='Escape'){langOpen(false);lb.focus()}else if(/Arrow(Down|Up)/.test(e.key)){e.preventDefault();b[(i+(e.key==='ArrowDown'?1:-1)+b.length)%b.length].focus()}});
const setLang=l=>{root.lang=l;$$('[data-lang]').forEach(b=>b.dataset.lang===l?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('.langbtn .cur').textContent=l==='ka'?'ქარ':'EN';
 const d=$('#'+(cur||'home')).dataset;document.title=l==='ka'?d.ka:d.en;if(form)SEATS.forEach((s,i)=>form.place.options[i].textContent=s[l==='ka'?1:2]);orbit?.lang();try{localStorage.setItem('gl-lang',l)}catch(e){}};
$$('[data-lang]').forEach(b=>b.onclick=()=>{setLang(b.dataset.lang);langOpen(false);lb.focus()});
let saved=null;try{saved=localStorage.getItem('gl-lang')}catch(e){}
const ask=new URLSearchParams(location.search);saved=ask.get('lang')||saved; // ?lang=en or ?lang=ka in a link picks the language
setLang(saved==='en'?'en':'ka');
$$('[data-tel]').forEach(a=>{if(CAFE.phone){a.href=tel();a.textContent=CAFE.phone}else a.remove()});
const onScroll=()=>$('.top').classList.toggle('scrolled',scrollY>8);addEventListener('scroll',onScroll,{passive:true});onScroll();
// old links: ?seat=garden picks the table, ?for=friday the next Friday and karaoke
prefill({seat:ask.get('seat'),for:ask.get('for')});
show(location.hash.slice(1),true);
