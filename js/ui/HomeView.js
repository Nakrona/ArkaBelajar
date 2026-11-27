(function (ns) {
  'use strict';

  class HomeView {
    constructor(rootEl, mascotRenderer, doc = document) {
      this.root = rootEl;
      this.doc = doc;
      this.mascotRenderer = mascotRenderer;
      this.els = {
        subjectBadge: rootEl.querySelector('#subject-badge'),
        heroTitle: rootEl.querySelector('#hero-title'),
        heroDesc: rootEl.querySelector('#hero-desc'),
        heroImg: rootEl.querySelector('#hero-banner-img'),
        mascotTipText: rootEl.querySelector('#mascot-tip-text'),
        studentNameInput: rootEl.querySelector('#student-name'),
        bestScoreBadge: rootEl.querySelector('#best-score-badge'),
        bankProgressText: rootEl.querySelector('#bank-progress-text'),
        btnResetSeen: rootEl.querySelector('#btn-reset-seen'),
        homeMascot: rootEl.querySelector('#home-mascot'),
        chapterGrid: rootEl.querySelector('#chapter-grid'),
        btnStartAll: rootEl.querySelector('#btn-start-all'),
        btnOpenWorksheet: rootEl.querySelector('#btn-open-worksheet'),
        btnOpenKisiKisi: rootEl.querySelector('#btn-open-kisikisi')
      };
      this.onStartChapter = null;
    }

    render({ subject, chapters, questionCounts, studentName, bestScore, seenCount, totalBank }) {
      this.doc.documentElement.style.setProperty('--subject-color', subject.themeColor);
      this.doc.documentElement.style.setProperty('--subject-accent', subject.accentColor);
      this.doc.documentElement.style.setProperty('--subject-soft', subject.softBg);

      this.els.subjectBadge.textContent = subject.badgeText;
      this.els.heroTitle.textContent = subject.heroTitle;
      this.els.heroDesc.innerHTML = subject.heroDescription;
      this.els.heroImg.src = subject.heroImage;
      this.els.heroImg.alt = subject.heroAlt;
      this.els.mascotTipText.textContent = '"' + subject.mascotTip + '"';

      this.els.homeMascot.innerHTML = this.mascotRenderer.render('happy');
      this.els.studentNameInput.value = studentName || '';
      this.updateBestScore(bestScore);
      this.updateProgress(seenCount, totalBank);

      this.els.btnOpenKisiKisi.hidden = !subject.hasKisiKisiBlueprint();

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

    bindHandlers({ onStartAll, onStartChapter, onOpenWorksheet, onOpenKisiKisi, onResetSeen }) {
      this.onStartChapter = onStartChapter;
      this.els.btnStartAll.addEventListener('click', () => onStartAll());
      this.els.btnOpenWorksheet.addEventListener('click', () => onOpenWorksheet());
      this.els.btnOpenKisiKisi.addEventListener('click', () => onOpenKisiKisi());
      this.els.btnResetSeen.addEventListener('click', () => onResetSeen());
    }
  }

  ns.ui.HomeView = HomeView;
})(window.PancasilaQuiz);
