// ===============================
// CAMBIO DE SECCIONES
// ===============================

function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  document.querySelectorAll('.nav-btn').forEach(button => {
    button.classList.remove('active');
  });

  const targetSection = document.getElementById(id);

  if (targetSection) {
    targetSection.classList.add('active');
  }

  if (btn) {
    btn.classList.add('active');
  }

  localStorage.setItem('activeSection', id);

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ===============================
// TARJETAS DE VOCABULARIO
// ===============================

function toggleCard(el) {
  el.classList.toggle('open');

  const cards = document.querySelectorAll('.vocab-card');

  const openedCards = [];

  cards.forEach((card, index) => {
    if (card.classList.contains('open')) {
      openedCards.push(index);
    }
  });

  localStorage.setItem(
    'openedCards',
    JSON.stringify(openedCards)
  );
}

// ===============================
// MOSTRAR RESPUESTAS
// ===============================

function showAnswers() {
  document.querySelectorAll('.ex-answer').forEach(answer => {
    answer.style.display = 'block';
  });
}

// ===============================
// LIMPIAR EJERCICIOS
// ===============================

function resetExercise() {

  document.querySelectorAll('.ex-list input').forEach(input => {
    input.value = '';
    localStorage.removeItem(input.id);
  });

  document.querySelectorAll('.ex-answer').forEach(answer => {
    answer.style.display = 'none';
  });

}

// ===============================
// CARGAR DATOS GUARDADOS
// ===============================

document.addEventListener('DOMContentLoaded', () => {

  // -----------------------------
  // Restaurar pestaña activa
  // -----------------------------

  const savedSection = localStorage.getItem('activeSection');

  if (savedSection) {

    const btn = [...document.querySelectorAll('.nav-btn')]
      .find(button =>
        button.getAttribute('onclick') &&
        button.getAttribute('onclick').includes(savedSection)
      );

    if (btn) {
      showSection(savedSection, btn);
    }
  }

  // -----------------------------
  // Restaurar respuestas
  // -----------------------------

  document.querySelectorAll('.ex-list input').forEach(input => {

    const savedValue = localStorage.getItem(input.id);

    if (savedValue !== null) {
      input.value = savedValue;
    }

    input.addEventListener('input', () => {
      localStorage.setItem(
        input.id,
        input.value
      );
    });

  });

  // -----------------------------
  // Restaurar tarjetas abiertas
  // -----------------------------

  const openedCards = JSON.parse(
    localStorage.getItem('openedCards') || '[]'
  );

  const cards = document.querySelectorAll('.vocab-card');

  openedCards.forEach(index => {
    if (cards[index]) {
      cards[index].classList.add('open');
    }
  });

});