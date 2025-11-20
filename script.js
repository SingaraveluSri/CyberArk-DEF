/*
 * JavaScript that builds the quiz UI and provides interactivity.
 *
 * The questions array is injected via questions.js and available as
 * window.questions. Each question has the following shape:
 * {
 *   number: '1',
 *   question: 'The question text...?',
 *   options: [{ value: 'A', text: 'Option text' }, ...],
 *   answer: ['A','C'], // one or more correct values
 *   explanation: 'Why the answer is correct...'
 * }
 */

document.addEventListener('DOMContentLoaded', function () {
  const container = document.getElementById('quiz-container');
  // Guard in case questions.js failed to load
  const qs = Array.isArray(window.questions) ? window.questions : [];

  qs.forEach((q, index) => {
    // Create wrapper for each question
    const qDiv = document.createElement('section');
    qDiv.className = 'question';

    // Title
    const title = document.createElement('div');
    title.className = 'question-title';
    title.textContent = `${parseInt(q.number, 10)}. ${q.question}`;
    qDiv.appendChild(title);

    // Options container
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    // Determine input type: checkbox for multi-answer, radio otherwise
    const isMulti = q.answer && q.answer.length > 1;
    const inputType = isMulti ? 'checkbox' : 'radio';
    const groupName = `q${index}`;

    q.options.forEach((opt) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = inputType;
      input.name = groupName;
      input.value = opt.value;
      label.appendChild(input);
      const textNode = document.createTextNode(` ${opt.value}. ${opt.text}`);
      label.appendChild(textNode);
      optionsDiv.appendChild(label);
    });
    qDiv.appendChild(optionsDiv);

    // Check answer button
    const btn = document.createElement('button');
    btn.className = 'check-btn';
    btn.type = 'button';
    btn.textContent = 'Check Answer';
    qDiv.appendChild(btn);

    // Answer and explanation container
    const answerDiv = document.createElement('div');
    answerDiv.className = 'answer-container';
    // We'll fill this when the button is clicked
    qDiv.appendChild(answerDiv);

    // Event listener for the button
    btn.addEventListener('click', function () {
      // Avoid running multiple times
      if (answerDiv.classList.contains('visible')) return;
      // Determine selected values
      const selected = Array.from(optionsDiv.querySelectorAll('input:checked')).map(
        (el) => el.value
      );
      const correct = Array.isArray(q.answer) ? q.answer : [];
      // Highlight options
      optionsDiv.querySelectorAll('label').forEach((lbl) => {
        const inp = lbl.querySelector('input');
        const val = inp.value;
        if (correct.includes(val)) {
          lbl.classList.add('correct');
        }
        if (selected.includes(val) && !correct.includes(val)) {
          lbl.classList.add('incorrect');
        }
        // Disable inputs after checking
        inp.disabled = true;
      });
      // Build feedback text
      const isCorrect =
        selected.length === correct.length &&
        selected.every((v) => correct.includes(v));
      const answerText = document.createElement('p');
      answerText.innerHTML =
        '<strong>' + (isCorrect ? 'Correct!' : 'Incorrect.') + '</strong> ';
      const showCorrect = document.createElement('p');
      showCorrect.innerHTML =
        '<strong>Correct answer:</strong> ' + correct.join(', ');
      const explanation = document.createElement('p');
      if (q.explanation && q.explanation.trim().length > 0) {
        explanation.innerHTML =
          '<strong>Explanation:</strong> ' + escapeHtml(q.explanation);
      }
      answerDiv.appendChild(answerText);
      answerDiv.appendChild(showCorrect);
      answerDiv.appendChild(explanation);
      answerDiv.classList.add('visible');
    });

    container.appendChild(qDiv);
  });
});

/**
 * Escape HTML special characters in a string to prevent DOM injection.
 * @param {string} unsafe
 * @returns {string}
 */
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}