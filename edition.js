(()=>{
const filters=document.querySelector('.catalogue .filterbar');
if(filters){
 filters.hidden=false;
 const items=[...document.querySelectorAll('.rows a')];
 filters.onclick=e=>{
 const selected=e.target.closest('button');if(!selected)return;
 for(const b of filters.children)b.setAttribute('aria-pressed',b===selected);
 const group=selected.dataset.group;let n=0;
 for(const item of items){item.hidden=group!=='all'&&!item.dataset.kind.split(' ').includes(group);if(!item.hidden)n++}
 document.querySelector('#total').textContent=n+' 个项目';
 };
}
const tabs=document.querySelector('.pals .filterbar');
if(tabs){
 tabs.hidden=false;function pick(i){
 for(const b of tabs.children)b.setAttribute('aria-pressed',b.dataset.pal===i);
 for(const el of document.querySelectorAll('.pals article'))el.hidden=el.id!=='pal-'+i;
 }
 tabs.onclick=e=>{if(e.target.dataset.pal)pick(e.target.dataset.pal)};pick('0');
}
for(const link of document.querySelectorAll('[data-watch]')){
 link.addEventListener('click',ev=>{
 if(ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
 const player=document.querySelector('#films .player');if(!player)return;
 ev.preventDefault();
 const v=player.querySelector('video');
 if(v)v.play().catch(()=>{});else player.querySelector('.player-launch')?.click();
 player.scrollIntoView({block:'center',behavior:'instant'});
 });
}
})();
