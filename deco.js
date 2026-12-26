// زخارف فقط: لا تغيّر أي وظيفة
(()=>{const add=(el,n,c)=>{const i=new Image();i.src=`assets/decor/${n}.svg`;i.alt='';i.className='dc '+c;el.append(i)};
document.querySelectorAll('.page').forEach((p,i)=>{add(p,i%2?'clip':'flower','a'+(i%2?'':' f'));add(p,'flower','b');if(i%2==0)add(p,'stamp','s')});
const l=document.querySelector('#lock');add(l,'flower','a f');add(l,'flower','b f');add(l,'stamp','s')})();
