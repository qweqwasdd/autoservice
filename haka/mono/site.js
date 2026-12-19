const rows = [...document.querySelectorAll('.services button')]
const total = document.querySelector('output')
const booking = document.querySelector('.book')
const base = booking.href
const selected = new Set()
function toggle(row, on) {
  row.setAttribute('aria-pressed', on)
  if (on) selected.add(row)
  else selected.delete(row)
}
rows.forEach((row, i) => row.onclick = () => {
  const add = !selected.has(row)
  // Один вариант стрижки. Комплекс включает бороду.
  if (add) [[1,3],[0,2,3],[1],[0,1]][i]?.forEach(j => toggle(rows[j],false))
  toggle(row,add)
  const sum = [...selected].reduce((n,r) => n + Number(r.value),0)
  total.textContent = sum ? sum.toLocaleString('ru-RU') + ' ₽' : ''
  document.querySelector('.reset').hidden = !sum;
  const names = [...selected].map(r => r.firstElementChild.textContent.toLowerCase())
  booking.href = !sum ? base : base + '?text=' + encodeURIComponent('Здравствуйте! Хочу записаться. Услуги — ' + names.join(', ') + '. Когда есть свободное время?')
})


const menu = document.querySelector('dialog')
document.querySelector('#open').onclick = () => menu.showModal()
menu.onclick = e => { if(e.target.closest('button,a')) menu.close() }
document.querySelector('.reset').onclick = () => {
  for(const row of [...selected]) row.click()
}
const jump = document.querySelector('.jump')
const root = document.documentElement
function progress(){
  const p = Math.min(1,Math.max(0,scrollY/document.querySelector('#home').offsetHeight))
  root.style.setProperty('--p',p)
  const back = p > .72
  jump.href = back ? '#home' : '#prices'
  jump.setAttribute('aria-label',back?'К началу':'К услугам')
  jump.classList.toggle('back',back)
}
addEventListener('scroll',progress,{passive:true})
addEventListener('resize',progress)
progress()
const locationPanel = document.querySelector('#location')
const dock = document.querySelector('.dock')
function dockContrast(){
  const rect = locationPanel.getBoundingClientRect()
  const y = dock.getBoundingClientRect().top + dock.offsetHeight / 2
  dock.classList.toggle('inverse', rect.top < y && rect.bottom > y)
}
addEventListener('scroll',dockContrast,{passive:true})
addEventListener('resize',dockContrast)
dockContrast()
