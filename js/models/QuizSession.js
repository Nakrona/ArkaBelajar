(function (ns) {
  'use strict';

  class QuizSession {
    constructor({ mode, modeLabel, chapterId = null, questions = [] }) {
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('QuizSession requires at least one question');
      }
      this.mode = mode;
      this.modeLabel = modeLabel || '';
      this.chapterId = chapterId;
      this.questions = questions.slice();
      this.currentIndex = 0;
      this.answers = new Map();
    }

    getTotal() {
      return this.questions.length;
    }

    getCurrentIndex() {
      return this.currentIndex;
    }

    getCurrentQuestion() {
      return this.questions[this.currentIndex];
    }

    submitAnswer(optionIndex) {
      const question = this.getCurrentQuestion();
      if (this.answers.has(question.id)) {
        return {
          accepted: false,
          isCorrect: question.isCorrect(this.answers.get(question.id)),
          question
        };
      }
      this.answers.set(question.id, optionIndex);
      return {
        accepted: true,
        isCorrect: question.isCorrect(optionIndex),
        question
      };
    }

    getAnswer(questionId) {
      return this.answers.get(questionId);
    }

    isAnswered(questionId) {
      return this.answers.has(questionId);
    }

    getAnsweredCount() {
      return this.answers.size;
    }

    getCorrectCount() {
      let count = 0;
      for (const question of this.questions) {
        if (this.answers.get(question.id) === question.correctIndex) {
          count++;
        }
      }
      return count;
    }

    getWrongQuestions() {
      return this.questions.filter(
        (question) => this.answers.get(question.id) !== question.correctIndex
      );
    }

    getScorePercentage() {
      return Math.round((this.getCorrectCount() / this.getTotal()) * 100);
    }

    getProgressPercentage() {
      return Math.round(((this.currentIndex + 1) / this.getTotal()) * 100);
    }

    canGoPrev() {
      return this.currentIndex > 0;
    }

    isLast() {
      return this.currentIndex === this.questions.length - 1;
    }

    next() {
      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++;
        return true;
      }
      return false;
    }

    prev() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        return true;
      }
      return false;
    }

    goTo(index) {
      if (index >= 0 && index < this.questions.length) {
        this.currentIndex = index;
        return true;
      }
      return false;
    }

    getChapterMastery(chapters) {
      const mastery = [];
      for (const chapter of chapters) {
        const chapterQuestions = this.questions.filter((q) => q.chapterId === chapter.id);
        if (chapterQuestions.length === 0) continue;
        let correct = 0;
        for (const q of chapterQuestions) {
          if (this.answers.get(q.id) === q.correctIndex) {
            correct++;
          }
        }
        mastery.push({
          chapter,
          correct,
          total: chapterQuestions.length,
          percentage: Math.round((correct / chapterQuestions.length) * 100)
        });
      }
      return mastery;
    }
  }

  ns.models.QuizSession = QuizSession;
})(window.PancasilaQuiz);
