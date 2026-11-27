(function (ns) {
  'use strict';

  class Question {
    constructor({ id, chapterId, question, options, correctIndex, explanation, illustrationType }) {
      if (typeof id !== 'number' || typeof chapterId !== 'number' || !question) {
        throw new Error('Invalid Question payload');
      }
      if (!Array.isArray(options) || options.length !== 4) {
        throw new Error('Question #' + id + ' must have exactly 4 options');
      }
      if (typeof correctIndex !== 'number' || correctIndex < 0 || correctIndex > 3) {
        throw new Error('Question #' + id + ' has invalid correctIndex');
      }

      this.id = id;
      this.chapterId = chapterId;
      this.question = question;
      this.options = Object.freeze(options.slice());
      this.correctIndex = correctIndex;
      this.explanation = explanation || '';
      this.illustrationType = illustrationType || 'garuda-shield';
      Object.freeze(this);
    }

    isCorrect(optionIndex) {
      return optionIndex === this.correctIndex;
    }

    getCorrectOptionText() {
      return this.options[this.correctIndex];
    }

    withShuffledOptions(shuffler) {
      if (!shuffler || typeof shuffler.shuffle !== 'function') {
        throw new Error('Valid Shuffler instance is required');
      }
      const indexed = this.options.map((text, idx) => ({
        text,
        isCorrect: idx === this.correctIndex
      }));
      const shuffled = shuffler.shuffle(indexed);
      const newOptions = shuffled.map((item) => item.text);
      const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);

      return new Question({
        id: this.id,
        chapterId: this.chapterId,
        question: this.question,
        options: newOptions,
        correctIndex: newCorrectIndex,
        explanation: this.explanation,
        illustrationType: this.illustrationType
      });
    }
  }

  ns.models.Question = Question;
})(window.PancasilaQuiz);
