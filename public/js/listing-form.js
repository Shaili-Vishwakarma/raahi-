// Multi-step listing form wizard
document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.form-step');
  const nextBtns = document.querySelectorAll('.btn-next-step');
  const prevBtns = document.querySelectorAll('.btn-prev-step');
  const stepIndicators = document.querySelectorAll('.step-indicator');

  if (!steps.length) return;

  let currentStep = 0;

  function showStep(index) {
    steps.forEach((s, i) => {
      s.style.display = i === index ? 'block' : 'none';
    });
    stepIndicators.forEach((ind, i) => {
      ind.classList.toggle('active', i === index);
      ind.classList.toggle('done', i < index);
    });
    currentStep = index;
  }

  function validateStep(index) {
    const step = steps[index];
    const required = step.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        field.classList.add('is-invalid');
        valid = false;
      } else {
        field.classList.remove('is-invalid');
      }
    });
    return valid;
  }

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep) && currentStep < steps.length - 1) {
        showStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 0) {
        showStep(currentStep - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  showStep(0);
});
