/* Optional, opt-in GA4. Configure a real measurement ID in az-analytics-config.js. */
(()=>{'use strict';
const key='az-analytics-consent';
const id=window.azAnalyticsConfig?.measurementId||'';
const configured=/^G-[A-Z0-9]+$/.test(id);
let active=false;
const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
const save=v=>{try{localStorage.setItem(key,v)}catch{}};
function enable(){if(!configured||active)return;active=true;window['ga-disable-'+id]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};gtag('js',new Date());gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:'',page_title:document.title});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(s)}
function track(name,params={}){if(active&&read()==='yes'&&typeof window.gtag==='function')window.gtag('event',name,params)}
function choose(v){save(v);if(v==='yes')enable();else if(configured){window['ga-disable-'+id]=true;active=false;}panel?.remove();panel=null;}
let panel=null;
function settings(){if(panel)return;panel=document.createElement('section');panel.setAttribute('aria-label','Analytics preferences');panel.style.cssText='position:fixed;bottom:16px;left:16px;right:16px;max-width:420px;z-index:10000;background:#151A1B;color:#F5F7F5;border:1px solid #B7F34C;border-radius:12px;padding:16px;box-shadow:0 4px 24px #0008';const p=document.createElement('p');p.textContent=configured?'Allow optional analytics to help us improve the website? Your enquiry details are not included.':'Optional analytics is not configured. No analytics data is being sent.';panel.append(p);for(const [label,v] of [['Allow analytics','yes'],['Decline analytics','no']]){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='margin:4px;padding:10px;color:#151A1B;background:#B7F34C;border:0;border-radius:6px;font:inherit';b.addEventListener('click',()=>choose(v));panel.append(b)}document.body.append(panel)}
document.getElementById('azPrivacySettings')?.addEventListener('click',settings);
if(configured){if(read()==='yes')enable();else if(!read())settings()}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a){if(a.hostname==='wa.me')track('whatsapp_click');else if(a.protocol==='mailto:')track('email_click');if(a.dataset.service){const service=['Portfolio website','Landing page','Advertising website'].indexOf(a.dataset.service);if(service>=0)track('select_package',{package_index:service+1})}}});
const status=document.getElementById('formStatus');if(status)new MutationObserver(()=>{if(status.dataset.state==='success'){if(status.textContent.startsWith('Email draft prepared'))track('enquiry_draft_prepared');if(status.textContent.startsWith('Enquiry copied'))track('enquiry_copied')}}).observe(status,{childList:true,subtree:true});
})();