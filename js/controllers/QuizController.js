(function (ns) {
  'use strict';

  class QuizController {
    constructor({
      subjectRegistry,
      storageAdapter,
      shuffler,
      soundPlayer,
      confettiService,
      rankEvaluator,
      viewManager,
      subjectTabBar,
      homeView,
      quizView,
      resultView,
      worksheetView,
      defaultSubjectId = 'pkn',
      win = window
    }) {
      this.subjectRegistry = subjectRegistry;
      this.storageAdapter = storageAdapter;
      this.shuffler = shuffler;
      this.soundPlayer = soundPlayer;
      this.confettiService = confettiService;
      this.rankEvaluator = rankEvaluator;
      this.viewManager = viewManager;
      this.subjectTabBar = subjectTabBar;
      this.homeView = homeView;
      this.quizView = quizView;
      this.resultView = resultView;
      this.worksheetView = worksheetView;
      this.win = win;

      this.activeSubjectId = defaultSubjectId;
      this.questionRepos = new Map();
      this.progressRepos = new Map();

      this.session = null;
      this.lastChapterId = null;
      this.studentName = 'Sahabat Belajar';
      this.worksheetScopeMode = 'random40'; // 'random40' | 'all120' | 'kisikisi'
      this.worksheetShowKey = false;
      this.worksheetBundle = { questions: [], isianQuestions: [], uraianQuestions: [] };
    }

    init() {
      this._renderTabs();
      this._renderHome();
      this._bindEvents();
      this.viewManager.show('home');
    }

    _getActiveSubject() {
      return this.subjectRegistry.get(this.activeSubjectId);
    }

    _getQuestionRepo(subjectId = this.activeSubjectId) {
      if (!this.questionRepos.has(subjectId)) {
        const subject = this.subjectRegistry.get(subjectId);
        const { QuestionRepository } = ns.repositories;
        this.questionRepos.set(
          subjectId,
          new QuestionRepository(subject.chaptersData, subject.questionsData)
        );
      }
      return this.questionRepos.get(subjectId);
    }

    _getProgressRepo(subjectId = this.activeSubjectId) {
      if (!this.progressRepos.has(subjectId)) {
        const { ProgressRepository } = ns.repositories;
        this.progressRepos.set(subjectId, new ProgressRepository(this.storageAdapter, subjectId));
      }
      return this.progressRepos.get(subjectId);
    }

    _renderTabs() {
      this.subjectTabBar.render(this.subjectRegistry.getAll(), this.activeSubjectId);
    }

    _renderHome() {
      const subject = this._getActiveSubject();
      const qRepo = this._getQuestionRepo();
      const pRepo = this._getProgressRepo();
      const chapters = qRepo.getChapters();
      const questionCounts = new Map(
        chapters.map((ch) => [ch.id, qRepo.getQuestionsByChapter(ch.id).length])
      );

      this.homeView.render({
        subject,
        chapters,
        questionCounts,
        studentName: pRepo.getStudentName(),
        bestScore: pRepo.getBestScore(),
        seenCount: pRepo.getSeenQuestionIds().length,
        totalBank: qRepo.getTotalCount()
      });
    }

    _bindEvents() {
      this.subjectTabBar.bindOnSelect((subjectId) => this.switchSubject(subjectId));

      this.homeView.bindHandlers({
        onStartAll: () => this.startAllRandom(),
        onStartChapter: (chapterId) => this.startChapterRandom(chapterId),
        onOpenWorksheet: () => this.openWorksheet('random40'),
        onOpenKisiKisi: () => this.openWorksheet('kisikisi'),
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
          if (this.worksheetScopeMode === 'all120') {
            this.worksheetScopeMode = 'random40';
          }
          this._generateWorksheetQuestions();
          this._renderWorksheet();
        },
        onKisiKisi: () => {
          this.worksheetScopeMode = 'kisikisi';
          this._generateWorksheetQuestions();
          this._renderWorksheet();
        },
        onToggleScope: () => {
          this.worksheetScopeMode = this.worksheetScopeMode === 'all120' ? 'random40' : 'all120';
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

    switchSubject(subjectId) {
      if (!this.subjectRegistry.has(subjectId)) return;
      this._captureStudentName();
      this.activeSubjectId = subjectId;
      this.session = null;
      this.lastChapterId = null;
      this._renderTabs();
      this._renderHome();
      this.viewManager.show('home');
    }

    _captureStudentName() {
      const rawName = this.homeView.getStudentNameInput();
      this._getProgressRepo().saveStudentName(rawName);
      this.studentName = rawName || 'Sahabat ' + this._getActiveSubject().rankPrefix;
    }

    _startWithStrategy(mode, modeLabel, chapterId, strategy) {
      this._captureStudentName();
      const qRepo = this._getQuestionRepo();
      const pRepo = this._getProgressRepo();
      const seenIds = pRepo.getSeenQuestionIds();
      const { questions, nextSeenIds } = strategy.select(qRepo, seenIds);

      pRepo.saveSeenQuestionIds(nextSeenIds);
      this.homeView.updateProgress(nextSeenIds.length, qRepo.getTotalCount());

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
      const subject = this._getActiveSubject();
      const { BalancedRandomStrategy } = ns.strategies;
      const strategy = new BalancedRandomStrategy(this.shuffler, 8);
      this._startWithStrategy(
        'all',
        '🎲 ' + subject.shortLabel + ' • 40 Soal Acak (Bank 120)',
        null,
        strategy
      );
    }

    startChapterRandom(chapterId) {
      this.lastChapterId = chapterId;
      const ch = this._getQuestionRepo().getChapterById(chapterId);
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
      const pRepo = this._getProgressRepo();
      pRepo.resetSeenQuestionIds();
      this.homeView.updateProgress(0, this._getQuestionRepo().getTotalCount());
    }

    _renderActiveQuestion() {
      if (!this.session) return;
      const q = this.session.getCurrentQuestion();
      const chapter = this._getQuestionRepo().getChapterById(q.chapterId);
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
      const subject = this._getActiveSubject();
      const qRepo = this._getQuestionRepo();
      const pRepo = this._getProgressRepo();

      const total = this.session.getTotal();
      const correct = this.session.getCorrectCount();
      const wrong = total - correct;
      const score = this.session.getScorePercentage();

      if (this.session.mode === 'all') {
        const bestScore = pRepo.updateBestScore(score);
        this.homeView.updateBestScore(bestScore);
      }

      const rank = this.rankEvaluator.evaluate(score, subject.rankPrefix);
      const mastery = this.session.getChapterMastery(qRepo.getChapters());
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

    openWorksheet(mode = 'random40') {
      const subject = this._getActiveSubject();
      this.worksheetScopeMode = mode === 'kisikisi' && subject.hasKisiKisiBlueprint()
        ? 'kisikisi'
        : 'random40';
      this._generateWorksheetQuestions();
      this._renderWorksheet();
      this.viewManager.show('worksheet');
    }

    _generateWorksheetQuestions() {
      const subject = this._getActiveSubject();
      const qRepo = this._getQuestionRepo();
      const {
        FullBankWorksheetStrategy,
        RandomWorksheetStrategy,
        KisiKisiBlueprintWorksheetStrategy
      } = ns.strategies;

      if (this.worksheetScopeMode === 'kisikisi' && subject.hasKisiKisiBlueprint()) {
        const strategy = new KisiKisiBlueprintWorksheetStrategy(this.shuffler, subject.kisiKisiBlueprint);
        this.worksheetBundle = strategy.select(qRepo, []);
        return;
      }

      const strategy = this.worksheetScopeMode === 'all120'
        ? new FullBankWorksheetStrategy(this.shuffler)
        : new RandomWorksheetStrategy(this.shuffler, 8);
      const result = strategy.select(qRepo, []);
      this.worksheetBundle = {
        questions: result.questions,
        isianQuestions: [],
        uraianQuestions: []
      };
    }

    _renderWorksheet() {
      this.worksheetView.render({
        subject: this._getActiveSubject(),
        chapters: this._getQuestionRepo().getChapters(),
        questions: this.worksheetBundle.questions,
        isianQuestions: this.worksheetBundle.isianQuestions,
        uraianQuestions: this.worksheetBundle.uraianQuestions,
        scopeMode: this.worksheetScopeMode,
        showAnswerKey: this.worksheetShowKey
      });
    }
  }

  ns.controllers.QuizController = QuizController;
})(window.PancasilaQuiz);
