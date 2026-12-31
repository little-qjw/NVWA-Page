const players=document.querySelectorAll('.film video')
for(const movie of players){
  const watch=movie.parentElement.querySelector('.watch')
  watch.hidden=false
  movie.controls=false
  watch.onclick=()=>{
    watch.hidden=true
    movie.controls=true
    movie.play().catch(()=>{movie.controls=true})
    movie.focus({preventScroll:true})
  }
  movie.onplay=()=>{
    for(const other of players)if(other!==movie&&!other.paused)other.pause()
  }
  movie.onended=()=>{watch.hidden=false;movie.controls=false;movie.load()}
}
const pending=document.querySelectorAll('.pending')
function dismiss(){
  for(const el of pending)el.classList.remove('shown')
}
for(const el of pending){
  el.onclick=()=>{
    dismiss()
    el.classList.add('shown')
  }
  el.onblur=el.onmouseleave=dismiss
}
document.addEventListener('pointerdown',dismiss)
document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
