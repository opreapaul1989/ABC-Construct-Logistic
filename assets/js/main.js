// ABC Construct & Logistic — shared site behaviour
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Pricing tabs (Servicii page)
  const tabs = document.querySelectorAll('.price-tabs button');
  const panels = document.querySelectorAll('.price-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
      panels.forEach(p => p.classList.remove('active'));
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.classList.add('active');
    });
  });

  // Basic client-side validation + friendly submit feedback (no backend wired yet)
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        const group = field.closest('.field');
        const isEmpty = !field.value || (field.type === 'checkbox' && !field.checked);
        if (isEmpty) {
          valid = false;
          group && group.classList.add('has-error');
        } else {
          group && group.classList.remove('has-error');
        }
      });
      const status = form.querySelector('.form-status');
      if (valid) {
        status.textContent = 'Multumim! Cererea dumneavoastra a fost inregistrata. Va vom contacta in cel mai scurt timp.';
        status.classList.add('success');
        status.style.display = 'block';
        form.reset();
      } else if (status) {
        status.textContent = 'Va rugam completati campurile obligatorii marcate.';
        status.classList.remove('success');
        status.style.display = 'block';
      }
    });
  });
});
