(function (ns) {
  'use strict';

  class ViewManager {
    constructor(win = window) {
      this.win = win;
      this.views = new Map();
      this.activeName = null;
    }

    register(name, element) {
      if (!name || !element) {
        throw new Error('ViewManager#register requires name and element');
      }
      this.views.set(name, element);
      return this;
    }

    show(name) {
      if (!this.views.has(name)) {
        throw new Error('Unknown view: ' + name);
      }
      for (const [viewName, el] of this.views.entries()) {
        const isTarget = viewName === name;
        el.hidden = !isTarget;
        el.classList.toggle('active', isTarget);
      }
      this.activeName = name;
      if (this.win && typeof this.win.scrollTo === 'function') {
        this.win.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    getActiveName() {
      return this.activeName;
    }
  }

  ns.ui.ViewManager = ViewManager;
})(window.PancasilaQuiz);
