(function (ns) {
  'use strict';

  class SubjectRegistry {
    constructor() {
      this.subjects = new Map();
    }

    register(subjectConfig) {
      const { SubjectConfig } = ns.models;
      const config = subjectConfig instanceof SubjectConfig
        ? subjectConfig
        : new SubjectConfig(subjectConfig);
      this.subjects.set(config.id, config);
      return this;
    }

    has(subjectId) {
      return this.subjects.has(subjectId);
    }

    get(subjectId) {
      if (!this.subjects.has(subjectId)) {
        throw new Error('Unknown subject: ' + subjectId);
      }
      return this.subjects.get(subjectId);
    }

    getAll() {
      return Array.from(this.subjects.values());
    }
  }

  ns.repositories.SubjectRegistry = SubjectRegistry;
})(window.PancasilaQuiz);
