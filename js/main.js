/* ARINC Bus Study: site behaviour.
 * Plain browser JavaScript. No libraries and no build step.
 * Sections: theme toggle, narrow-screen menu toggle, topic card filter.
 * The quiz section sits at the end of this file. */

'use strict';

var THEME_KEY = 'arinc-theme';

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    // Storage can be blocked for local files. The theme still applies for this page view.
  }
}

function initThemeToggle() {
  var button = document.getElementById('theme-toggle');
  if (!button) {
    return;
  }

  function refreshLabel() {
    button.textContent = currentTheme() === 'dark' ? 'Light theme' : 'Dark theme';
  }

  button.addEventListener('click', function () {
    setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    refreshLabel();
  });

  refreshLabel();
}

function initNavToggle() {
  var button = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) {
    return;
  }

  button.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function initCardFilter() {
  var input = document.getElementById('search');
  var cards = document.querySelectorAll('.card');
  var empty = document.getElementById('no-results');
  if (!input || cards.length === 0) {
    return;
  }

  input.addEventListener('input', function () {
    var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;

    Array.prototype.forEach.call(cards, function (card) {
      var text = ((card.getAttribute('data-keywords') || '') + ' ' + card.textContent).toLowerCase();
      var match = terms.every(function (term) {
        return text.indexOf(term) !== -1;
      });
      card.hidden = !match;
      if (match) {
        shown += 1;
      }
    });

    if (empty) {
      empty.hidden = shown !== 0;
    }
  });
}

/* Quiz engine for pages/faq-quiz.html.
 * Reads the JSON array in #quiz-data, renders one fieldset per item into #quiz,
 * and scores the answers when #quiz-check is pressed. */
function initQuiz() {
  var dataEl = document.getElementById('quiz-data');
  var host = document.getElementById('quiz');
  if (!dataEl || !host) {
    return;
  }

  var items;
  try {
    items = JSON.parse(dataEl.textContent);
  } catch (err) {
    items = null;
  }
  if (!Array.isArray(items)) {
    host.textContent = 'The quiz data could not be read.';
    return;
  }

  host.textContent = '';
  items.forEach(function (item, i) {
    var wrap = document.createElement('div');
    wrap.className = 'quiz-item';

    var fieldset = document.createElement('fieldset');
    var legend = document.createElement('legend');
    legend.textContent = (i + 1) + '. ' + item.q;
    fieldset.appendChild(legend);

    item.options.forEach(function (text, j) {
      var label = document.createElement('label');
      label.className = 'quiz-option';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'q' + i;
      input.value = String(j);
      label.appendChild(input);
      label.appendChild(document.createTextNode(' ' + text));
      fieldset.appendChild(label);
    });

    wrap.appendChild(fieldset);
    var feedback = document.createElement('p');
    feedback.className = 'quiz-feedback';
    feedback.setAttribute('aria-live', 'polite');
    wrap.appendChild(feedback);
    host.appendChild(wrap);
  });

  var checkButton = document.getElementById('quiz-check');
  var resetButton = document.getElementById('quiz-reset');
  var result = document.getElementById('quiz-result');

  if (checkButton) {
    checkButton.addEventListener('click', function () {
      var score = 0;
      var feedbacks = host.querySelectorAll('.quiz-feedback');
      items.forEach(function (item, i) {
        var chosen = host.querySelector('input[name="q' + i + '"]:checked');
        if (!chosen) {
          feedbacks[i].textContent = 'No answer selected. ' + item.explain;
          return;
        }
        var correct = Number(chosen.value) === item.answer;
        if (correct) {
          score += 1;
        }
        feedbacks[i].textContent = (correct ? 'Correct. ' : 'Incorrect. ') + item.explain;
      });
      if (result) {
        result.textContent = 'Score: ' + score + ' of ' + items.length;
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', function () {
      host.querySelectorAll('input[type="radio"]').forEach(function (input) {
        input.checked = false;
      });
      host.querySelectorAll('.quiz-feedback').forEach(function (p) {
        p.textContent = '';
      });
      if (result) {
        result.textContent = '';
      }
    });
  }
}

function init() {
  document.documentElement.classList.add('has-js');
  initThemeToggle();
  initNavToggle();
  initCardFilter();
  initQuiz();
}

document.addEventListener('DOMContentLoaded', init);
