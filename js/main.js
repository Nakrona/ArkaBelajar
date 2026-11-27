(function (ns) {
  'use strict';

  function bootstrap() {
    const {
      data: { CHAPTERS_DATA, QUESTIONS_DATA },
      repositories: { LocalStorageAdapter, QuestionRepository, ProgressRepository },
      services: {
        FisherYatesShuffler,
        MascotRenderer,
        IllustrationRegistry,
        WebAudioSoundService,
        ConfettiService,
        RankEvaluator
      },
      ui: { ViewManager, HomeView, QuizView, ResultView, WorksheetView },
      controllers: { QuizController }
    } = ns;

    const storageAdapter = new LocalStorageAdapter(window.localStorage);
    const questionRepo = new QuestionRepository(CHAPTERS_DATA, QUESTIONS_DATA);
    const progressRepo = new ProgressRepository(storageAdapter);

    const shuffler = new FisherYatesShuffler();
    const mascotRenderer = new MascotRenderer();
    const illustrationRegistry = IllustrationRegistry.createDefault();
    const soundPlayer = new WebAudioSoundService(window);
    const confettiService = new ConfettiService(document.getElementById('confetti-canvas'), window);
    const rankEvaluator = new RankEvaluator();

    const homeEl = document.getElementById('screen-home');
    const quizEl = document.getElementById('screen-quiz');
    const resultEl = document.getElementById('screen-result');
    const worksheetEl = document.getElementById('screen-worksheet');

    const viewManager = new ViewManager(window)
      .register('home', homeEl)
      .register('quiz', quizEl)
      .register('result', resultEl)
      .register('worksheet', worksheetEl);

    const homeView = new HomeView(homeEl, mascotRenderer);
    const quizView = new QuizView(quizEl, mascotRenderer, illustrationRegistry, document);
    const resultView = new ResultView(resultEl, mascotRenderer);
    const worksheetView = new WorksheetView(worksheetEl, illustrationRegistry);

    const controller = new QuizController({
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
      win: window
    });

    controller.init();
    ns.app = controller;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window.PancasilaQuiz);
