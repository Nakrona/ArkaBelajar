(function (ns) {
  'use strict';

  class SubjectConfig {
    constructor({
      id,
      tabLabel,
      shortLabel,
      badgeText,
      heroTitle,
      heroDescription,
      heroImage,
      heroAlt,
      mascotTip,
      themeColor,
      accentColor,
      softBg,
      rankPrefix,
      chaptersData,
      questionsData,
      kisiKisiBlueprint = null
    }) {
      if (!id || !tabLabel || !Array.isArray(chaptersData) || !Array.isArray(questionsData)) {
        throw new Error('Invalid SubjectConfig payload');
      }
      this.id = id;
      this.tabLabel = tabLabel;
      this.shortLabel = shortLabel || tabLabel;
      this.badgeText = badgeText || tabLabel;
      this.heroTitle = heroTitle;
      this.heroDescription = heroDescription;
      this.heroImage = heroImage;
      this.heroAlt = heroAlt || heroTitle;
      this.mascotTip = mascotTip || '';
      this.themeColor = themeColor || '#FF5E62';
      this.accentColor = accentColor || '#FFB347';
      this.softBg = softBg || '#FFF0F0';
      this.rankPrefix = rankPrefix || shortLabel;
      this.chaptersData = chaptersData;
      this.questionsData = questionsData;
      this.kisiKisiBlueprint = kisiKisiBlueprint;
      Object.freeze(this);
    }

    hasKisiKisiBlueprint() {
      return Boolean(this.kisiKisiBlueprint);
    }
  }

  ns.models.SubjectConfig = SubjectConfig;
})(window.PancasilaQuiz);
