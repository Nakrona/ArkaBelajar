(function (ns) {
  'use strict';

  class Chapter {
    constructor({ id, title, subtitle, color, accent, bgSoft, image, summary }) {
      if (typeof id !== 'number' || !title) {
        throw new Error('Invalid Chapter payload');
      }
      this.id = id;
      this.title = title;
      this.subtitle = subtitle || '';
      this.color = color || '#FF5E62';
      this.accent = accent || '#FFB347';
      this.bgSoft = bgSoft || '#FFF0F0';
      this.image = image || '';
      this.summary = summary || '';
      Object.freeze(this);
    }
  }

  ns.models.Chapter = Chapter;
})(window.PancasilaQuiz);
