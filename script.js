let count = 0;

function blowCandle(){
if(count>=3) return;
count++;

document.getElementById('f'+count).style.opacity=0;

if(count===3){
document.getElementById('openBtnWrap').classList.remove('hidden');
}
}
