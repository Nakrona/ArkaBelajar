(function (ns) {
  'use strict';

  const LETTERS = ['A', 'B', 'C', 'D'];

  class QuizView {
    constructor(rootEl, mascotRenderer, illustrationRegistry, doc = document) {
      this.root = rootEl;
      this.doc = doc;
      this.mascotRenderer = mascotRenderer;
      this.illustrationRegistry = illustrationRegistry;
      this.els = {
        btnBackHome: rootEl.querySelector('#btn-back-home'),
        quizModeLabel: rootEl.querySelector('#quiz-mode-label'),
        quizCounterText: rootEl.querySelector('#quiz-counter-text'),
        quizProgressFill: rootEl.querySelector('#quiz-progress-fill'),
        liveScore: rootEl.querySelector('#live-score'),
        btnToggleSound: rootEl.querySelector('#btn-toggle-sound'),
        questionMap: rootEl.querySelector('#question-map'),
        quizChapterImg: rootEl.querySelector('#quiz-chapter-img'),
        quizChapterBadge: rootEl.querySelector('#quiz-chapter-badge'),
        quizChapterTitle: rootEl.querySelector('#quiz-chapter-title'),
        quizSvgBox: rootEl.querySelector('#quiz-svg-box'),
        qNumberBadge: rootEl.querySelector('#q-number-badge'),
        quizQuestionText: rootEl.querySelector('#quiz-question-text'),
        quizOptions: rootEl.querySelector('#quiz-options'),
        feedbackBox: rootEl.querySelector('#feedback-box'),
        feedbackMascot: rootEl.querySelector('#feedback-mascot'),
        feedbackTitle: rootEl.querySelector('#feedback-title'),
        feedbackExplanation: rootEl.querySelector('#feedback-explanation'),
        btnPrevQ: rootEl.querySelector('#btn-prev-q'),
        btnNextQ: rootEl.querySelector('#btn-next-q')
      };
      this.handlers = {};
    }

    render(session, chapter, soundEnabled) {
      const total = session.getTotal();
      const idx = session.getCurrentIndex();
      const q = session.getCurrentQuestion();
      const chosen = session.getAnswer(q.id);
      const isAnswered = chosen !== undefined;

      this.doc.documentElement.style.setProperty('--chapter-color', chapter.color);
      this.doc.documentElement.style.setProperty('--chapter-accent', chapter.accent);
      this.doc.documentElement.style.setProperty('--chapter-soft', chapter.bgSoft);

      this.els.quizModeLabel.textContent = session.modeLabel;
      this.els.quizCounterText.textContent = 'Soal ' + (idx + 1) + ' / ' + total;
      this.els.quizProgressFill.style.width = session.getProgressPercentage() + '%';
      this.els.liveScore.textContent = session.getCorrectCount() + ' / ' + session.getAnsweredCount();
      this.updateSoundButton(soundEnabled);

      this.els.quizChapterImg.src = chapter.image;
      this.els.quizChapterImg.alt = chapter.title;
      this.els.quizChapterBadge.textContent = 'Bab ' + chapter.id;
      this.els.quizChapterTitle.textContent = chapter.title;

      const hasRealPhoto = q.hasPhoto();
      this.els.quizSvgBox.classList.toggle('has-photo', hasRealPhoto);
      this.els.quizSvgBox.innerHTML = this.illustrationRegistry.renderQuestionVisual(q, false);

      this.els.qNumberBadge.textContent = 'Pertanyaan #' + (idx + 1);
      this.els.quizQuestionText.textContent = q.question;

      this._renderOptions(q, chosen, isAnswered);
      this._renderFeedback(q, chosen, isAnswered);
      this._renderQuestionMap(session);

      this.els.btnPrevQ.disabled = !session.canGoPrev();
      this.els.btnNextQ.textContent = session.isLast() ? '🏆 Lihat Hasil Akhir!' : 'Berikutnya ➡️';
    }

    updateSoundButton(soundEnabled) {
      this.els.btnToggleSound.setAttribute('aria-pressed', String(!soundEnabled));
      this.els.btnToggleSound.textContent = soundEnabled ? '🔊 Suara' : '🔇 Bisu';
    }

    _renderOptions(q, chosen, isAnswered) {
      this.els.quizOptions.innerHTML = q.options
        .map((optText, i) => {
          let cls = 'option-btn';
          if (isAnswered) {
            if (i === q.correctIndex) {
              cls += ' is-correct';
            } else if (i === chosen) {
              cls += ' is-wrong';
            } else {
              cls += ' is-dimmed';
            }
          }
          return (
            '<button type="button" class="' + cls + '" data-opt-idx="' + i + '"' + (isAnswered ? ' disabled' : '') + '>' +
              '<span class="option-letter letter-' + i + '">' + LETTERS[i] + '</span>' +
              '<span class="option-text">' + optText + '</span>' +
            '</button>'
          );
        })
        .join('');

      if (!isAnswered) {
        const buttons = this.els.quizOptions.querySelectorAll('.option-btn');
        for (const btn of buttons) {
          btn.addEventListener('click', () => {
            if (this.handlers.onSelectOption) {
              this.handlers.onSelectOption(parseInt(btn.getAttribute('data-opt-idx'), 10));
            }
          });
        }
      }
    }

    _renderFeedback(q, chosen, isAnswered) {
      if (!isAnswered) {
        this.els.feedbackBox.hidden = true;
        return;
      }
      const isCorrect = q.isCorrect(chosen);
      this.els.feedbackBox.hidden = false;
      this.els.feedbackBox.className = 'feedback-box ' + (isCorrect ? 'is-correct' : 'is-wrong');
      if (isCorrect) {
        this.els.feedbackMascot.innerHTML = this.mascotRenderer.render('cheer');
        this.els.feedbackTitle.textContent = '🎉 Hebat! Jawabanmu Benar!';
      } else {
        this.els.feedbackMascot.innerHTML = this.mascotRenderer.render('encourage');
        this.els.feedbackTitle.textContent = '💡 Hampir Tepat! Jawaban benar adalah ' + LETTERS[q.correctIndex] + '.';
      }
      this.els.feedbackExplanation.textContent = q.explanation;
    }

    _renderQuestionMap(session) {
      const currentIdx = session.getCurrentIndex();
      this.els.questionMap.innerHTML = session.questions
        .map((q, i) => {
          const chosen = session.getAnswer(q.id);
          let cls = 'q-map-btn';
          if (i === currentIdx) cls += ' is-current';
          if (chosen !== undefined) {
            cls += q.isCorrect(chosen) ? ' is-correct' : ' is-wrong';
          }
          return '<button type="button" class="' + cls + '" data-q-idx="' + i + '" aria-label="Buka soal ' + (i + 1) + '">' + (i + 1) + '</button>';
        })
        .join('');

      const mapButtons = this.els.questionMap.querySelectorAll('.q-map-btn');
      for (const btn of mapButtons) {
        btn.addEventListener('click', () => {
          if (this.handlers.onJumpTo) {
            this.handlers.onJumpTo(parseInt(btn.getAttribute('data-q-idx'), 10));
          }
        });
      }
    }

    bindHandlers(handlers) {
      this.handlers = handlers;
      this.els.btnBackHome.addEventListener('click', () => handlers.onBackHome());
      this.els.btnToggleSound.addEventListener('click', () => handlers.onToggleSound());
      this.els.btnPrevQ.addEventListener('click', () => handlers.onPrev());
      this.els.btnNextQ.addEventListener('click', () => handlers.onNext());

      this.doc.addEventListener('keydown', (e) => {
        if (this.root.hidden) return;
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

        const key = e.key.toUpperCase();
        const keyMap = { A: 0, '1': 0, B: 1, '2': 1, C: 2, '3': 2, D: 3, '4': 3 };
        if (Object.prototype.hasOwnProperty.call(keyMap, key)) {
          handlers.onSelectOption(keyMap[key]);
        } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
          handlers.onNext();
        } else if (e.key === 'ArrowLeft') {
          handlers.onPrev();
        }
      });
    }
  }

  ns.ui.QuizView = QuizView;
})(window.PancasilaQuiz);
