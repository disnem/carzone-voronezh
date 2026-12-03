'use strict';
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Открыть меню');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('is-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.matchMedia('(min-width:961px)').addEventListener('change',closeMenu);
const dialog=document.querySelector('#photo-dialog');
const largeImage=document.querySelector('#large-photo');
const galleryButtons=[...document.querySelectorAll('[data-photo]')];
const photos=galleryButtons.map(button=>({src:button.querySelector('img').getAttribute('src'),caption:button.querySelector('img').alt}));
let currentPhoto=0;let opener=null;
function showPhoto(index){currentPhoto=(index+photos.length)%photos.length;largeImage.src=photos[currentPhoto].src;largeImage.alt=photos[currentPhoto].caption;document.querySelector('#photo-caption').textContent=photos[currentPhoto].caption;document.querySelector('#photo-counter').textContent=`${currentPhoto+1} / ${photos.length}`;}
galleryButtons.forEach(button=>button.addEventListener('click',()=>{opener=button;showPhoto(Number(button.dataset.photo));dialog.showModal();document.body.classList.add('modal-open');}));
document.querySelector('#close-photo').addEventListener('click',()=>dialog.close());document.querySelector('#previous-photo').addEventListener('click',()=>showPhoto(currentPhoto-1));document.querySelector('#next-photo').addEventListener('click',()=>showPhoto(currentPhoto+1));
dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight')showPhoto(currentPhoto+1);if(event.key==='ArrowLeft')showPhoto(currentPhoto-1);});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(opener)opener.focus();});
dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});
