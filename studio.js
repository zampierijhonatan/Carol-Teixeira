const looks=[
 [8,'Branco leitoso','Delicados','Leitoso','#fff3e8','reel/DgyP5kcK1qH'],
 [7,'Verde profundo','Intensos','Brilho intenso','#163632','reel/Dg6D5NPqBmV'],
 [16,'Azul perolado','Delicados','Perolado','#92a7ce','reel/DgD27ZjKC5G'],
 [14,'Rosa translúcido','Com detalhes','Translúcido','#efc1bc','p/DggdtnjjNsM'],
 [13,'Azul intenso','Intensos','Brilho intenso','#25228b','reel/DgiwmvdS0LW'],
 [11,'Menta com detalhe','Com detalhes','Nail art','#ace4dc','reel/DgqmGziy9xu']
];
const $=id=>document.getElementById(id);
let current=0,selected=null;
function show(n){
 current=(n+looks.length)%looks.length;
 const [id,name]=looks[current];
 $('counter').textContent='0'+(current+1)+'　/　06';
 $('shade').textContent=name;
 const image=new Image();
 image.alt='Unhas em '+name.toLowerCase();
 image.onload=()=>{
   if(looks[current][0]!==id)return;
   const old=$('campaign').firstElementChild;
   if(old.src===image.src && old.parentElement.childElementCount===1)return;
   $('campaign').append(image);
   const transition=image.animate([{opacity:0},{opacity:1}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:430});
   transition.onfinish=()=>{while(image.previousElementSibling)image.previousElementSibling.remove()};
 };
 image.src=id+'.jpg';
}
show(0);
$('next').onclick=()=>show(current+1);
$('back').onclick=()=>show(current-1);
let start;
$('inicio').ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
$('inicio').ontouchend=e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX;
 const dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>Math.max(48,1.5*Math.abs(dy)))show(current+(dx<0?1:-1));
 start=null;
};
const modal=document.querySelector('dialog');
document.querySelector('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function inspect(look){
 const [id,name,,finish]=look;
 $('zoom').src=id+'.jpg';
 $('zoom').alt='Unhas em '+name.toLowerCase();
 $('lookTitle').textContent=name;
 $('finish').textContent=finish;
 $('use').onclick=()=>{selected=look;update();modal.close();location.hash='agenda';$('agenda').scrollIntoView()};
 modal.showModal();
}
for(const look of looks){
 const [id,name,group,finish,color]=look;
 const b=document.createElement('button');
 b.dataset.group=group;
 b.innerHTML='<img loading="lazy" src="'+id+'.jpg" alt=""><span><i style="background:'+color+'"></i>'+name+'</span><small>'+finish+'</small>';
 b.onclick=()=>inspect(look);
 $('grid').append(b);
}
const filters=document.querySelectorAll('.filters button');
filters.forEach((btn,index)=>btn.onclick=()=>{
 filters.forEach(f=>f.setAttribute('aria-pressed',f===btn));
 for(const b of $('grid').children)b.hidden=!!index&&b.dataset.group!==btn.textContent;
});
function update(){
 const service=document.querySelector('input:checked').value;
 let message='Oi, Carol! '+(service?'Queria consultar valores e horários para '+service+'.':'Pode me ajudar a escolher entre blindagem e esmaltação em gel?');
 if(selected){
   const [id,name,,,,path]=selected;
   $('mini').hidden=false;
   $('mini').src=id+'.jpg';
   $('selection').textContent=name;
   $('change').textContent='Trocar';
   message+=' Gostei desta referência em '+name.toLowerCase()+': https://www.instagram.com/studiocarolaineteixeira/'+path+'/';
 }
 $('whats').href='https://wa.me/5519998099661?text='+encodeURIComponent(message);
}
document.querySelectorAll('[data-service]').forEach(a=>a.onclick=()=>{
 document.querySelector('input[value="'+a.dataset.service+'"]').checked=true;update();
});
document.querySelector('fieldset').onchange=update;
update();

