const contactForm = document.querySelector('.contactbox');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = document.getElementById('messagebox').value;
  const feedback = document.getElementById('messageFeedback');

  if (message.length < 30) {
    feedback.textContent = 'Tell me a little more about yourself...';
    feedback.style.color = 'white';
  } else {
    feedback.textContent = '';
  }
});