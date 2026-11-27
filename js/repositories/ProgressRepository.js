(function (ns) {
  'use strict';

  const KEYS = Object.freeze({
    STUDENT_NAME: 'pancasila5_student_name',
    BEST_SCORE: 'pancasila5_best_score',
    SEEN_IDS: 'pancasila5_seen_ids'
  });

  class ProgressRepository {
    constructor(storageAdapter) {
      if (!storageAdapter) {
        throw new Error('ProgressRepository requires a StorageAdapter');
      }
      this.storage = storageAdapter;
    }

    getStudentName() {
      return this.storage.getItem(KEYS.STUDENT_NAME) || '';
    }

    saveStudentName(name) {
      this.storage.setItem(KEYS.STUDENT_NAME, (name || '').trim());
    }

    getBestScore() {
      const raw = this.storage.getItem(KEYS.BEST_SCORE);
      if (raw === null) return null;
      const parsed = parseInt(raw, 10);
      return Number.isNaN(parsed) ? null : parsed;
    }

    updateBestScore(score) {
      const prev = this.getBestScore();
      if (prev === null || score >= prev) {
        this.storage.setItem(KEYS.BEST_SCORE, score);
        return score;
      }
      return prev;
    }

    getSeenQuestionIds() {
      const raw = this.storage.getItem(KEYS.SEEN_IDS);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (_err) {
        return [];
      }
    }

    saveSeenQuestionIds(ids) {
      this.storage.setItem(KEYS.SEEN_IDS, JSON.stringify(ids || []));
    }

    resetSeenQuestionIds() {
      this.saveSeenQuestionIds([]);
    }
  }

  ns.repositories.ProgressRepository = ProgressRepository;
})(window.PancasilaQuiz);
