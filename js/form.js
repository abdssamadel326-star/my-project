const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = {
      name: form.querySelector('#name'),
      email: form.querySelector('#email'),
      message: form.querySelector('#message')
    };

    const errors = {};
    if (!fields.name.value.trim()) errors.name = 'Veuillez saisir votre nom.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) errors.email = 'Veuillez saisir un email valide.';
    if (!fields.message.value.trim()) errors.message = 'Veuillez décrire votre projet.';

    Object.entries(fields).forEach(([key, input]) => {
      const errorEl = form.querySelector(`[data-error-for="${key}"]`);
      if (errorEl) {
        errorEl.textContent = errors[key] || '';
      }
    });

    const successMessage = form.querySelector('.form-success');
    if (successMessage) {
      if (Object.keys(errors).length === 0) {
        successMessage.textContent = 'Merci ! Votre message a bien été envoyé.';
        form.reset();
      } else {
        successMessage.textContent = '';
      }
    }
  });
}
