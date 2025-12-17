<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const canvasRef = ref(null);
let animationFrameId;

// Konfigurasi Visual
const config = {
  particleColor: 'rgba(249, 115, 22, 0.7)', // Warna Bola (Orange Brand)
  lineColor: 'rgba(56, 189, 248)',         // Warna Kabel Neon (Cyan/Biru Muda)
  particleCount: 60,                        // Jumlah bola (Sesuaikan biar gak berat)
  connectionDistance: 150,                  // Jarak maksimal buat nyambung kabel
  speed: 0.5                                // Kecepatan gerak
};

onMounted(() => {
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  const particles = [];

  class Particle {
    constructor() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * config.speed; // Velocity X
      this.vy = (Math.random() - 0.5) * config.speed; // Velocity Y
      this.size = Math.random() * 2 + 1; // Ukuran random 1-3px
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = config.particleColor;
      ctx.fill();
    }
  }

  for (let i = 0; i < config.particleCount; i++) {
    particles.push(new Particle());
  }

  const animate = () => {
    ctx.clearRect(0, 0, w, h);
    
    particles.forEach((p, index) => {
      p.update();
      p.draw();

      for (let j = index + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < config.connectionDistance) {
          const opacity = 1 - (distance / config.connectionDistance);
          
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`; // Cyan Neon
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    animationFrameId = requestAnimationFrame(animate);
  };

  animate();

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
});
</script>

<template>
  <canvas 
    ref="canvasRef" 
    class="fixed top-0 left-0 w-full h-full -z-20 pointer-events-none"
  ></canvas>
</template>