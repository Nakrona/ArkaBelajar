(function (ns) {
  'use strict';

  class QuestionRepository {
    constructor(chaptersData, questionsData) {
      const { Chapter, Question } = ns.models;
      this.chapters = chaptersData.map((raw) => new Chapter(raw));
      this.chapterMap = new Map(this.chapters.map((ch) => [ch.id, ch]));
      this.questions = questionsData.map((raw) => new Question(raw));
    }

    getChapters() {
      return this.chapters.slice();
    }

    getChapterById(id) {
      return this.chapterMap.get(id) || this.chapters[0];
    }

    getAllQuestions() {
      return this.questions.slice();
    }

    getQuestionsByChapter(chapterId) {
      return this.questions.filter((q) => q.chapterId === chapterId);
    }

    getTotalCount() {
      return this.questions.length;
    }
  }

  ns.repositories.QuestionRepository = QuestionRepository;
})(window.PancasilaQuiz);
