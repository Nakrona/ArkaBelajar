(function (ns) {
  'use strict';

  class HomeView {
    constructor(rootEl, mascotRenderer) {
      this.root = rootEl;
      this.mascotRenderer = mascotRenderer;
      this.els = {
        studentNameInput: rootEl.querySelector('#student-name'),
        bestScoreBadge: rootEl.querySelector('#best-score-badge'),
        bankProgressText: rootEl.querySelector('#bank-progress-text'),
        btnResetSeen: rootEl.querySelector('#btn-reset-seen'),
        homeMascot: rootEl.querySelector('#home-mascot'),
        chapterGrid: rootEl.querySelector('#chapter-grid'),
        btnStartAll: rootEl.querySelector('#btn-start-all'),
        btnOpenWorksheet: rootEl.querySelector('#btn-open-worksheet')
      };
      this.onStartChapter = null;
    }

    render({ chapters, questionCounts, studentName, bestScore, seenCount, totalBank }) {
      this.els.homeMascot.innerHTML = this.mascotRenderer.render('happy');
      this.els.studentNameInput.value = studentName || '';
      this.updateBestScore(bestScore);
      this.updateProgress(seenCount, totalBank);

      this.els.chapterGrid.innerHTML = chapters
        .map((ch) => {
          const count = questionCounts.get(ch.id) || 0;
          return (
            '<button type="button" class="chapter-card" data-chapter-id="' + ch.id + '">' +
              '<div class="chapter-thumb-wrap">' +
                '<img src="' + ch.image + '" alt="' + ch.title + '" class="chapter-thumb">' +
                '<span class="chapter-tag" style="background:' + ch.color + ';">Bab ' + ch.id + '</span>' +
              '</div>' +
              '<div class="chapter-card-body">' +
                '<h3 class="chapter-card-title">' + ch.title + '</h3>' +
                '<p class="chapter-card-sub">' + ch.subtitle + '</p>' +
                '<div class="chapter-card-footer">' +
                  '<span class="chapter-count-pill" style="background:' + ch.bgSoft + ';color:' + ch.color + ';">🎲 8 Soal Acak • Bank ' + count + '</span>' +
                  '<span style="color:' + ch.color + ';">Mainkan ➡️</span>' +
                '</div>' +
              '</div>' +
            '</button>'
          );
        })
        .join('');

      const cards = this.els.chapterGrid.querySelectorAll('.chapter-card');
      for (const card of cards) {
        card.addEventListener('click', () => {
          if (this.onStartChapter) {
            const chapterId = parseInt(card.getAttribute('data-chapter-id'), 10);
            this.onStartChapter(chapterId);
          }
        });
      }
    }

    getStudentNameInput() {
      return this.els.studentNameInput.value.trim();
    }

    updateProgress(seenCount, totalBank) {
      this.els.bankProgressText.textContent = '🧩 Soal Unik Dijelajahi: ' + seenCount + ' / ' + totalBank;
      this.els.btnResetSeen.hidden = seenCount === 0;
    }

    updateBestScore(score) {
      if (score !== null && score !== undefined) {
        this.els.bestScoreBadge.textContent = '🏆 Rekor Terbaik: ' + score + ' / 100';
      } else {
        this.els.bestScoreBadge.textContent = '🏆 Rekor Terbaik: Belum Ada';
      }
    }

    bindHandlers({ onStartAll, onStartChapter, onOpenWorksheet, onResetSeen }) {
      this.onStartChapter = onStartChapter;
      this.els.btnStartAll.addEventListener('click', () => onStartAll());
      this.els.btnOpenWorksheet.addEventListener('click', () => onOpenWorksheet());
      this.els.btnResetSeen.addEventListener('click', () => onResetSeen());
    }
  }

  ns.ui.HomeView = HomeView;
})(window.PancasilaQuiz);
