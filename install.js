// Shows an "Install app" button so the site can be added to a phone's home screen like an app.
(function(){
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;if(standalone)return;
  var dp=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  var b=document.createElement('button');b.type='button';b.id='install-app';b.textContent='Install app';b.hidden=!ios;
  b.style.cssText='position:fixed;right:14px;bottom:14px;z-index:50;box-shadow:0 4px 14px rgba(0,0,0,.25);border-radius:999px;padding:.7rem 1.1rem';
  document.body.appendChild(b);
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;b.hidden=false});
  addEventListener('appinstalled',function(){b.hidden=true});
  b.onclick=function(){
    if(dp){dp.prompt();dp.userChoice.then(function(){dp=null;b.hidden=true})}
    else alert(ios?'To install: tap the Share button in Safari, then choose "Add to Home Screen".':'To install: open your browser menu (the three dots) and choose "Install app" or "Add to Home screen".');
  };
})();
