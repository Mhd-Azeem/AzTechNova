/* Progressive enhancement: native validation remains available without JavaScript. */
(()=>{
  const form=document.getElementById('contactForm');
  const status=document.getElementById('formStatus');
  const copy=document.getElementById('azCopy');
  const submit=form.querySelector('[type=submit]');
  const fields=[...form.querySelectorAll('input,select,textarea')];
  let busy=false;
  function announce(state,message){status.dataset.state=state;status.textContent=message;}
  fields.forEach(field=>{
    const error=document.createElement('span');
    error.id=field.id+'Error';error.className='az-field-error';error.hidden=true;
    field.after(error);
    field.setAttribute('aria-describedby',[field.getAttribute('aria-describedby'),error.id].filter(Boolean).join(' '));
    function refresh(){
      if(field.required && field.type!=='email') field.setCustomValidity(field.value.trim()?'':'Please complete this field.');
      const invalid=!field.validity.valid;
      field.setAttribute('aria-invalid',String(invalid));error.hidden=!invalid;
      error.textContent=invalid?field.validationMessage:'';
      return !invalid;
    }
    field.addEventListener('input',()=>{if(field.hasAttribute('aria-invalid'))refresh();});
    field.addEventListener('change',()=>{if(field.hasAttribute('aria-invalid'))refresh();});
    field.azValidate=refresh;
  });
  function validate(){
    const valid=fields.map(field=>field.azValidate()).every(Boolean);
    if(!valid){announce('error','Please correct the highlighted fields before preparing or copying your enquiry.');fields.find(field=>!field.validity.valid).focus();}
    return valid;
  }
  function enquiry(){const d=new FormData(form);return {subject:'AZ TechNova enquiry: '+d.get('service'),body:`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\nCurrency: ${window.azPricing?.currency||'LKR'}\nBudget: ${d.get('budget')||'Not specified'}\n${window.azPricing?.offer||''}\n\n${d.get('message')}`};}
  const pending=document.createElement('span');pending.className='az-pending';pending.hidden=true;pending.setAttribute('aria-hidden','true');
  pending.innerHTML='<span class="az-pulse"></span><span class="az-dots"><i></i><i></i><i></i></span>';
  copy.append(pending);
  function setBusy(value){busy=value;form.setAttribute('aria-busy',String(value));copy.disabled=value;submit.disabled=value;copy.setAttribute('aria-busy',String(value));pending.hidden=!value;}
  form.addEventListener('submit',event=>{
    event.preventDefault();if(busy||!validate())return;
    const draft=enquiry();
    try{window.location.href='mailto:aztechnovacom@gmail.com?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.body);announce('success','Email draft prepared. Your email app should open; review and press Send there. Nothing has been sent by this website.');}
    catch{announce('error','Could not open your email app. Use Copy enquiry, then paste it into an email to aztechnovacom@gmail.com.');}
  });
  copy.addEventListener('click',async()=>{
    if(busy||!validate())return;
    setBusy(true);announce('loading','Copying enquiry…');
    try{await navigator.clipboard.writeText(enquiry().body);announce('success','Enquiry copied. Paste it into an email to AZ TechNova. Nothing has been sent.');}
    catch{announce('error','Clipboard unavailable. Use Prepare enquiry to open your email draft. Your details are still here.');}
    finally{setBusy(false);}
  });
  form.noValidate=true;
})();
