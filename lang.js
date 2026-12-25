(function(){var d=document.documentElement,a=d.dataset.langs.split(' '),s;try{s=localStorage.getItem('lang')}catch(e){}
var q=new URLSearchParams(location.search).get('lang'),n=(navigator.language||'en').slice(0,2),l=[q,s,n,'en'].filter(function(x){return a.indexOf(x)>=0})[0];
function set(x){d.dataset.l=x;d.lang=x;document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.value===x)})}
if(q===l)try{localStorage.setItem('lang',l)}catch(e){}
set(l);document.addEventListener('DOMContentLoaded',function(){set(l);document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){l=b.value;try{localStorage.setItem('lang',l)}catch(e){}set(l)}})})})();
