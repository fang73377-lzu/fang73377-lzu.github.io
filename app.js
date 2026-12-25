const one=(s,scope=document)=>scope.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const asset=id=>'media/'+id+'.webp'
// Use small WebP variants for the grid and photo stack. The viewer always uses asset().
const previewWidths = {"covers/reborn":[320,560],"7769":[320,560],"6865":[512],"4933":[512],"7479":[480,824],"4551":[480,824],"7567":[480,824],"1527":[720,1140],"6861":[480,824],"4213":[480,824],"7303":[480,824],"579":[672],"7661":[480,824],"7203":[480,824],"7383":[288,512],"7391":[288,512],"7653":[512]}
const photoSizes = {"1073":[1396,724],"1527":[1550,872],"3983":[1550,674],"4213":[1254,1254],"4217":[1550,775],"4221":[1254,1254],"4327":[1550,1069],"4551":[1071,1068],"4933":[1254,1254],"4955":[1550,872],"579":[1207,1303],"5975":[1550,870],"6607":[1254,1254],"6861":[1536,1024],"6865":[1254,1254],"7137":[1550,1550],"7199":[910,1365],"7203":[1550,949],"7207":[1550,948],"7211":[1033,1550],"7299":[877,1280],"7303":[1550,1108],"7307":[877,1280],"7379":[647,513],"7383":[1163,1550],"7391":[1163,1550],"7475":[1550,1033],"7479":[1550,1192],"7563":[1550,1033],"7567":[1550,1035],"7571":[1550,1034],"7653":[1350,1365],"7657":[1550,1275],"7661":[1450,1192],"7769":[1079,1527],"811":[700,724]}
const preview = (id, width) => 'media/preview/'+id+'-'+width+'.webp'
const stackSrc = id => typeof id==='string' ? asset('stack/'+id) : preview(id, id===7391 ? 512 : previewWidths[id][0])

function requestImage(img){
 const id=img.dataset.image
 if(!id||img.hasAttribute('src'))return
 const widths=previewWidths[id]
 const isCover=!!img.closest('.cover')
 if(widths){
  const sources=widths.map(w=>preview(id,w)+' '+w+'w')
  if(!isCover)sources.push(asset(id)+' '+photoSizes[id][0]+'w')
  // Measure the displayed width after layout.
  img.sizes=Math.ceil(img.offsetWidth||window.innerWidth)+'px'
  img.srcset=sources.join(', ')
  img.onerror=()=>{
   img.onerror=null
   img.removeAttribute('srcset')
   img.src=asset(id)
  }
 }
 img.src=widths?preview(id,widths[0]):asset(id)
}

function nearViewport(root,margin){
 if(!('IntersectionObserver' in window))return null
 return new IntersectionObserver((entries,observer)=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting||!target.isConnected)continue
   observer.unobserve(target)
   target.querySelectorAll('img[data-image]').forEach(requestImage)
  }
 },{root,rootMargin:margin+'px 0px'})
}
const coverObserver=nearViewport(null,180)
function watchImages(selector,observer){
 observer?.disconnect()
 for(const el of all(selector)){
  if(observer)observer.observe(el)
  else el.querySelectorAll('img[data-image]').forEach(requestImage)
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const projects=[
 {id:'joyce',name:'Joyce',en:'The Weary Mushroom',tag:'Character Design',cat:'Illustration',cover:['covers/joyce'],text:'Joyce is a shy mushroom whose cap hangs over her eyes like a heavy fringe. She loves falling asleep on her orange sofa with music playing. Bob, a tiny red mushroom who grew from one of her spores, keeps watch while she naps.',pics:[[1527,'Joyce tote bag, plush charm and mug'],[811,'Joyce with her tiny companion, Bob'],[1073,'Two outfits for Joyce']],page:4,boards:['Joyce asleep on her sofa','Character story and turnaround','Eight illustrated reactions','Costume studies','Animation storyboard and paper puppet set','Joyce merchandise']},
 {id:'reborn',name:'Life Reborn',en:'Three Snakes, One Head',tag:'Logo Design',cat:'Branding',cover:['covers/reborn'],text:'I paired the Celtic triple spiral with the shared forms of the Three Hares motif in Dunhuang. The three coils meet in a small triangle that becomes a single snake head. Vermilion scales trace the direction of each spiral.',pics:[[4217,'Notebook, envelope, bookmarks and poster'],[4213,'Gold-edged enamel brooch'],[4221,'Triple spiral tote bag'],[3983,'Life Reborn poster on display']],page:10,boards:['Three snakes sharing a head','Motif research and sketches','Logo variations and color palette','Poster design','Brooch and stationery details']},
 {id:'iris',name:'Forest of Light Particles',en:'The First Flower After a Wildfire',tag:'Blind Box Design',cat:'Packaging',cover:[4551],text:'I imagined an iris as the first flower to bloom after a forest fire. Its three petals gave me a triangular outline to fill with pink and violet. Bright dots scatter across the dark blue box. For this group assignment, I designed the blind box packaging and the stamps.',pics:[[4327,'Iris blind boxes from three angles'],[4933,'Iris and daisy postage stamps']],page:15,boards:['Finished blind box packaging','The shape of an iris','Color and pattern studies','Packaging dieline and side panels','Floral stamp series']},
 {id:'berry',name:'Wild Strawberry',en:'The Record Under the Tree',tag:'Band Identity',cat:'Branding',cover:['covers/berry'],text:'I took my camera back to a path I used to walk as a child. A bench curled around a tree like a vinyl record on a turntable. That photograph became the album cover. On the band’s logo, six stars reach for one another, one for each member.',pics:[[6861,'Album sleeve with a gold vinyl record'],[6607,'The record under the tree'],[6865,'Strawberry, star and vinyl enamel pins'],[5975,'The circular bench reimagined as a record']],page:20,boards:['Band introduction and logo','Inspiration map and field photography','Album cover development','Logo sketches and final design','Album and enamel pin set']},
 {id:'scarf',name:'Lotus Ceiling',en:'A Dunhuang Caisson in Silk',tag:'Silk Scarf',cat:'Objects',cover:[7661],text:'Unfolded, the scarf reveals a lotus at the center of a painted ceiling pattern. When the silk is folded or worn, the petals, vines and bands of color at its edges form a different composition.',pics:[[7657,'Lotus scarf against a green background'],[7653,'The scarf held open'],[7661,'Detail of the pattern in folded silk'],[7137,'Silk hanging from a hand']],page:31,boards:['The lotus scarf displayed and worn']},
 {id:'aura',name:'AuraFlow',en:'Energy Drink',tag:'Can Design',cat:'Packaging',cover:[7203],text:'The same sweeping curves wrap around both cans. On silver, I used a bright mix of orange and yellow. On the dark can, the curves shift between purple and green.',pics:[[7203,'Two colorways for AuraFlow'],[7211,'Silver can by the pool'],[7199,'Dark can with purple and green curves'],[7207,'Poolside product display with ice bucket']],page:26,boards:['Energy drink packaging and product photography']},
 {id:'pony',name:'Brother Pony',en:'One Pony, Two Moods',tag:'Illustration',cat:'Illustration',cover:[7391,7383],text:'A toothy grin in blue, a startled gallop in red. I drew the same pony in two very different moods, then adapted each illustration for a small scented sachet.',pics:[[7391,'Grinning pony on a blue background'],[7383,'Galloping pony on a red background'],[7379,'Front and back of the orange sachet']],page:28,boards:['Pony illustrations and scented sachets']},
 {id:'beasts',name:'Beasts of Dunhuang',en:'Auspicious Animals at Play',tag:'Ludo & Stickers',cat:'Objects',cover:[7567],text:'Four auspicious animals from Dunhuang occupy the four corners of a Ludo board. Each has a color to guide it along its path. I also turned the individual animal motifs into round stickers.',pics:[[7567,'Ludo board with four animal motifs'],[7571,'Colorful animal stickers'],[7563,'Four illustrated animal designs']],page:30,boards:['Game board, stickers and packaging']},
 {id:'silk-road',name:'Silk Road in Bloom',en:'Floral Journey Along the Silk Road',tag:'Label Design',cat:'Packaging',cover:[7303],text:'A caravan crosses a distant ridge behind the fine outlines of flowers. I wrapped the two layers of this landscape around a jar in two colorways, terracotta and sage.',pics:[[7303,'Caravan and floral outlines in terracotta'],[7299,'Sage label on a jar'],[7307,'Terracotta label on a jar']],page:27,boards:['Two colorways for the Silk Road labels']},
 {id:'meditation',name:'Meditating for Business',en:'A Study in Gold and Red',tag:'Postcard',cat:'Objects',cover:[7479],text:'Deep red sets off the warm yellow folds of the robe. I framed the figure with a strip of intricate ornament, using gold foil to catch the light as the postcard turns.',pics:[[7479,'Foil-stamped postcard in warm light'],[7475,'Front and back of the postcard']],page:29,boards:['Postcard and original illustration']},
 {id:'movie',name:'Movie Time Is Up',en:'An Evening at the Movies',tag:'Poster Design',cat:'Illustration',cover:[7769],text:'I placed black-and-white film stills along the sides of the poster and let the hand-drawn title tumble through the crowd in yellow and pink.',pics:[[7769,'Poster for a film screening']],page:32,boards:['Film screening poster and portfolio closing page']}
]
const deck=[['joyce','Joyce','Joyce asleep on an orange sofa beneath the words “I’m tired”'],['berry','Wild Strawberry','Wild Strawberry logo and white lettering over a photograph'],[7653,'Lotus','Lotus silk scarf'],['reborn','Life Reborn','Life Reborn logo with three green and red spirals'],[4933,'Iris','Flower stamps'],[7391,'Brother Pony','Brother Pony illustration']]
let pos=0,busy=false
const prints=one('.prints'),stack=one('.stack')
function photo(i){
 const [id,title,description]=deck[(i+deck.length)%deck.length]
 return '<span class="print" aria-hidden="true"><span class="art '+(typeof id==='string'?id:'')+'"><img decoding="async" src="'+stackSrc(id)+'" alt="'+description+'"></span><span class="legend hand">'+title+'<svg viewBox="0 0 34 32"><path d="M18 27C13 21 2 15 3 8 5-1 15 5 17 12 18 3 30 0 31 9 32 15 24 22 18 27Z" fill="none" stroke="#15120b" stroke-linecap="round" stroke-width="2.5"/></svg></span></span>'
}
function displayPhotos(){
 prints.innerHTML=photo(pos+2)+photo(pos+1)+photo(pos)
 one('#photoStatus').textContent=deck[pos][2]
}
displayPhotos()
async function turn(step=1){
 if(busy)return
 busy=true
 const front=prints.lastElementChild
 const img=new Image();img.src=stackSrc(deck[(pos+(step>0?3:-1)+deck.length)%deck.length][0])
 if(!reduced.matches){
  stack.classList.add('flipping')
  await front.animate([{},{transform:'translate('+(step*70)+'%, -8%) rotate('+(step*20)+'deg)',opacity:0}],{duration:275,easing:'ease-in',fill:'forwards'}).finished
 }
 pos=(pos+step+deck.length)%deck.length
 displayPhotos()
 if(!reduced.matches) prints.lastElementChild.animate([{transform:'translate(17%,0) rotate(15deg)'},{}],{duration:290,easing:'ease-out'})
 stack.classList.remove('flipping')
 busy=false
}
function swipe(node,action){
 let start,ignore=false
 node.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];ignore=false})
 node.addEventListener('pointerup',e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1]
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.45){ignore=true;action(dx<0?1:-1)}
  start=null
 })
 node.addEventListener('click',e=>{if(ignore){e.stopImmediatePropagation();ignore=false}},true)
}
swipe(stack,turn)
stack.addEventListener('click',()=>turn())
const filters=['All','Illustration','Branding','Packaging','Objects']
const grid=one('.grid'),detail=one('#detail'),viewer=one('#viewer'),area=one('.v-area')
let active=0,visible=projects,current,slides=[],index=0
function filter(n){
 active=n
 all('.filters button').forEach((btn,j)=>btn.setAttribute('aria-pressed',n===j))
 visible=projects.filter(p=>!n||p.cat===filters[n])
 grid.innerHTML=visible.map(p=>'<a href="#work/'+p.id+'" class="tile"><span class="cover '+p.id+'">'+p.cover.map(id=>'<img data-image="'+id+'" decoding="async" alt="">').join('')+'</span><span class="cap"><strong>'+p.name+'</strong><small>'+p.tag+'</small></span></a>').join('')
 watchImages('.tile',coverObserver)
}
filters.forEach((f,n)=>{const b=document.createElement('button');b.textContent=f;b.onclick=()=>filter(n);one('.filters').append(b)})
filter(0)
const fullName=p=>p.name+' · '+p.tag
const detailObserver=nearViewport(detail,350)
detail.addEventListener('close',()=>detailObserver?.disconnect())
function show(p){
 current=p
 const next=visible[(visible.indexOf(p)+1)%visible.length]||projects[0]
 slides=[...p.pics,...p.boards.map((t,n)=>['pages/'+(p.page+n),t])]
 const picture=([src,alt],i)=>{
  const [w,h]=photoSizes[src]||[1920,1080]
  const wide=i===0&&p.id!=='pony'
  return '<button class="'+(wide?'wide':'')+'" data-pic="'+i+'" aria-label="Enlarge '+alt+'"><img style="aspect-ratio:'+w+'/'+h+'" data-image="'+src+'" decoding="async" alt="'+alt+'"></button>'
 }
 one('.detail-bar span').textContent=fullName(p)
 one('.return').textContent=active?'Back to work':'All work'
 one('article').innerHTML='<div class="lead"><div><small>'+p.tag+'</small><h2 id="detailTitle">'+p.name+'</h2><span class="hand">'+p.en+'</span></div><p>'+p.text+'</p></div><div class="pictures">'+p.pics.map(picture).join('')+'</div><h3 class="subheading">Portfolio Pages</h3><div class="boards">'+slides.slice(p.pics.length).map((s,i)=>picture(s,i+p.pics.length)).join('')+'</div><a class="next-project" href="#work/'+next.id+'">Next project<b>'+next.name+'</b></a>'
 all('[data-pic]').forEach(btn=>btn.onclick=()=>{viewer.showModal();view(+btn.dataset.pic)})
 if(!detail.open)detail.showModal()
 detail.scrollTop=0
 watchImages('article [data-pic]',detailObserver)
 one('.return').focus({preventScroll:true})
}
function route(){
 const p=projects.find(p=>location.hash==='#work/'+p.id)
 if(viewer.open)viewer.close()
 if(p){show(p);return}
 if(detail.open)detail.close()
}
function leaveDetail(){
 if(detail.open)detail.close()
 history.replaceState(null,'','#works')
 if(!one('.grid').getBoundingClientRect().top||one('#works').getBoundingClientRect().top>innerHeight*.7)one('#works').scrollIntoView()
}
window.addEventListener('hashchange',route)
detail.addEventListener('cancel',e=>{e.preventDefault();leaveDetail()})
one('article').addEventListener('click',e=>{
 const link=e.target.closest('.next-project')
 if(!link)return
 e.preventDefault()
 history.replaceState(null,'',link.hash)
 route()
})
route()
function zoom(big){
 area.classList.toggle('big',big)
 one('.zoom').textContent=big?'Zoom out':'Zoom in'
 area.scrollLeft=big?(area.scrollWidth-area.clientWidth)/2:0
 area.scrollTop=big?(area.scrollHeight-area.clientHeight)/2:0
}
function view(i){
 index=(i+slides.length)%slides.length
 zoom(false)
 const [src,alt]=slides[index]
 one('img',area).src=asset(src);one('img',area).alt=alt
 one('.v-panel span').textContent=(index+1)+' / '+slides.length
}
one('.prev').onclick=()=>view(index-1)
one('.next').onclick=()=>view(index+1)
one('.zoom').onclick=area.onclick=()=>zoom(!area.classList.contains('big'))
swipe(area,step=>{if(!area.classList.contains('big'))view(index+step)})
viewer.onkeydown=e=>{if(e.key==='ArrowRight')view(index+1);if(e.key==='ArrowLeft')view(index-1)}
all('[data-close]').forEach(b=>b.onclick=()=>{let d=b.closest('dialog');if(d===detail)leaveDetail();else d.close()})
const contact=one('#contact')
all('[data-contact]').forEach(b=>b.onclick=()=>{one('#copy span').textContent='Copy email';contact.showModal()})
contact.onclick=e=>{if(e.target===contact){let r=contact.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)contact.close()}}
one('#copy').onclick=async()=>{
 const label=one('#copy span')
 try{await navigator.clipboard.writeText(one('.email').textContent);label.textContent='Copied!'}
 catch{const rng=document.createRange();rng.selectNodeContents(one('.email'));let sel=window.getSelection();sel.removeAllRanges();sel.addRange(rng);label.textContent=document.execCommand('copy')?'Copied!':'Select to copy'}
}
one('.card').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}
