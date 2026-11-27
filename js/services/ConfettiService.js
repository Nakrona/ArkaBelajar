(function (ns) {
  'use strict';

  const CONFETTI_COLORS = ['#FF5E62', '#FFD166', '#06D6A0', '#118AB2', '#9B5DE5', '#F15BB5'];

  class ConfettiService {
    constructor(canvasElement, win = window) {
      this.canvas = canvasElement;
      this.win = win;
      this.animId = null;
    }

    launch() {
      if (!this.canvas) return;
      const ctx = this.canvas.getContext('2d');
      this.canvas.width = this.win.innerWidth;
      this.canvas.height = this.win.innerHeight;

      const pieces = [];
      for (let i = 0; i < 110; i++) {
        pieces.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * -this.canvas.height * 0.6,
          w: 8 + Math.random() * 8,
          h: 6 + Math.random() * 6,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          speedY: 2.5 + Math.random() * 3.5,
          speedX: (Math.random() - 0.5) * 2.4,
          rot: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 8
        });
      }

      this.stop();

      let frame = 0;
      const tick = () => {
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        frame++;
        let active = false;
        for (const p of pieces) {
          p.y += p.speedY;
          p.x += p.speedX;
          p.rot += p.rotSpeed;
          if (p.y < this.canvas.height + 20) active = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
        if (active && frame < 240) {
          this.animId = this.win.requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          this.animId = null;
        }
      };

      this.animId = this.win.requestAnimationFrame(tick);
    }

    stop() {
      if (this.animId !== null) {
        this.win.cancelAnimationFrame(this.animId);
        this.animId = null;
      }
    }
  }

  ns.services.ConfettiService = ConfettiService;
})(window.PancasilaQuiz);
