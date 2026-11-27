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

  function svgFrame(bgTop, bgBottom, inner) {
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
      const fn = this.renderers.get(type) || this.renderers.get('garuda-shield');
      return fn ? fn() : '';
    }

    static createDefault() {
      const registry = new IllustrationRegistry();
      registry
        .register('calendar-mei', () => svgFrame('#FFE5EC', '#FFF3B0',
          '<rect x="44" y="24" width="92" height="76" rx="14" fill="#FFF" stroke="#FF5E62" stroke-width="3"/>' +
          '<rect x="44" y="24" width="92" height="24" rx="12" fill="#FF5E62"/>' +
          '<circle cx="64" cy="22" r="5" fill="#FFD166" stroke="#333" stroke-width="2"/>' +
          '<circle cx="116" cy="22" r="5" fill="#FFD166" stroke="#333" stroke-width="2"/>' +
          '<text x="90" y="41" text-anchor="middle" font-size="11" font-weight="800" fill="#FFF">MEI - JUNI</text>' +
          '<text x="90" y="75" text-anchor="middle" font-size="22" font-weight="900" fill="#D62828">29–1</text>' +
          '<text x="90" y="92" text-anchor="middle" font-size="10" font-weight="800" fill="#555">1945</text>'
        ))
        .register('panitia-sembilan', () => svgFrame('#FFF1E6', '#FFD6A5',
          '<circle cx="90" cy="40" r="14" fill="#FF595E" stroke="#333" stroke-width="2.5"/>' +
          '<path d="M68 78 Q90 56 112 78" fill="#FF924C" stroke="#333" stroke-width="2.5"/>' +
          '<circle cx="52" cy="48" r="11" fill="#1982C4" stroke="#333" stroke-width="2.2"/>' +
          '<path d="M35 82 Q52 64 69 82" fill="#4EA8DE" stroke="#333" stroke-width="2.2"/>' +
          '<circle cx="128" cy="48" r="11" fill="#8AC926" stroke="#333" stroke-width="2.2"/>' +
          '<path d="M111 82 Q128 64 145 82" fill="#A7C957" stroke="#333" stroke-width="2.2"/>' +
          '<rect x="65" y="84" width="50" height="22" rx="11" fill="#FFD166" stroke="#333" stroke-width="2"/>' +
          '<text x="90" y="99" text-anchor="middle" font-size="11" font-weight="900" fill="#333">9 TOKOH</text>'
        ))
        .register('scroll-lisan', () => svgFrame('#FFE8D6', '#FFD166',
          '<rect x="42" y="24" width="76" height="72" rx="10" fill="#FFFDF5" stroke="#D97706" stroke-width="3"/>' +
          '<line x1="56" y1="42" x2="104" y2="42" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="56" y1="56" x2="104" y2="56" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="56" y1="70" x2="94" y2="70" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="132" cy="60" r="20" fill="#FF5E62" stroke="#333" stroke-width="2.5"/>' +
          '<path d="M123 55 Q132 48 141 55 Q141 67 132 70 Q123 67 123 55 Z" fill="#FFF"/>' +
          '<path d="M115 44 L106 39 M113 60 L103 60 M115 76 L106 81" stroke="#FF5E62" stroke-width="3" stroke-linecap="round"/>'
        ))
        .register('scroll-tertulis', () => svgFrame('#FFEDD5', '#FDE68A',
          '<rect x="48" y="20" width="84" height="80" rx="12" fill="#FFFDF7" stroke="#B45309" stroke-width="3"/>' +
          '<circle cx="48" cy="28" r="8" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>' +
          '<circle cx="48" cy="92" r="8" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>' +
          '<line x1="64" y1="40" x2="118" y2="40" stroke="#EF476F" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="64" y1="54" x2="118" y2="54" stroke="#06D6A0" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="64" y1="68" x2="118" y2="68" stroke="#118AB2" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M124 72 L148 48 L156 56 L132 80 L120 84 Z" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2"/>'
        ))
        .register('soepomo-unity', () => svgFrame('#E0F2FE', '#BAE6FD',
          '<circle cx="90" cy="60" r="36" fill="#FFF" stroke="#0284C7" stroke-width="3"/>' +
          '<path d="M68 62 Q90 36 112 62 Q90 88 68 62 Z" fill="#38BDF8" opacity="0.4"/>' +
          '<circle cx="72" cy="54" r="10" fill="#FB7185" stroke="#333" stroke-width="2"/>' +
          '<circle cx="108" cy="54" r="10" fill="#34D399" stroke="#333" stroke-width="2"/>' +
          '<circle cx="90" cy="72" r="10" fill="#FBBF24" stroke="#333" stroke-width="2"/>' +
          '<polygon points="90,28 93,35 100,36 95,41 96,48 90,44 84,48 85,41 80,36 87,35" fill="#F59E0B"/>'
        ))
        .register('soekarno-june1', () => svgFrame('#FEE2E2', '#FDE68A',
          '<rect x="46" y="22" width="88" height="76" rx="16" fill="#FFF" stroke="#DC2626" stroke-width="3"/>' +
          '<rect x="46" y="22" width="88" height="22" rx="14" fill="#DC2626"/>' +
          '<text x="90" y="38" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">JUNI 1945</text>' +
          '<text x="90" y="75" text-anchor="middle" font-size="30" font-weight="900" fill="#DC2626">1</text>' +
          '<polygon points="145,26 148,32 155,33 150,38 151,45 145,41 139,45 140,38 135,33 142,32" fill="#FBBF24"/>'
        ))
        .register('piagam-jakarta', () => svgFrame('#FEF3C7', '#FDE68A',
          '<rect x="52" y="20" width="76" height="82" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>' +
          '<circle cx="90" cy="40" r="12" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>' +
          '<polygon points="90,32 92,37 98,38 94,42 95,47 90,44 85,47 86,42 82,38 88,37" fill="#FFF"/>' +
          '<line x1="66" y1="62" x2="114" y2="62" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/>' +
          '<line x1="66" y1="74" x2="114" y2="74" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>' +
          '<rect x="64" y="84" width="52" height="14" rx="7" fill="#EA580C"/>' +
          '<text x="90" y="94" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFF">22 JUNI</text>'
        ))
        .register('nusantara-east', () => svgFrame('#DBEAFE', '#FED7AA',
          '<path d="M22 65 Q40 48 56 62 Q42 74 22 65 Z" fill="#10B981" stroke="#065F46" stroke-width="2"/>' +
          '<path d="M58 68 Q78 60 95 70 Q76 78 58 68 Z" fill="#34D399" stroke="#065F46" stroke-width="2"/>' +
          '<path d="M74 44 Q94 34 106 50 Q86 58 74 44 Z" fill="#10B981" stroke="#065F46" stroke-width="2"/>' +
          '<path d="M110 48 Q128 38 136 56 Q120 62 110 48 Z" fill="#34D399" stroke="#065F46" stroke-width="2"/>' +
          '<path d="M138 56 Q158 46 164 66 Q146 74 138 56 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.4"/>' +
          '<circle cx="150" cy="60" r="14" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="4 3"/>' +
          '<path d="M46 92 Q90 78 134 92" fill="none" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>'
        ))
        .register('ppki-uud', () => svgFrame('#FEF08A', '#FDBA74',
          '<rect x="44" y="28" width="92" height="66" rx="12" fill="#DC2626" stroke="#7F1D1D" stroke-width="3"/>' +
          '<rect x="52" y="34" width="76" height="54" rx="8" fill="#FFFDF7"/>' +
          '<text x="90" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="#B91C1C">UUD 1945</text>' +
          '<rect x="60" y="64" width="60" height="16" rx="8" fill="#F59E0B"/>' +
          '<text x="90" y="75" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">18 AGUSTUS</text>'
        ))
        .register('garuda-shield', () => svgFrame('#FFE4E6', '#FEF3C7',
          '<path d="M90 18 L128 32 L124 72 Q112 96 90 104 Q68 96 56 72 L52 32 Z" fill="#FFD166" stroke="#B45309" stroke-width="3"/>' +
          '<path d="M90 26 L120 38 L117 69 Q107 88 90 95 Q73 88 63 69 L60 38 Z" fill="#EF4444"/>' +
          '<rect x="75" y="46" width="30" height="28" rx="6" fill="#1E293B"/>' +
          '<polygon points="90,50 93,57 100,58 95,63 96,70 90,66 84,70 85,63 80,58 87,57" fill="#FFD166"/>'
        ))
        .register('iman-ibadah', () => svgFrame('#E0F7FA', '#B2EBF2',
          '<circle cx="90" cy="56" r="34" fill="#FFF" stroke="#0096C7" stroke-width="3"/>' +
          '<path d="M76 62 L90 36 L104 62 Z" fill="#48CAE4" stroke="#0077B6" stroke-width="2.5"/>' +
          '<rect x="70" y="62" width="40" height="20" rx="5" fill="#90E0EF" stroke="#0077B6" stroke-width="2.5"/>' +
          '<polygon points="90,14 93,21 100,22 95,27 96,34 90,30 84,34 85,27 80,22 87,21" fill="#FFD166" stroke="#E09F00" stroke-width="1.5"/>'
        ))
        .register('akhlak-teman', () => svgFrame('#E0F2FE', '#DCFCE7',
          '<circle cx="65" cy="48" r="14" fill="#FDBA74" stroke="#333" stroke-width="2.5"/>' +
          '<path d="M46 90 Q65 66 84 90" fill="#3B82F6" stroke="#333" stroke-width="2.5"/>' +
          '<circle cx="115" cy="48" r="14" fill="#FDE68A" stroke="#333" stroke-width="2.5"/>' +
          '<path d="M96 90 Q115 66 134 90" fill="#10B981" stroke="#333" stroke-width="2.5"/>' +
          '<path d="M84 30 C84 25 90 24 91 29 C92 24 98 25 98 30 C98 36 91 41 91 41 C91 41 84 36 84 30 Z" fill="#FB7185"/>'
        ))
        .register('nasionalisme-flag', () => svgFrame('#E0F2FE', '#FFE4E6',
          '<rect x="52" y="20" width="6" height="84" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="2"/>' +
          '<circle cx="55" cy="18" r="5" fill="#FBBF24" stroke="#B45309" stroke-width="2"/>' +
          '<path d="M58 24 Q92 18 128 28 L128 48 Q92 38 58 44 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>' +
          '<path d="M58 44 Q92 38 128 48 L128 68 Q92 58 58 64 Z" fill="#FFFFFF" stroke="#991B1B" stroke-width="2"/>' +
          '<path d="M138 74 C138 69 144 68 145 73 C146 68 152 69 152 74 C152 80 145 85 145 85 C145 85 138 80 138 74 Z" fill="#EF4444"/>'
        ))
        .register('patriotisme-heart', () => svgFrame('#FFE4E6', '#E0F2FE',
          '<path d="M90 96 C90 96 42 68 42 42 C42 26 56 18 70 22 C80 25 87 33 90 38 C93 33 100 25 110 22 C124 18 138 26 138 42 C138 68 90 96 90 96 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>' +
          '<polygon points="90,42 94,52 104,53 96,60 98,70 90,65 82,70 84,60 76,53 86,52" fill="#FFD166"/>'
        ))
        .register('gotong-royong', () => svgFrame('#CCFBF1', '#E0F2FE',
          '<rect x="34" y="68" width="112" height="24" rx="8" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>' +
          '<circle cx="56" cy="46" r="12" fill="#FB7185" stroke="#333" stroke-width="2.2"/>' +
          '<circle cx="90" cy="42" r="12" fill="#38BDF8" stroke="#333" stroke-width="2.2"/>' +
          '<circle cx="124" cy="46" r="12" fill="#34D399" stroke="#333" stroke-width="2.2"/>' +
          '<path d="M44 68 L68 68 L64 56 L48 56 Z" fill="#E11D48"/>' +
          '<path d="M78 68 L102 68 L98 54 L82 54 Z" fill="#0284C7"/>' +
          '<path d="M112 68 L136 68 L132 56 L116 56 Z" fill="#059669"/>'
        ))
        .register('musyawarah-circle', () => svgFrame('#E0F2FE', '#FEF9C3',
          '<ellipse cx="90" cy="64" rx="44" ry="22" fill="#FDE68A" stroke="#B45309" stroke-width="3"/>' +
          '<circle cx="54" cy="44" r="11" fill="#38BDF8" stroke="#333" stroke-width="2"/>' +
          '<circle cx="90" cy="34" r="11" fill="#FB7185" stroke="#333" stroke-width="2"/>' +
          '<circle cx="126" cy="44" r="11" fill="#34D399" stroke="#333" stroke-width="2"/>' +
          '<rect x="74" y="54" width="32" height="16" rx="8" fill="#10B981"/>' +
          '<path d="M84 62 L88 66 L96 58" fill="none" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/>'
        ))
        .register('norma-book', () => svgFrame('#DCFCE7', '#BBF7D0',
          '<path d="M38 30 Q64 24 90 34 Q116 24 142 30 L142 90 Q116 84 90 94 Q64 84 38 90 Z" fill="#FFF" stroke="#059669" stroke-width="3"/>' +
          '<line x1="90" y1="34" x2="90" y2="94" stroke="#059669" stroke-width="3"/>' +
          '<line x1="50" y1="48" x2="80" y2="48" stroke="#34D399" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="50" y1="62" x2="80" y2="62" stroke="#34D399" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="100" y1="48" x2="130" y2="48" stroke="#10B981" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="100" y1="62" x2="130" y2="62" stroke="#10B981" stroke-width="4" stroke-linecap="round"/>'
        ))
        .register('norma-shield-safe', () => svgFrame('#D1FAE5', '#CCFBF1',
          '<path d="M90 18 L128 32 L124 72 Q112 96 90 104 Q68 96 56 72 L52 32 Z" fill="#10B981" stroke="#065F46" stroke-width="3"/>' +
          '<path d="M74 60 L86 72 L108 46" fill="none" stroke="#FFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
        ))
        .register('norma-handshake', () => svgFrame('#ECFCCB', '#D1FAE5',
          '<rect x="34" y="48" width="46" height="24" rx="12" fill="#FDBA74" stroke="#333" stroke-width="2.5" transform="rotate(-12 57 60)"/>' +
          '<rect x="100" y="48" width="46" height="24" rx="12" fill="#FDE68A" stroke="#333" stroke-width="2.5" transform="rotate(12 123 60)"/>' +
          '<circle cx="90" cy="60" r="18" fill="#34D399" stroke="#065F46" stroke-width="2.5"/>' +
          '<path d="M82 60 L88 66 L99 54" fill="none" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>'
        ))
        .register('norma-change', () => svgFrame('#E0F2FE', '#DCFCE7',
          '<path d="M52 56 A38 38 0 0 1 124 44" fill="none" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round"/>' +
          '<polygon points="128,50 116,44 126,34" fill="#0EA5E9"/>' +
          '<path d="M128 64 A38 38 0 0 1 56 76" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>' +
          '<polygon points="52,70 64,76 54,86" fill="#10B981"/>' +
          '<circle cx="90" cy="60" r="15" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>'
        ))
        .register('norma-agama', () => svgFrame('#F3E8FF', '#FCE7F3',
          '<rect x="50" y="26" width="80" height="68" rx="12" fill="#9B5DE5" stroke="#5B21B6" stroke-width="3"/>' +
          '<rect x="58" y="34" width="64" height="52" rx="8" fill="#FFF"/>' +
          '<polygon points="90,40 95,52 108,53 98,62 101,75 90,68 79,75 82,62 72,53 85,52" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>'
        ))
        .register('norma-kesopanan', () => svgFrame('#FCE7F3', '#FFE4E6',
          '<circle cx="90" cy="62" r="34" fill="#FFF" stroke="#EC4899" stroke-width="3"/>' +
          '<circle cx="90" cy="62" r="22" fill="#FCE7F3" stroke="#F472B6" stroke-width="2"/>' +
          '<rect x="42" y="36" width="7" height="48" rx="3.5" fill="#94A3B8"/>' +
          '<ellipse cx="134" cy="42" rx="7" ry="10" fill="#94A3B8"/>' +
          '<rect x="131" y="50" width="6" height="34" rx="3" fill="#94A3B8"/>' +
          '<path d="M84 56 C84 52 90 51 90 55 C90 51 96 52 96 56 C96 61 90 65 90 65 C90 65 84 61 84 56 Z" fill="#EC4899"/>'
        ))
        .register('norma-kesusilaan', () => svgFrame('#EDE9FE', '#FCE7F3',
          '<path d="M90 92 C90 92 48 66 48 44 C48 30 60 22 72 26 C81 29 87 36 90 40 C93 36 99 29 108 26 C120 22 132 30 132 44 C132 66 90 92 90 92 Z" fill="#F472B6" stroke="#BE185D" stroke-width="3"/>' +
          '<circle cx="90" cy="54" r="14" fill="#FFF" opacity="0.9"/>' +
          '<path d="M83 54 L88 59 L98 49" fill="none" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/>'
        ))
        .register('norma-hukum', () => svgFrame('#E0E7FF', '#F3E8FF',
          '<path d="M52 68 Q52 28 90 28 Q128 28 128 68 L118 76 L62 76 Z" fill="#3B82F6" stroke="#1E3A8A" stroke-width="3"/>' +
          '<path d="M62 46 Q90 36 118 46 L114 64 L66 64 Z" fill="#93C5FD" stroke="#1E3A8A" stroke-width="2"/>' +
          '<rect x="74" y="76" width="32" height="10" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>' +
          '<circle cx="144" cy="36" r="12" fill="#EF4444" stroke="#7F1D1D" stroke-width="2"/>' +
          '<circle cx="144" cy="36" r="5" fill="#FFF"/>'
        ));

      return registry;
    }
  }

  ns.services.MascotRenderer = MascotRenderer;
  ns.services.IllustrationRegistry = IllustrationRegistry;
})(window.PancasilaQuiz);
