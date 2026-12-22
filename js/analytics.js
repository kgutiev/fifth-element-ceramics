/* Shared analytics; no personal data in event parameters. */
(function(w,d){
 if(location.hostname !== '5elementceramics.ru') return;
 w.ym=w.ym||function(){(w.ym.a=w.ym.a||[]).push(arguments)};
 w.ym.l=Date.now();
 var s=d.createElement('script');s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js';d.head.appendChild(s);
 w.ym(115282327,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
 w.ceramicsGoal=function(name,params){w.ym(115282327,'reachGoal',name,params||{});};
 d.addEventListener('click',function(e){
 var a=e.target.closest('a');if(!a)return;
 var goal=a.dataset.goal;
 if(!goal && a.hostname==='t.me') goal=a.searchParams.has('direct')?'contact_click':'telegram_click';
 if(goal)w.ceramicsGoal(goal,a.dataset.product?{product:a.dataset.product}:{});
 });
})(window,document);
