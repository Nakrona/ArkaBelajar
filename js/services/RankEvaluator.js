(function (ns) {
  'use strict';

  class RankEvaluator {
    evaluate(score) {
      if (score >= 90) {
        return { stars: 5, title: 'Juara Pancasila Sejati!', mascotMood: 'cheer' };
      }
      if (score >= 75) {
        return { stars: 4, title: 'Bintang Pancasila Hebat!', mascotMood: 'cheer' };
      }
      if (score >= 60) {
        return { stars: 3, title: 'Penjelajah Nusantara Keren!', mascotMood: 'happy' };
      }
      if (score >= 40) {
        return { stars: 2, title: 'Semangat Belajar Pancasila!', mascotMood: 'happy' };
      }
      return { stars: 1, title: 'Ayo Terus Berlatih, Kamu Pasti Bisa!', mascotMood: 'encourage' };
    }
  }

  ns.services.RankEvaluator = RankEvaluator;
})(window.PancasilaQuiz);
