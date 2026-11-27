(function (ns) {
  'use strict';

  class MascotRenderer {
    render(mood = 'happy') {
      let eyeSvg = '';
      let mouthSvg = '';
      let extraSvg = '';

      if (mood === 'cheer') {
        eyeSvg =
          '<path d="M40 46 Q45 39 50 46" fill="none" stroke="#2D1B00" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M68 46 Q73 39 78 46" fill="none" stroke="#2D1B00" stroke-width="3.2" stroke-linecap="round"/>';
        mouthSvg = '<path d="M51 54 Q59 64 67 54 Z" fill="#FF6B6B" stroke="#2D1B00" stroke-width="2"/>';
        extraSvg =
          '<polygon points="18,22 21,29 28,30 23,35 24,42 18,38 12,42 13,35 8,30 15,29" fill="#FFD166" stroke="#E09F00" stroke-width="1.5"/>' +
          '<polygon points="100,18 102,24 108,25 104,29 105,35 100,32 95,35 96,29 92,25 98,24" fill="#4ECDC4" stroke="#0096C7" stroke-width="1.5"/>';
      } else if (mood === 'thinking') {
        eyeSvg =
          '<circle cx="45" cy="45" r="4.8" fill="#2D1B00"/><circle cx="46.5" cy="43.5" r="1.6" fill="#FFF"/>' +
          '<circle cx="73" cy="43" r="4.8" fill="#2D1B00"/><circle cx="74.5" cy="41.5" r="1.6" fill="#FFF"/>';
        mouthSvg = '<path d="M54 57 Q59 55 64 58" fill="none" stroke="#2D1B00" stroke-width="2.6" stroke-linecap="round"/>';
        extraSvg =
          '<circle cx="96" cy="28" r="3" fill="#70D6FF"/><circle cx="104" cy="20" r="4.5" fill="#70D6FF"/>' +
          '<circle cx="111" cy="12" r="6" fill="#FFD166"/>';
      } else if (mood === 'encourage') {
        eyeSvg =
          '<circle cx="45" cy="46" r="4.5" fill="#2D1B00"/><circle cx="46.5" cy="44.5" r="1.5" fill="#FFF"/>' +
          '<circle cx="73" cy="46" r="4.5" fill="#2D1B00"/><circle cx="74.5" cy="44.5" r="1.5" fill="#FFF"/>';
        mouthSvg = '<path d="M51 56 Q59 63 67 56" fill="none" stroke="#2D1B00" stroke-width="2.8" stroke-linecap="round"/>';
        extraSvg =
          '<path d="M98 30 C98 25 105 24 106 29 C107 24 114 25 114 30 C114 36 106 41 106 41 C106 41 98 36 98 30 Z" fill="#FF6B8B"/>';
      } else {
        eyeSvg =
          '<circle cx="45" cy="46" r="4.8" fill="#2D1B00"/><circle cx="46.5" cy="44.5" r="1.6" fill="#FFF"/>' +
          '<circle cx="73" cy="46" r="4.8" fill="#2D1B00"/><circle cx="74.5" cy="44.5" r="1.6" fill="#FFF"/>';
        mouthSvg = '<path d="M52 55 Q59 62 66 55" fill="none" stroke="#2D1B00" stroke-width="2.8" stroke-linecap="round"/>';
        extraSvg =
          '<circle cx="20" cy="30" r="4" fill="#FFD166"/>' +
          '<circle cx="102" cy="34" r="3.5" fill="#FF85A1"/>';
      }

      return (
        '<svg viewBox="0 0 120 110" width="96" height="88" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="garudaBody" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#FFD166"/>' +
              '<stop offset="100%" stop-color="#F4A261"/>' +
            '</linearGradient>' +
          '</defs>' +
          extraSvg +
          '<path d="M22 66 Q10 52 24 44 Q32 54 36 66 Z" fill="#E76F51" stroke="#2D1B00" stroke-width="2.5"/>' +
          '<path d="M96 66 Q108 52 94 44 Q86 54 82 66 Z" fill="#E76F51" stroke="#2D1B00" stroke-width="2.5"/>' +
          '<ellipse cx="59" cy="78" rx="25" ry="22" fill="url(#garudaBody)" stroke="#2D1B00" stroke-width="2.5"/>' +
          '<path d="M47 72 L71 72 L69 89 Q59 96 49 89 Z" fill="#FFFDF5" stroke="#2D1B00" stroke-width="2"/>' +
          '<path d="M49 74 L69 74 L68 81 L49 81 Z" fill="#EF476F"/>' +
          '<circle cx="59" cy="47" r="24" fill="url(#garudaBody)" stroke="#2D1B00" stroke-width="2.5"/>' +
          '<path d="M49 24 L54 12 L59 22 L64 11 L69 24" fill="#F4A261" stroke="#2D1B00" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<ellipse cx="38" cy="52" rx="4.5" ry="3" fill="#FF8FA3" opacity="0.75"/>' +
          '<ellipse cx="80" cy="52" rx="4.5" ry="3" fill="#FF8FA3" opacity="0.75"/>' +
          eyeSvg +
          '<path d="M53 50 L59 46 L65 50 L59 55 Z" fill="#FF9F1C" stroke="#2D1B00" stroke-width="1.8"/>' +
          mouthSvg +
        '</svg>'
      );
    }
  }

  function createSvgFrame(bgTop, bgBottom, inner) {
    return (
      '<svg viewBox="0 0 180 120" class="q-svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + bgTop + '"/>' +
            '<stop offset="100%" stop-color="' + bgBottom + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="4" y="4" width="172" height="112" rx="22" fill="url(#bgGrad)"/>' +
        '<circle cx="24" cy="24" r="7" fill="#FFFFFF" opacity="0.45"/>' +
        '<circle cx="156" cy="24" r="5" fill="#FFFFFF" opacity="0.5"/>' +
        '<circle cx="152" cy="96" r="8" fill="#FFFFFF" opacity="0.35"/>' +
        inner +
      '</svg>'
    );
  }

  class IllustrationRegistry {
    constructor() {
      this.renderers = new Map();
      this.fallbackType = 'default-star';
      this.register(this.fallbackType, () => createSvgFrame('#FEF3C7', '#E0F2FE',
        '<polygon points="90,22 99,45 124,47 105,63 111,88 90,74 69,88 75,63 56,47 81,45" fill="#FFD166" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>'
      ));
    }

    register(type, rendererFn) {
      if (!type || typeof rendererFn !== 'function') {
        throw new Error('IllustrationRegistry#register requires type and rendererFn');
      }
      this.renderers.set(type, rendererFn);
      return this;
    }

    has(type) {
      return this.renderers.has(type);
    }

    render(type) {
      const fn = this.renderers.get(type) || this.renderers.get('garuda-shield') || this.renderers.get(this.fallbackType);
      return fn ? fn() : '';
    }

    renderQuestionVisual(question, compact = false) {
      if (question && typeof question.hasPhoto === 'function' && question.hasPhoto()) {
        const photo = question.photo;
        const captionHtml = !compact && photo.caption
          ? '<figcaption class="photo-caption">' +
              '<span class="photo-caption-text">' + photo.caption + '</span>' +
              (photo.sourceName
                ? '<span class="photo-source-badge" title="' + (photo.sourceUrl || photo.sourceName) + '">📸 ' + photo.sourceName + '</span>'
                : '') +
            '</figcaption>'
          : '';
        return (
          '<figure class="q-photo-card' + (compact ? ' is-compact' : '') + '">' +
            '<img src="' + photo.src + '" alt="' + (photo.caption || 'Foto ilustrasi materi') + '" class="q-real-photo" loading="lazy">' +
            captionHtml +
          '</figure>'
        );
      }
      return this.render(question ? question.illustrationType : this.fallbackType);
    }
  }

  ns.services.MascotRenderer = MascotRenderer;
  ns.services.IllustrationRegistry = IllustrationRegistry;
  ns.services.createSvgFrame = createSvgFrame;
})(window.PancasilaQuiz);
