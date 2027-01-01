
(function(){var b=document.body,t=document.getElementById('themeToggle');
try{if(localStorage.getItem('az-proto-theme')==='dark')b.dataset.theme='dark'}catch(e){}
function icon(){t.textContent=b.dataset.theme==='dark'?'☀️':'🌙';t.setAttribute('aria-label',b.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme')}
icon();t.addEventListener('click',function(){b.dataset.theme=b.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('az-proto-theme',b.dataset.theme)}catch(e){}icon()});
var toast=document.getElementById('toast');function show(m){toast.textContent=m;toast.classList.add('show');setTimeout(function(){toast.classList.remove('show')},2600)}
document.querySelectorAll('.filter').forEach(function(f){f.addEventListener('click',function(){var g=f.parentElement;g.querySelectorAll('.filter').forEach(function(x){x.classList.remove('active')});f.classList.add('active');var v=f.dataset.filter;document.querySelectorAll('[data-cat]').forEach(function(c){c.style.display=(v==='all'||c.dataset.cat===v)?'':'none'})})});
var cart=0,cartBtn=document.getElementById('cartBtn');
document.querySelectorAll('[data-add]').forEach(function(x){x.addEventListener('click',function(){cart++;if(cartBtn)cartBtn.textContent='🛒 Cart · '+cart;show(x.dataset.add+' added ✓')})});
if(cartBtn)cartBtn.addEventListener('click',function(){show(cart?cart+' item(s) — checkout form below':'Cart is empty — add an item first');var f=document.getElementById('orderForm');if(f)f.scrollIntoView({behavior:'smooth'})});
var s=document.getElementById('search');if(s)s.addEventListener('input',function(){var q=s.value.toLowerCase();document.querySelectorAll('tbody tr').forEach(function(r){r.style.display=r.textContent.toLowerCase().includes(q)?'':'none'})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();show(f.dataset.demo);f.reset()})});
var add=document.getElementById('addRow');if(add)add.addEventListener('click',function(){var tb=document.querySelector('tbody');if(!tb)return;var tr=document.createElement('tr');tr.innerHTML='<td><b>New record</b><br><span class="mut">Just added in this preview</span></td><td><span class="pill warn">New</span></td><td>Today</td>';tb.prepend(tr);show('New record added ✓')});
})();
