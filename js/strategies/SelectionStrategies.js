(function (ns) {
  'use strict';

  class QuestionSelectionStrategy {
    constructor(shuffler) {
      if (!shuffler || typeof shuffler.shuffle !== 'function') {
        throw new Error('QuestionSelectionStrategy requires a Shuffler');
      }
      this.shuffler = shuffler;
    }

    select(_questionRepo, _seenIds) {
      throw new Error('QuestionSelectionStrategy#select must be implemented');
    }

    _pickUnseenFirst(chapterQuestions, count, seenSet) {
      const unseen = [];
      const seen = [];
      for (const q of chapterQuestions) {
        if (seenSet.has(q.id)) {
          seen.push(q);
        } else {
          unseen.push(q);
        }
      }

      const shuffledUnseen = this.shuffler.shuffle(unseen);
      let picked = [];

      if (shuffledUnseen.length >= count) {
        picked = shuffledUnseen.slice(0, count);
      } else {
        picked = shuffledUnseen.slice();
        const remaining = count - picked.length;
        const shuffledSeen = this.shuffler.shuffle(seen);
        for (let r = 0; r < remaining && r < shuffledSeen.length; r++) {
          picked.push(shuffledSeen[r]);
        }
        for (const chQ of chapterQuestions) {
          seenSet.delete(chQ.id);
        }
      }

      for (const p of picked) {
        seenSet.add(p.id);
      }
      return picked;
    }
  }

  class BalancedRandomStrategy extends QuestionSelectionStrategy {
    constructor(shuffler, perChapterCount = 8) {
      super(shuffler);
      this.perChapterCount = perChapterCount;
    }

    select(questionRepo, seenIds = []) {
      const seenSet = new Set(seenIds);
      const combined = [];

      for (const chapter of questionRepo.getChapters()) {
        const chQuestions = questionRepo.getQuestionsByChapter(chapter.id);
        const picked = this._pickUnseenFirst(chQuestions, this.perChapterCount, seenSet);
        combined.push(...picked);
      }

      const mixed = this.shuffler.shuffle(combined).map((q) => q.withShuffledOptions(this.shuffler));
      return {
        questions: mixed,
        nextSeenIds: Array.from(seenSet)
      };
    }
  }

  class ChapterRandomStrategy extends QuestionSelectionStrategy {
    constructor(shuffler, chapterId, count = 8) {
      super(shuffler);
      this.chapterId = chapterId;
      this.count = count;
    }

    select(questionRepo, seenIds = []) {
      const seenSet = new Set(seenIds);
      const chQuestions = questionRepo.getQuestionsByChapter(this.chapterId);
      const picked = this._pickUnseenFirst(chQuestions, this.count, seenSet);
      const prepared = this.shuffler.shuffle(picked).map((q) => q.withShuffledOptions(this.shuffler));

      return {
        questions: prepared,
        nextSeenIds: Array.from(seenSet)
      };
    }
  }

  class RetryWrongStrategy extends QuestionSelectionStrategy {
    constructor(shuffler, wrongQuestions = []) {
      super(shuffler);
      this.wrongQuestions = wrongQuestions;
    }

    select(_questionRepo, seenIds = []) {
      const prepared = this.shuffler
        .shuffle(this.wrongQuestions)
        .map((q) => q.withShuffledOptions(this.shuffler));

      return {
        questions: prepared,
        nextSeenIds: seenIds.slice()
      };
    }
  }

  class RandomWorksheetStrategy extends QuestionSelectionStrategy {
    constructor(shuffler, perChapterCount = 8) {
      super(shuffler);
      this.perChapterCount = perChapterCount;
    }

    select(questionRepo, seenIds = []) {
      const balanced = new BalancedRandomStrategy(this.shuffler, this.perChapterCount);
      const result = balanced.select(questionRepo, []);
      result.questions.sort((a, b) => a.chapterId - b.chapterId);
      return {
        questions: result.questions,
        nextSeenIds: seenIds.slice()
      };
    }
  }

  class FullBankWorksheetStrategy extends QuestionSelectionStrategy {
    select(questionRepo, seenIds = []) {
      const all = questionRepo.getAllQuestions().sort((a, b) => a.chapterId - b.chapterId);
      return {
        questions: all,
        nextSeenIds: seenIds.slice()
      };
    }
  }

  class KisiKisiBlueprintWorksheetStrategy extends QuestionSelectionStrategy {
    constructor(shuffler, blueprint) {
      super(shuffler);
      this.blueprint = blueprint;
    }

    select(questionRepo, seenIds = []) {
      const perChapter = (this.blueprint && this.blueprint.pgPerChapter) || 7;
      const randomWs = new RandomWorksheetStrategy(this.shuffler, perChapter);
      const result = randomWs.select(questionRepo, seenIds);
      return {
        questions: result.questions,
        isianQuestions: this.blueprint ? this.blueprint.isianQuestions : [],
        uraianQuestions: this.blueprint ? this.blueprint.uraianQuestions : [],
        nextSeenIds: seenIds.slice()
      };
    }
  }

  ns.strategies.QuestionSelectionStrategy = QuestionSelectionStrategy;
  ns.strategies.BalancedRandomStrategy = BalancedRandomStrategy;
  ns.strategies.ChapterRandomStrategy = ChapterRandomStrategy;
  ns.strategies.RetryWrongStrategy = RetryWrongStrategy;
  ns.strategies.RandomWorksheetStrategy = RandomWorksheetStrategy;
  ns.strategies.FullBankWorksheetStrategy = FullBankWorksheetStrategy;
  ns.strategies.KisiKisiBlueprintWorksheetStrategy = KisiKisiBlueprintWorksheetStrategy;
})(window.PancasilaQuiz);
