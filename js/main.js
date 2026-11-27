(function (ns) {
  'use strict';

  function bootstrap() {
    const {
      subjects: { pkn, pai, registerPknIllustrations, registerPaiIllustrations },
      repositories: { LocalStorageAdapter, SubjectRegistry },
      services: {
        FisherYatesShuffler,
        MascotRenderer,
        IllustrationRegistry,
        WebAudioSoundService,
        ConfettiService,
        RankEvaluator
      },
      ui: { ViewManager, SubjectTabBar, HomeView, QuizView, ResultView, WorksheetView },
      controllers: { QuizController }
    } = ns;

    const subjectRegistry = new SubjectRegistry()
      .register(pkn)
      .register(pai);

    const illustrationRegistry = new IllustrationRegistry();
    registerPknIllustrations(illustrationRegistry);
    registerPaiIllustrations(illustrationRegistry);

    const storageAdapter = new LocalStorageAdapter(window.localStorage);
    const shuffler = new FisherYatesShuffler();
    const mascotRenderer = new MascotRenderer();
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

    const subjectTabBar = new SubjectTabBar(document.getElementById('subject-tab-bar'));
    const homeView = new HomeView(homeEl, mascotRenderer, document);
    const quizView = new QuizView(quizEl, mascotRenderer, illustrationRegistry, document);
    const resultView = new ResultView(resultEl, mascotRenderer);
    const worksheetView = new WorksheetView(worksheetEl, illustrationRegistry);

    const controller = new QuizController({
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
      defaultSubjectId: 'pkn',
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
