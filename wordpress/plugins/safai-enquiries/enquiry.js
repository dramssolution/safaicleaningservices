for (const form of document.querySelectorAll('.safai-form')) {
  const button = form.querySelector('button[type="submit"]');
  const feedback = form.querySelector('[role="status"]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    feedback.textContent = 'Sending your enquiry…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      feedback.textContent = result.message;
      if (response.ok) {
        form.reset();
      }
    } catch {
      feedback.textContent = 'Your enquiry could not be sent. Please try again or call us on 07821 541835.';
    } finally {
      button.disabled = false;
    }
  });
}
