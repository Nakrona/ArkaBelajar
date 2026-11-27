(function (ns) {
  'use strict';

  const LETTERS = ['A', 'B', 'C', 'D'];

  class WorksheetView {
    constructor(rootEl, illustrationRegistry) {
      this.root = rootEl;
      this.illustrationRegistry = illustrationRegistry;
      this.els = {
        btnWsBack: rootEl.querySelector('#btn-ws-back'),
        btnShuffleWs: rootEl.querySelector('#btn-shuffle-ws'),
        btnToggleWsScope: rootEl.querySelector('#btn-toggle-ws-scope'),
        btnToggleKey: rootEl.querySelector('#btn-toggle-key'),
        btnPrintWs: rootEl.querySelector('#btn-print-ws'),
        wsSubtitle: rootEl.querySelector('#ws-subtitle'),
        worksheetContent: rootEl.querySelector('#worksheet-content'),
        worksheetAnswerKey: rootEl.querySelector('#worksheet-answer-key'),
        wsKeyHeading: rootEl.querySelector('#ws-key-heading'),
        worksheetKeyGrid: rootEl.querySelector('#worksheet-key-grid')
      };
    }

    render({ chapters, questions, isAllBank, showAnswerKey }) {
      this.els.wsSubtitle.textContent = isAllBank
        ? 'Kelas 5 SD • Bank Lengkap ' + questions.length + ' Soal Pilihan Ganda Bergambar (Unit 1 Pancasila & Materi Norma)'
        : 'Kelas 5 SD • ' + questions.length + ' Soal Acak Pilihan Ganda Bergambar (Unit 1 Pancasila & Materi Norma)';

      this.els.wsKeyHeading.textContent = isAllBank
        ? '🔑 Kunci Jawaban & Pembahasan Singkat (' + questions.length + ' Soal)'
        : '🔑 Kunci Jawaban & Pembahasan Singkat (' + questions.length + ' Soal Acak)';

      this.els.btnToggleWsScope.textContent = isAllBank ? '📄 Mode 40 Soal Acak' : '📚 Semua 120 Soal';
      this.els.btnShuffleWs.hidden = isAllBank;

      let html = '';
      let keyHtml = '';
      let runningNumber = 0;

      for (const ch of chapters) {
        const chQuestions = questions.filter((q) => q.chapterId === ch.id);
        if (chQuestions.length === 0) continue;

        html +=
          '<div class="ws-chapter-block">' +
            '<div class="ws-chapter-header" style="background:' + ch.color + ';">' +
              '<img src="' + ch.image + '" alt="' + ch.title + '">' +
              '<div>' +
                '<h2>Bab ' + ch.id + ': ' + ch.title + ' (' + chQuestions.length + ' Soal)</h2>' +
                '<p>' + ch.summary + '</p>' +
              '</div>' +
            '</div>';

        for (const q of chQuestions) {
          runningNumber++;
          html +=
            '<div class="ws-q-card">' +
              '<div class="ws-q-svg">' + this.illustrationRegistry.render(q.illustrationType) + '</div>' +
              '<div>' +
                '<p class="ws-q-title">' + runningNumber + '. ' + q.question + '</p>' +
                '<div class="ws-options-list">';

          for (let o = 0; o < q.options.length; o++) {
            const isKey = showAnswerKey && o === q.correctIndex;
            html +=
              '<div class="ws-option-item' + (isKey ? ' is-key-highlight' : '') + '">' +
                '<strong>' + LETTERS[o] + '.</strong> ' + q.options[o] +
              '</div>';
          }
          html += '</div></div></div>';

          keyHtml +=
            '<div class="ws-key-item">' +
              '<strong>Soal ' + runningNumber + ': ' + LETTERS[q.correctIndex] + '</strong> (' + q.getCorrectOptionText() + ')<br>' +
              '<span>' + q.explanation + '</span>' +
            '</div>';
        }

        html += '</div>';
      }

      this.els.worksheetContent.innerHTML = html;
      this.els.worksheetKeyGrid.innerHTML = keyHtml;
      this.els.worksheetAnswerKey.hidden = !showAnswerKey;
      this.els.btnToggleKey.textContent = showAnswerKey
        ? '🙈 Sembunyikan Kunci Jawaban'
        : '🔑 Tampilkan Kunci Jawaban';
    }

    bindHandlers({ onBackHome, onReshuffle, onToggleScope, onToggleKey, onPrint }) {
      this.els.btnWsBack.addEventListener('click', () => onBackHome());
      this.els.btnShuffleWs.addEventListener('click', () => onReshuffle());
      this.els.btnToggleWsScope.addEventListener('click', () => onToggleScope());
      this.els.btnToggleKey.addEventListener('click', () => onToggleKey());
      this.els.btnPrintWs.addEventListener('click', () => onPrint());
    }
  }

  ns.ui.WorksheetView = WorksheetView;
})(window.PancasilaQuiz);
