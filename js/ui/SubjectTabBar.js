(function (ns) {
  'use strict';

  class SubjectTabBar {
    constructor(rootEl) {
      this.root = rootEl;
      this.onSelectSubject = null;
    }

    render(subjects, activeSubjectId) {
      if (!this.root) return;
      this.root.innerHTML = subjects
        .map((subject) => {
          const isActive = subject.id === activeSubjectId;
          return (
            '<button type="button" role="tab" aria-selected="' + String(isActive) + '" ' +
            'class="subject-tab-btn' + (isActive ? ' is-active' : '') + '" ' +
            'style="--tab-color:' + subject.themeColor + ';--tab-soft:' + subject.softBg + ';" ' +
            'data-subject-id="' + subject.id + '">' +
              '<span class="subject-tab-title">' + subject.tabLabel + '</span>' +
              '<span class="subject-tab-meta">' + subject.questionsData.length + ' Soal' +
              (subject.hasKisiKisiBlueprint() ? ' + Kisi-Kisi' : '') + '</span>' +
            '</button>'
          );
        })
        .join('');

      const buttons = this.root.querySelectorAll('.subject-tab-btn');
      for (const btn of buttons) {
        btn.addEventListener('click', () => {
          if (this.onSelectSubject) {
            this.onSelectSubject(btn.getAttribute('data-subject-id'));
          }
        });
      }
    }

    bindOnSelect(handler) {
      this.onSelectSubject = handler;
    }
  }

  ns.ui.SubjectTabBar = SubjectTabBar;
})(window.PancasilaQuiz);
