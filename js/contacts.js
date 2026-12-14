const feedback = document.querySelector('#feedback');
const feedbackResult = document.querySelector('#feedback-result');

feedback.addEventListener('submit', (event) => {
  event.preventDefault();
  if (window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(feedbackResult).show();
  } else {
    const heading = feedbackResult.querySelector('.feedback-result-heading').textContent;
    const copy = feedbackResult.querySelector('.feedback-result-copy').innerText;
    window.alert(`${heading}\n\n${copy}`);
  }
});

feedbackResult.addEventListener('hidden.bs.modal', () => {
  feedback.querySelector('[type="submit"]').focus();
});
