document.addEventListener('DOMContentLoaded', function(){
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const closeBtn = document.getElementById('lbClose');

  document.querySelectorAll('.img-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.src;
      lbCaption.textContent = btn.dataset.caption;
      lb.classList.add('active');
      lb.setAttribute('aria-hidden','false');
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener('click', () => {
    lb.classList.remove('active');
    lb.setAttribute('aria-hidden','true');
  });

  lb.addEventListener('click', (e) => {
    if (e.target === lb) {
      lb.classList.remove('active');
      lb.setAttribute('aria-hidden','true');
    }
  });

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') {
      lb.classList.remove('active');
      lb.setAttribute('aria-hidden','true');
    }
  });
});
