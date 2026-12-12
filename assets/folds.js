function fold(nodes,title,open=false){
 const box=document.createElement('details'), summary=document.createElement('summary')
 box.className='fold'
 nodes[0].before(box)
 summary.append(title)
 box.append(summary,...nodes)
 box.open=open
 return box
}
document.querySelectorAll('.panel .blk').forEach(block=>{
 const label=block.querySelector('.label')
 if(label && !block.querySelector('.chips')) fold([block],label.textContent,'open' in block.dataset), label.remove()
})
document.querySelectorAll('.hl .card').forEach(card=>{
 const body=[...card.querySelectorAll(':scope > p,:scope > .chips')]
 if(body.length)fold(body,card.closest('#projects')?'Project details':'How I did it')
})
const weeks=[...document.querySelectorAll('.weeks > div')]
if(weeks.length>3){
 const rest=document.createElement('div')
 weeks[0].parentElement.after(rest)
 rest.className='weeks'
 rest.append(...weeks.slice(3))
 const box=fold([rest],'Show all '+weeks.length+' weeks')
 box.ontoggle=()=>box.firstChild.textContent=box.open?'Show fewer weeks':'Show all '+weeks.length+' weeks'
}
const sections=[...document.querySelectorAll('article section[id]')]
function reveal(hash){
 const s=sections.find(el=>'#'+el.id===hash)
 if(s){s.querySelector('details').open=true;s.scrollIntoView()}
}
document.querySelectorAll('.toc a').forEach(a=>a.addEventListener('click',()=>reveal(a.hash)))
addEventListener('hashchange',()=>reveal(location.hash))
reveal(location.hash)
