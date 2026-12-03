(()=>{
const base=new URL('./',document.currentScript.src);
function link(rel,href){if(!document.querySelector('link[rel="'+rel+'"]')){const l=document.createElement('link');l.rel=rel;l.href=new URL(href,base);document.head.append(l);}}
link('manifest','manifest.webmanifest');link('apple-touch-icon','icon-192.png');
if(!document.querySelector('meta[name="theme-color"]')){const m=document.createElement('meta');m.name='theme-color';m.content='#181126';document.head.append(m);}
if('serviceWorker' in navigator)navigator.serviceWorker.register(new URL('sw.js',base)).catch(console.error);
let promptEvent;let installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
function mount(){if(installed||document.getElementById('ng-install'))return;const b=document.createElement('button');b.id='ng-install';b.textContent='↓ Установить NekoGo';b.style.cssText='display:block;margin:12px auto;padding:12px 18px;border:1px solid #a879ff;border-radius:12px;background:#302343;color:white;font:600 14px system-ui;cursor:pointer';const target=document.querySelector('header');if(target)target.append(b);else document.body.prepend(b);b.onclick=async()=>{if(promptEvent){const p=promptEvent;promptEvent=null;try{await p.prompt();const r=await p.userChoice;if(r.outcome==='accepted')b.remove();}catch{alert('Открой меню браузера и выбери установку приложения.');}}else{alert(/iPhone|iPad|iPod/i.test(navigator.userAgent)?'Открой сайт в Safari → Поделиться → На экран «Домой».':'Открой сайт в Chrome → меню ⋮ → Установить приложение или Добавить на главный экран.');}};}
window.addEventListener('appinstalled',()=>{installed=true;document.getElementById('ng-install')?.remove();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
