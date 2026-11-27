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
        btnWsKisi: rootEl.querySelector('#btn-ws-kisi'),
        btnToggleWsScope: rootEl.querySelector('#btn-toggle-ws-scope'),
        btnToggleKey: rootEl.querySelector('#btn-toggle-key'),
        btnPrintWs: rootEl.querySelector('#btn-print-ws'),
        wsBannerImg: rootEl.querySelector('#ws-banner-img'),
        wsHeaderTitle: rootEl.querySelector('#ws-header-title'),
        wsSubtitle: rootEl.querySelector('#ws-subtitle'),
        worksheetContent: rootEl.querySelector('#worksheet-content'),
        worksheetAnswerKey: rootEl.querySelector('#worksheet-answer-key'),
        wsKeyHeading: rootEl.querySelector('#ws-key-heading'),
        worksheetKeyGrid: rootEl.querySelector('#worksheet-key-grid')
      };
    }

    render({ subject, chapters, questions, isianQuestions = [], uraianQuestions = [], scopeMode, showAnswerKey }) {
      const isAllBank = scopeMode === 'all120';
      const isKisi = scopeMode === 'kisikisi';

      this.els.wsBannerImg.src = subject.heroImage;
      this.els.wsBannerImg.alt = subject.heroAlt;
      this.els.wsHeaderTitle.textContent = 'Lembar Latihan Soal ' + subject.shortLabel;

      const totalCount = questions.length + isianQuestions.length + uraianQuestions.length;
      if (isKisi) {
        this.els.wsSubtitle.textContent =
          'Sesuai Kisi-Kisi • 50 Soal Lengkap (35 Pilihan Ganda + 10 Isian + 5 Uraian)';
        this.els.wsKeyHeading.textContent =
          '🔑 Kunci Jawaban & Pembahasan Lengkap (50 Soal Kisi-Kisi)';
      } else if (isAllBank) {
        this.els.wsSubtitle.textContent =
          'Bank Lengkap ' + questions.length + ' Soal Pilihan Ganda Bergambar';
        this.els.wsKeyHeading.textContent =
          '🔑 Kunci Jawaban & Pembahasan Singkat (' + questions.length + ' Soal)';
      } else {
        this.els.wsSubtitle.textContent =
          questions.length + ' Soal Acak Pilihan Ganda Bergambar';
        this.els.wsKeyHeading.textContent =
          '🔑 Kunci Jawaban & Pembahasan Singkat (' + questions.length + ' Soal Acak)';
      }

      this.els.btnWsKisi.hidden = !subject.hasKisiKisiBlueprint();
      this.els.btnWsKisi.classList.toggle('btn-primary', isKisi);
      this.els.btnWsKisi.classList.toggle('btn-light', !isKisi);
      this.els.btnToggleWsScope.textContent = isAllBank ? '📄 Mode 40 Soal Acak' : '📚 Semua 120 Soal';
      this.els.btnShuffleWs.hidden = isAllBank;
      this.els.btnShuffleWs.textContent = isKisi ? '🎲 Acak Kisi-Kisi Baru' : '🎲 Acak 40 Soal Baru';

      let html = '';
      let keyHtml = '';
      let runningNumber = 0;

      if (isKisi) {
        html += '<div class="ws-part-banner">📘 Bagian A: Pilihan Ganda (Nomor 1–' + questions.length + ')</div>';
      }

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
              '<div class="ws-q-svg">' + this.illustrationRegistry.renderQuestionVisual(q, true) + '</div>' +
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

      // Render Bagian B: Isian (36-45) & Bagian C: Uraian (46-50) for Kisi-Kisi mode
      if (isKisi && isianQuestions.length > 0) {
        html += '<div class="ws-part-banner">✏️ Bagian B: Soal Isian Singkat (Nomor 36–45)</div>';
        for (const item of isianQuestions) {
          const imgHtml = item.photo
            ? '<img src="' + item.photo.src + '" alt="' + item.topic + '" class="q-real-photo" loading="lazy">'
            : '';
          html +=
            '<div class="ws-q-card ws-open-card">' +
              '<div class="ws-q-svg">' + imgHtml + '</div>' +
              '<div>' +
                '<div class="ws-kisi-tag">' + item.topic + ' • ' + item.indicator + '</div>' +
                '<p class="ws-q-title">' + item.number + '. ' + item.question + '</p>' +
                (showAnswerKey
                  ? '<p class="ws-open-answer"><strong>Jawaban:</strong> ' + item.answer + '</p>'
                  : '<div class="ws-blank-line">Jawaban: ....................................................................................</div>') +
              '</div>' +
            '</div>';

          keyHtml +=
            '<div class="ws-key-item">' +
              '<strong>Isian ' + item.number + ':</strong> ' + item.answer + '<br>' +
              '<span>' + item.explanation + '</span>' +
            '</div>';
        }
      }

      if (isKisi && uraianQuestions.length > 0) {
        html += '<div class="ws-part-banner">📝 Bagian C: Soal Uraian (Nomor 46–50)</div>';
        for (const item of uraianQuestions) {
          const imgHtml = item.photo
            ? '<img src="' + item.photo.src + '" alt="' + item.topic + '" class="q-real-photo" loading="lazy">'
            : '';
          html +=
            '<div class="ws-q-card ws-open-card">' +
              '<div class="ws-q-svg">' + imgHtml + '</div>' +
              '<div>' +
                '<div class="ws-kisi-tag">' + item.topic + ' • ' + item.indicator + '</div>' +
                '<p class="ws-q-title">' + item.number + '. ' + item.question + '</p>' +
                (showAnswerKey
                  ? '<p class="ws-open-answer"><strong>Contoh Jawaban:</strong> ' + item.answer + '</p>'
                  : '<div class="ws-uraian-lines"><span></span><span></span></div>') +
              '</div>' +
            '</div>';

          keyHtml +=
            '<div class="ws-key-item">' +
              '<strong>Uraian ' + item.number + ':</strong> ' + item.answer +
            '</div>';
        }
      }

      this.els.worksheetContent.innerHTML = html;
      this.els.worksheetKeyGrid.innerHTML = keyHtml;
      this.els.worksheetAnswerKey.hidden = !showAnswerKey || totalCount === 0;
      this.els.btnToggleKey.textContent = showAnswerKey
        ? '🙈 Sembunyikan Kunci Jawaban'
        : '🔑 Tampilkan Kunci Jawaban';
    }

    bindHandlers({ onBackHome, onReshuffle, onKisiKisi, onToggleScope, onToggleKey, onPrint }) {
      this.els.btnWsBack.addEventListener('click', () => onBackHome());
      this.els.btnShuffleWs.addEventListener('click', () => onReshuffle());
      this.els.btnWsKisi.addEventListener('click', () => onKisiKisi());
      this.els.btnToggleWsScope.addEventListener('click', () => onToggleScope());
      this.els.btnToggleKey.addEventListener('click', () => onToggleKey());
      this.els.btnPrintWs.addEventListener('click', () => onPrint());
    }
  }

  ns.ui.WorksheetView = WorksheetView;
})(window.PancasilaQuiz);
