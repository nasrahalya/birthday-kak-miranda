const msg = `Dear kak Miranda,

Selamat ulang tahun ya kak 🎂✨

Terima kasih sudah selalu ada 💛`;

let i=0;

function type(){
const el=document.getElementById('typedText');
if(i<msg.length){
el.innerHTML+=msg.charAt(i);
i++;
setTimeout(type,30);
}
}

function launchConfetti(){
for(let i=0;i<120;i++){
const c=document.createElement('div');
c.style.position='fixed';
c.style.left=Math.random()*100+'vw';
c.style.top='0';
c.style.width='6px';
c.style.height='6px';
c.style.background='gold';
c.style.animation='fall 2s linear';
document.body.appendChild(c);
setTimeout(()=>c.remove(),2000);
}
}

document.addEventListener('DOMContentLoaded',type);
