const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section-kicker, .intro-grid, .value-strip, .manifesto-content, .services-heading, .service-row, .path-heading, .path-step, .testimonial blockquote, .gallery-heading, .gallery-item, .faq-grid, .contact-content').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
  observer.observe(el);
});
const pathObserver = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) { entry.target.classList.add('is-visible'); pathObserver.disconnect(); }
}, { threshold: .25 });
const pathTrack = document.querySelector('.path-track');
if (pathTrack) pathObserver.observe(pathTrack);

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); document.body.classList.remove('menu-open');
}));

document.querySelectorAll('.magnetic').forEach(button => {
  button.addEventListener('pointermove', e => {
    if (matchMedia('(pointer:fine)').matches) {
      const rect = button.getBoundingClientRect();
      button.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * .08}px, ${(e.clientY - rect.top - rect.height / 2) * .12}px)`;
    }
  });
  button.addEventListener('pointerleave', () => button.style.transform = '');
});

const galleryDialog = document.querySelector('.lightbox');
document.querySelectorAll('[data-lightbox]').forEach(item => item.addEventListener('click', () => {
  galleryDialog.querySelector('img').src = item.dataset.lightbox;
  galleryDialog.querySelector('img').alt = item.querySelector('img').alt;
  galleryDialog.showModal();
}));
galleryDialog.querySelector('.lightbox-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('click', e => { if (e.target === galleryDialog) galleryDialog.close(); });

const phoneInput = document.querySelector('#pet-contact');
phoneInput.addEventListener('input', () => {
  const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
  phoneInput.value = digits.length > 10 ? digits.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3') : digits.length > 6 ? digits.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3') : digits.length > 2 ? digits.replace(/(\d{2})(\d{0,5})/, '($1) $2') : digits;
});
document.querySelector('#contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.currentTarget;
  const error = document.querySelector('#form-error');
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const phone = String(data.get('phone')).replace(/\D/g, '');
  const message = String(data.get('message')).trim();
  if (phone.length < 10) { error.textContent = 'Confira o número de WhatsApp e tente novamente.'; phoneInput.focus(); return; }
  error.textContent = '';
  const clinicNumber = ''; // [REVISAR] Inserir número oficial do WhatsApp com DDI e DDD.
  if (!clinicNumber) { error.textContent = 'Estamos atualizando nosso WhatsApp. Por enquanto, fale com a equipe pelo Instagram @cemev.inova.'; return; }
  const text = encodeURIComponent(`Olá, sou ${name}. Meu WhatsApp é ${phone}. ${message}`);
  window.open(`https://wa.me/${clinicNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
});
document.querySelector('#year').textContent = new Date().getFullYear();
