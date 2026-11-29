document.addEventListener('DOMContentLoaded', () => {
  const paperCard = document.querySelector('.paper-card');
  const typedLetter = document.getElementById('typedLetter');
  const letterSignature = document.querySelector('.letter-signature');
  const surpriseButton = document.getElementById('surpriseButton');

  if (!typedLetter) return;

  const letterText = typeof BirthdayConfig !== 'undefined' && BirthdayConfig.letterText ? BirthdayConfig.letterText : 'Happy birthday...';

  const signatureText = typeof BirthdayConfig !== 'undefined' && BirthdayConfig.letterSignature ? BirthdayConfig.letterSignature : 'With all my heart';

  // 1. Reveal Paper Card
  setTimeout(() => {
    if (paperCard) {
      paperCard.classList.add('is-visible');
      setTimeout(startTypewriter, 800);
    } else {
      startTypewriter();
    }
  }, 400);

  // 2. Typewriter Animation

  function startTypewriter() {
    // Split text into paragraphs, preserving paragraph structure
    const paragraphs = letterText
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph.length > 0);

    let paragraphIndex = 0;

    // Prepare letter container
    typedLetter.textContent = '';

    const showParagraph = () => {
      if (paragraphIndex < paragraphs.length) {
        // Create paragraph element
        const paragraph = document.createElement('p');
        paragraph.textContent = paragraphs[paragraphIndex];

        // Add paragraph to letter
        typedLetter.appendChild(paragraph);

        paragraphIndex++;

        // Pause before showing next paragraph
        setTimeout(showParagraph, 1200);
      } else {
        // Typing finished
        typedLetter.classList.add('typing-done');
        revealSignatureAndButton();
      }
    };

    // Start animation
    showParagraph();
  }

  // 3. Reveal Signature and Surprise Button

  function revealSignatureAndButton() {
    if (letterSignature) {
      letterSignature.textContent = signatureText;
      letterSignature.classList.add('is-visible');
    }

    setTimeout(() => {
      if (surpriseButton) {
        surpriseButton.classList.add('is-visible');
      }
    }, 800);
  }

  // 4. Handle Transition to Next Page
  if (surpriseButton) {
    surpriseButton.addEventListener('click', () => {
      if (typeof navigateWithTransition === 'function') {
        navigateWithTransition('scene05.html');
      } else {
        window.location.href = 'scene05.html';
      }
    });
  }
});
