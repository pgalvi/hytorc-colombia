/* ── HYTORC Colombia — Contact Form ── */
(function () {
 'use strict';

 const form = document.getElementById('contact-form');
 const successMsg = document.getElementById('form-success');
 const errorMsg = document.getElementById('form-error');
 if (!form) return;

 function validate(field) {
 const group = field.closest('.form-group');
 if (!group) return true;
 const msg = group.querySelector('.form-error-msg');
 let valid = true;
 let errText = 'Este campo es requerido';

 if (!field.value.trim()) {
 valid = false;
 } else if (field.type === 'email') {
 const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 if (!re.test(field.value)) { valid = false; errText = 'Ingresa un correo válido'; }
 } else if (field.type === 'tel') {
 if (field.value.replace(/\D/g, '').length < 7) { valid = false; errText = 'Ingresa un teléfono válido'; }
 }

 if (!valid) {
 group.classList.add('error');
 if (msg) msg.textContent = errText;
 } else {
 group.classList.remove('error');
 }
 return valid;
 }

 /* Real-time validation on blur */
 form.querySelectorAll('input, select, textarea').forEach(field => {
 field.addEventListener('blur', () => validate(field));
 field.addEventListener('input', () => {
 if (field.closest('.form-group').classList.contains('error')) validate(field);
 });
 });

 form.addEventListener('submit', async e => {
 e.preventDefault();
 let allValid = true;
 form.querySelectorAll('[required]').forEach(field => {
 if (!validate(field)) allValid = false;
 });

 if (!allValid) return;

 const submitBtn = form.querySelector('[type="submit"]');
 const btnText = submitBtn.textContent;
 submitBtn.textContent = 'Enviando…';
 submitBtn.disabled = true;
 if (errorMsg) errorMsg.style.display = 'none';

 try {
 const res = await fetch(form.action, {
 method: 'POST',
 body: new FormData(form),
 headers: { 'Accept': 'application/json' }
 });
 const json = await res.json();
 if (!res.ok || !json.success) throw new Error(json.message || 'HTTP ' + res.status);

 form.reset();
 form.style.display = 'none';
 if (successMsg) successMsg.style.display = 'block';
 } catch (err) {
 /* Keep what the visitor typed so they can retry */
 console.error('Contact form:', err);
 if (errorMsg) errorMsg.style.display = 'block';
 } finally {
 submitBtn.textContent = btnText;
 submitBtn.disabled = false;
 }
 });

})();
