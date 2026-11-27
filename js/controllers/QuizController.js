(function (ns) {
  'use strict';

  class QuizController {
    constructor({
      questionRepo,
      progressRepo,
      shuffler,
      soundPlayer,
      confettiService,
      rankEvaluator,
      viewManager,
      homeView,
      quizView,
      resultView,
      worksheetView,
      win = window
    }) {
      this.questionRepo = questionRepo;
      this.progressRepo = progressRepo;
      this.shuffler = shuffler;
      this.soundPlayer = soundPlayer;
      this.confettiService = confettiService;
      this.rankEvaluator = rankEvaluator;
      this.viewManager = viewManager;
      this.homeView = homeView;
      this.quizView = quizView;
      this.resultView = resultView;
      this.worksheetView = worksheetView;
      this.win = win;

      this.session = null;
      this.lastChapterId = null;
      this.studentName = 'Sahabat Pancasila';
      this.worksheetIsAllBank = false;
      this.worksheetShowKey = false;
      this.worksheetQuestions = [];
    }

    init() {
      this._renderHome();
      this._bindEvents();
      this.viewManager.show('home');
    }

    _renderHome() {
      const chapters = this.questionRepo.getChapters();
      const questionCounts = new Map(
        chapters.map((ch) => [ch.id, this.questionRepo.getQuestionsByChapter(ch.id).length])
      );
      this.homeView.render({
        chapters,
        questionCounts,
        studentName: this.progressRepo.getStudentName(),
        bestScore: this.progressRepo.getBestScore(),
        seenCount: this.progressRepo.getSeenQuestionIds().length,
        totalBank: this.questionRepo.getTotalCount()
      });
    }

    _bindEvents() {
      this.homeView.bindHandlers({
        onStartAll: () => this.startAllRandom(),
        onStartChapter: (chapterId) => this.startChapterRandom(chapterId),
        onOpenWorksheet: () => this.openWorksheet(),
        onResetSeen: () => this.resetSeenHistory()
      });

      this.quizView.bindHandlers({
        onBackHome: () => this.viewManager.show('home'),
        onToggleSound: () => {
          const enabled = this.soundPlayer.toggle();
          this.quizView.updateSoundButton(enabled);
        },
        onSelectOption: (optIndex) => this.submitAnswer(optIndex),
        onPrev: () => this.prevQuestion(),
        onNext: () => this.nextQuestion(),
        onJumpTo: (index) => this.jumpToQuestion(index)
      });

      this.resultView.bindHandlers({
        onRetryWrong: () => this.startRetryWrong(),
        onPlayAgain: () => this.playAgain(),
        onPrint: () => this.win.print(),
        onBackHome: () => this.viewManager.show('home')
      });

      this.worksheetView.bindHandlers({
        onBackHome: () => this.viewManager.show('home'),
        onReshuffle: () => {
          this.worksheetIsAllBank = false;
          this._generateWorksheetQuestions();
          this._renderWorksheet();
        },
        onToggleScope: () => {
          this.worksheetIsAllBank = !this.worksheetIsAllBank;
          this._generateWorksheetQuestions();
          this._renderWorksheet();
        },
        onToggleKey: () => {
          this.worksheetShowKey = !this.worksheetShowKey;
          this._renderWorksheet();
        },
        onPrint: () => this.win.print()
      });
    }

    _captureStudentName() {
      const rawName = this.homeView.getStudentNameInput();
      this.progressRepo.saveStudentName(rawName);
      this.studentName = rawName || 'Sahabat Pancasila';
    }

    _startWithStrategy(mode, modeLabel, chapterId, strategy) {
      this._captureStudentName();
      const seenIds = this.progressRepo.getSeenQuestionIds();
      const { questions, nextSeenIds } = strategy.select(this.questionRepo, seenIds);

      this.progressRepo.saveSeenQuestionIds(nextSeenIds);
      this.homeView.updateProgress(nextSeenIds.length, this.questionRepo.getTotalCount());

      const { QuizSession } = ns.models;
      this.session = new QuizSession({
        mode,
        modeLabel,
        chapterId,
        questions
      });

      this.viewManager.show('quiz');
      this._renderActiveQuestion();
    }

    startAllRandom() {
      this.lastChapterId = null;
      const { BalancedRandomStrategy } = ns.strategies;
      const strategy = new BalancedRandomStrategy(this.shuffler, 8);
      this._startWithStrategy('all', '🎲 Petualangan 40 Soal Acak (Bank 120)', null, strategy);
    }

    startChapterRandom(chapterId) {
      this.lastChapterId = chapterId;
      const ch = this.questionRepo.getChapterById(chapterId);
      const { ChapterRandomStrategy } = ns.strategies;
      const strategy = new ChapterRandomStrategy(this.shuffler, chapterId, 8);
      this._startWithStrategy(
        'chapter',
        '🎲 Bab ' + ch.id + ': ' + ch.title + ' (8 Acak)',
        chapterId,
        strategy
      );
    }

    startRetryWrong() {
      if (!this.session) return;
      const wrongQuestions = this.session.getWrongQuestions();
      if (wrongQuestions.length === 0) return;
      const { RetryWrongStrategy } = ns.strategies;
      const strategy = new RetryWrongStrategy(this.shuffler, wrongQuestions);
      this._startWithStrategy('retry', '🔁 Latihan Soal yang Salah', null, strategy);
    }

    playAgain() {
      if (this.session && this.session.mode === 'chapter' && this.lastChapterId !== null) {
        this.startChapterRandom(this.lastChapterId);
      } else {
        this.startAllRandom();
      }
    }

    resetSeenHistory() {
      this.progressRepo.resetSeenQuestionIds();
      this.homeView.updateProgress(0, this.questionRepo.getTotalCount());
    }

    _renderActiveQuestion() {
      if (!this.session) return;
      const q = this.session.getCurrentQuestion();
      const chapter = this.questionRepo.getChapterById(q.chapterId);
      this.quizView.render(this.session, chapter, this.soundPlayer.isEnabled());
    }

    submitAnswer(optionIndex) {
      if (!this.session) return;
      const result = this.session.submitAnswer(optionIndex);
      if (!result.accepted) return;

      if (result.isCorrect) {
        this.soundPlayer.playCorrect();
      } else {
        this.soundPlayer.playWrong();
      }
      this._renderActiveQuestion();
    }

    prevQuestion() {
      if (this.session && this.session.prev()) {
        this._renderActiveQuestion();
      }
    }

    nextQuestion() {
      if (!this.session) return;
      if (this.session.next()) {
        this._renderActiveQuestion();
      } else {
        this.finishQuiz();
      }
    }

    jumpToQuestion(index) {
      if (this.session && this.session.goTo(index)) {
        this._renderActiveQuestion();
      }
    }

    finishQuiz() {
      if (!this.session) return;
      const total = this.session.getTotal();
      const correct = this.session.getCorrectCount();
      const wrong = total - correct;
      const score = this.session.getScorePercentage();

      if (this.session.mode === 'all') {
        const bestScore = this.progressRepo.updateBestScore(score);
        this.homeView.updateBestScore(bestScore);
      }

      const rank = this.rankEvaluator.evaluate(score);
      const mastery = this.session.getChapterMastery(this.questionRepo.getChapters());
      const wrongCount = this.session.getWrongQuestions().length;

      this.resultView.render({
        studentName: this.studentName,
        score,
        correct,
        wrong,
        rank,
        mastery,
        wrongCount
      });

      this.viewManager.show('result');
      this.soundPlayer.playFanfare();
      if (score >= 60) {
        this.confettiService.launch();
      }
    }

    openWorksheet() {
      this.worksheetIsAllBank = false;
      this._generateWorksheetQuestions();
      this._renderWorksheet();
      this.viewManager.show('worksheet');
    }

    _generateWorksheetQuestions() {
      const { FullBankWorksheetStrategy, RandomWorksheetStrategy } = ns.strategies;
      const strategy = this.worksheetIsAllBank
        ? new FullBankWorksheetStrategy(this.shuffler)
        : new RandomWorksheetStrategy(this.shuffler, 8);
      this.worksheetQuestions = strategy.select(this.questionRepo, []).questions;
    }

    _renderWorksheet() {
      this.worksheetView.render({
        chapters: this.questionRepo.getChapters(),
        questions: this.worksheetQuestions,
        isAllBank: this.worksheetIsAllBank,
        showAnswerKey: this.worksheetShowKey
      });
    }
  }

  ns.controllers.QuizController = QuizController;
})(window.PancasilaQuiz);
