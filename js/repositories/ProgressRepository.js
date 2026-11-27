(function (ns) {
  'use strict';

  const SHARED_STUDENT_NAME_KEY = 'pancasila5_student_name';

  class ProgressRepository {
    constructor(storageAdapter, subjectKey = 'pkn') {
      if (!storageAdapter) {
        throw new Error('ProgressRepository requires a StorageAdapter');
      }
      this.storage = storageAdapter;
      this.subjectKey = subjectKey;
    }

    _bestScoreKey() {
      return this.subjectKey === 'pkn'
        ? 'pancasila5_best_score'
        : 'pancasila5_' + this.subjectKey + '_best_score';
    }

    _seenIdsKey() {
      return this.subjectKey === 'pkn'
        ? 'pancasila5_seen_ids'
        : 'pancasila5_' + this.subjectKey + '_seen_ids';
    }

    getStudentName() {
      return this.storage.getItem(SHARED_STUDENT_NAME_KEY) || '';
    }

    saveStudentName(name) {
      this.storage.setItem(SHARED_STUDENT_NAME_KEY, (name || '').trim());
    }

    getBestScore() {
      const raw = this.storage.getItem(this._bestScoreKey());
      if (raw === null) return null;
      const parsed = parseInt(raw, 10);
      return Number.isNaN(parsed) ? null : parsed;
    }

    updateBestScore(score) {
      const prev = this.getBestScore();
      if (prev === null || score >= prev) {
        this.storage.setItem(this._bestScoreKey(), score);
        return score;
      }
      return prev;
    }

    getSeenQuestionIds() {
      const raw = this.storage.getItem(this._seenIdsKey());
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (_err) {
        return [];
      }
    }

    saveSeenQuestionIds(ids) {
      this.storage.setItem(this._seenIdsKey(), JSON.stringify(ids || []));
    }

    resetSeenQuestionIds() {
      this.saveSeenQuestionIds([]);
    }
  }

  ns.repositories.ProgressRepository = ProgressRepository;
})(window.PancasilaQuiz);
