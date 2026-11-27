(() => {
  const notice=document.querySelector('#cookie-notice');
  const button=document.querySelector('#cookie-understood');
  if(!notice||!button)return;
  const key='sinetskin-cookie-notice-v1';
  let acknowledged=false;
  try{acknowledged=localStorage.getItem(key)==='understood';}catch{}
  notice.hidden=acknowledged;
  document.body.classList.toggle('cookie-notice-visible',!acknowledged);
  button.addEventListener('click',()=>{
    try{localStorage.setItem(key,'understood');}catch{}
    notice.hidden=true;
    document.body.classList.remove('cookie-notice-visible');
  });
})();
