// 1) Menü (mobil) – aç/kapa
const btn = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('#main-menu');
if (btn && menu) {
  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', menu.classList.contains('open'));
  });
}

// 2) Geçerli sayfaya göre menüde aktif bağlantıyı işaretle
(function markActiveNav() {
  const links = document.querySelectorAll('nav a[href]');
  if (!links.length) return;

  // Mevcut dosya adını al (kökteyse index.html varsay)
  let path = window.location.pathname.split('/').pop();
  if (!path || path === '/') path = 'index.html';

  links.forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const target = href.split('/').pop();
    if (target === path) a.classList.add('active');
  });
})();

// 3) Basit form doğrulama / geri bildirim (SENİN KODUN)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    const email = form.querySelector('#email');
    const name  = form.querySelector('#name');
    const msg   = form.querySelector('#message');

    // ekstra basit kontrol
    const ok =
      name.value.trim().length >= 2 &&
      email && email.validity.valid &&
      msg.value.trim().length >= 5;

    if (!ok) {
      e.preventDefault();
      alert('Lütfen tüm alanları geçerli şekilde doldurun.');
      return;
    }

    // DEMO: varsayılan gönderimi durdur ve başarı bildirimi göster
    e.preventDefault();
    alert('Teşekkürler! Mesajınız alındı. En kısa sürede dönüş yapacağız.');
    form.reset();

   
  });
}
