const projects = [
  {
    title: 'Bookworm', type: 'Mobile app', tools: 'Flutter · Dart',
    description: 'A reading journal for books and audiobooks. Browse the shelf by year, track reading time and save new words as you go.',
    url: 'https://play.google.com/store/apps/details?id=com.busterlock.bookworm&hl=en_GB',
    layout: 'phones',
    screens: [['shelf','Books by year'],['dashboard','Reading dashboard'],['now','Currently reading'],['words','Vocabulary'],['edit','Book details']]
  },
  {
    title: 'Trail Chasers', type: 'Arena game', tools: 'Godot · GDScript',
    description: 'Four bikes, three lives each, and a trail that can take you out. Cut off rivals, grab power-ups and watch your own back.',
    url: 'https://cantuariamarco.itch.io/trail-chasers',
    layout: 'game',
    screens: [['arena','Arena gameplay'],['menu','Early menu · Neon League']]
  }
]
const descriptions = {
  shelf: 'A two-column shelf groups finished books by year. Each cover shows its title, author, genre and rating.',
  dashboard: 'The dashboard counts 32 books this year, including seven audiobooks. A reading history lists the days spent on each title.',
  now: 'Fall of Civilizations by Paul Cooper appears under Reading Now, above the finished books for 2026.',
  words: 'A vocabulary page pairs words such as “unerringly” and “blithely” with their definitions.',
  edit: 'The book editor shows reading dates, cover selection, a five-star rating and switches for read status and audiobook format.',
  arena: 'Four bikes start near the corners of a floating grid with gaps. A pink bike turns, leaving a bright trail. Each player has a round counter and three life indicators.',
  menu: 'The Neon League menu offers quick start, rules, hosting and joining a game. A key explains speed boost, ghost mode, extra life, longer trails and trail shields.'
}
const get = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
let current, index
function show(step){
  const list = current.screens
  index = (index + step + list.length) % list.length
  const [file,label] = list[index]
  get('shot').src = 'images/'+file+'.webp'
  get('shot').alt = current.title+' — '+label
  get('detail').textContent = descriptions[file] || label
  get('caption').textContent = label+' · '+(index+1)+' of '+list.length
}
for(const project of projects){
  const card = document.createElement('article')
  card.className='card'
  const openGallery = () => {
    current=project
    index=0
    get('title').textContent=project.title
    show(0)
    dialog.showModal()
  }
  const galleryButton = document.createElement('button')
  galleryButton.className='card-gallery'
  galleryButton.type='button'
  galleryButton.setAttribute('aria-haspopup','dialog')
  galleryButton.setAttribute('aria-label','View '+project.title+' screenshots')
  galleryButton.innerHTML = '<span class="cover '+project.layout+'">'+project.screens.slice(0,project.layout==='phones'?2:1).map(([file])=>'<img alt="" src="images/'+file+'.webp">').join('')+'</span>'
  galleryButton.onclick=openGallery

  const title = document.createElement('a')
  title.className='project-title'
  title.href=project.url
  title.innerHTML='<strong>'+project.title+' <b aria-hidden="true">↗</b></strong>'

  const summary = document.createElement('button')
  summary.className='card-summary'
  summary.type='button'
  summary.textContent=project.description
  summary.setAttribute('aria-label','View '+project.title+' screenshots')
  summary.onclick=openGallery

  const metadata = document.createElement('small')
  metadata.textContent=project.type+'　/　'+project.tools
  card.append(galleryButton,metadata,title,summary)
  get('grid').append(card)
}
get('close').onclick=()=>dialog.close()
get('prev').onclick=()=>show(-1)
get('next').onclick=()=>show(1)
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft') show(-1)
  if(e.key==='ArrowRight') show(1)
}
const settings = ['large','contrast','still','peach']
const storageKey = 'marco-portfolio-display-v1'
function applyPreferences(){
  const saved = {}
  for(const name of settings){
    saved[name] = get(name).checked
    document.body.classList.toggle(name,saved[name])
  }
  get('peach').disabled = saved.contrast
  try { localStorage.setItem(storageKey,JSON.stringify(saved)) } catch {}
}
let initial = {}
try { initial = JSON.parse(localStorage.getItem(storageKey)) || {} } catch {}
for(const name of settings){
  get(name).checked = initial[name] === true
  get(name).onchange = applyPreferences
}
applyPreferences()
get('reset').onclick=()=>{
  for(const name of settings) get(name).checked=false
  applyPreferences()
}
get('access').onclick=()=>{
  const panel=get('options')
  panel.hidden=!panel.hidden
  get('access').setAttribute('aria-expanded',String(!panel.hidden))
}
get('options').onkeydown=e=>{
  if(e.key==='Escape'){
    get('access').click()
    get('access').focus()
  }
}
