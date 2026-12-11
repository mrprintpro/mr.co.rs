document.addEventListener('DOMContentLoaded', function () {
  var year = document.getElementById('godina');
  if (year) year.textContent = new Date().getFullYear();

  // Hero showcase tabs
  var tabButtons = document.querySelectorAll('[data-hero-tab]');
  var slides = document.querySelectorAll('[data-hero-slide]');
  if (tabButtons.length && slides.length) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-hero-tab');
        tabButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        slides.forEach(function (slide) {
          slide.classList.toggle('is-active', slide.getAttribute('data-hero-slide') === target);
        });
      });
    });
  }

  // Interactive Quote Builder
  var builder = document.querySelector('[data-quote-builder]');
  if (!builder) return;

  var selectedMaterial = 'Direktna štampa na staklu';
  var selectedPrep = 'Imam logo ili ideju';

  var dimInput = document.getElementById('qbDimenzije');
  var qtyInput = document.getElementById('qbKolicina');
  var contactInput = document.getElementById('qbKontakt');
  var noteInput = document.getElementById('qbNapomena');
  var summaryEl = document.getElementById('qbSummary');
  var mailBtn = document.getElementById('qbMailBtn');
  var copyBtn = document.getElementById('qbCopyBtn');
  var feedbackEl = document.getElementById('qbFeedback');

  function buildText() {
    var dim = dimInput && dimInput.value.trim() ? dimInput.value.trim() : 'Nije navedeno';
    var qty = qtyInput && qtyInput.value.trim() ? qtyInput.value.trim() : 'Po dogovoru';
    var contact = contactInput && contactInput.value.trim() ? contactInput.value.trim() : 'Nije navedeno';
    var note = noteInput && noteInput.value.trim() ? noteInput.value.trim() : '—';

    return [
      'Usluga / podloga: ' + selectedMaterial,
      'Dimenzije: ' + dim,
      'Okvirna količina: ' + qty,
      'Grafička priprema: ' + selectedPrep,
      'Kontakt podaci: ' + contact,
      'Dodatni opis: ' + note
    ].join('\n');
  }

  function updateSummary() {
    if (summaryEl) summaryEl.textContent = buildText();
    if (feedbackEl) {
      feedbackEl.textContent = '';
      feedbackEl.classList.remove('qb-error');
    }
  }

  builder.querySelectorAll('[data-qb-material]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectedMaterial = chip.getAttribute('data-qb-material');
      builder.querySelectorAll('[data-qb-material]').forEach(function (c) {
        c.classList.toggle('is-selected', c === chip);
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      updateSummary();
    });
  });

  builder.querySelectorAll('[data-qb-prep]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectedPrep = chip.getAttribute('data-qb-prep');
      builder.querySelectorAll('[data-qb-prep]').forEach(function (c) {
        c.classList.toggle('is-selected', c === chip);
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      updateSummary();
    });
  });

  [dimInput, qtyInput, contactInput, noteInput].forEach(function (input) {
    if (input) input.addEventListener('input', updateSummary);
  });

  if (mailBtn) {
    mailBtn.addEventListener('click', function () {
      var contactVal = contactInput ? contactInput.value.trim() : '';
      if (!contactVal) {
        if (feedbackEl) {
          feedbackEl.textContent = 'Unesite vaš mejl ili telefon kako bismo mogli da odgovorimo.';
          feedbackEl.classList.add('qb-error');
        }
        if (contactInput) contactInput.focus();
        return;
      }
      var subject = encodeURIComponent('Upit za ponudu - ' + selectedMaterial + ' (Mr Print Pro)');
      var body = encodeURIComponent('Poštovani,\n\nŠaljem podatke za ponudu:\n\n' + buildText() + '\n\nHvala!');
      window.location.href = 'mailto:office@mr.co.rs?subject=' + subject + '&body=' + body;
      if (feedbackEl) {
        feedbackEl.classList.remove('qb-error');
        feedbackEl.textContent = 'Mejl klijent je otvoren sa pripremljenim upitom.';
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = buildText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (feedbackEl) {
            feedbackEl.classList.remove('qb-error');
            feedbackEl.textContent = 'Tekst upita je kopiran. Možete ga nalepiti u mejl ili Instagram poruku.';
          }
        }).catch(function () {
          if (feedbackEl) {
            feedbackEl.classList.add('qb-error');
            feedbackEl.textContent = 'Kopiranje nije uspelo — označite tekst iznad.';
          }
        });
      }
    });
  }

  updateSummary();
});
