(function (ns) {
  'use strict';

  class ResultView {
    constructor(rootEl, mascotRenderer) {
      this.root = rootEl;
      this.mascotRenderer = mascotRenderer;
      this.els = {
        resultMascot: rootEl.querySelector('#result-mascot'),
        resultRankTitle: rootEl.querySelector('#result-rank-title'),
        resultStudentName: rootEl.querySelector('#result-student-name'),
        resultStars: rootEl.querySelector('#result-stars'),
        resultScoreValue: rootEl.querySelector('#result-score-value'),
        resultCorrectValue: rootEl.querySelector('#result-correct-value'),
        resultWrongValue: rootEl.querySelector('#result-wrong-value'),
        resultChapterBars: rootEl.querySelector('#result-chapter-bars'),
        btnRetryWrong: rootEl.querySelector('#btn-retry-wrong'),
        btnPlayAgain: rootEl.querySelector('#btn-play-again'),
        btnPrintResult: rootEl.querySelector('#btn-print-result'),
        btnResultHome: rootEl.querySelector('#btn-result-home')
      };
    }

    render({ studentName, score, correct, wrong, rank, mastery, wrongCount }) {
      this.els.resultStudentName.textContent = studentName;
      this.els.resultScoreValue.textContent = score;
      this.els.resultCorrectValue.textContent = correct;
      this.els.resultWrongValue.textContent = wrong;
      this.els.resultMascot.innerHTML = this.mascotRenderer.render(rank.mascotMood);
      this.els.resultRankTitle.textContent = rank.title;

      let starText = '';
      for (let s = 0; s < 5; s++) {
        starText += s < rank.stars ? '⭐' : '☆';
      }
      this.els.resultStars.textContent = starText;

      this.els.resultChapterBars.innerHTML = mastery
        .map((item) => (
          '<div class="mastery-row">' +
            '<div class="mastery-row-head">' +
              '<span>Bab ' + item.chapter.id + ': ' + item.chapter.title + '</span>' +
              '<span>' + item.correct + '/' + item.total + ' (' + item.percentage + '%)</span>' +
            '</div>' +
            '<div class="mastery-track">' +
              '<div class="mastery-fill" style="width:' + item.percentage + '%;background:' + item.chapter.color + ';"></div>' +
            '</div>' +
          '</div>'
        ))
        .join('');

      if (wrongCount > 0) {
        this.els.btnRetryWrong.hidden = false;
        this.els.btnRetryWrong.textContent = '🔁 Ulangi ' + wrongCount + ' Soal yang Salah';
      } else {
        this.els.btnRetryWrong.hidden = true;
      }
    }

    bindHandlers({ onRetryWrong, onPlayAgain, onPrint, onBackHome }) {
      this.els.btnRetryWrong.addEventListener('click', () => onRetryWrong());
      this.els.btnPlayAgain.addEventListener('click', () => onPlayAgain());
      this.els.btnPrintResult.addEventListener('click', () => onPrint());
      this.els.btnResultHome.addEventListener('click', () => onBackHome());
    }
  }

  ns.ui.ResultView = ResultView;
})(window.PancasilaQuiz);
