'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

/* ============================================
   ✏️  GANTI BAGIAN INI SESUAI CERITA KAMU!
   ============================================ */
const CONFIG = {
  // Tanggal pertama kalian (format: YYYY-MM-DD)
  tanggalPertama: '2026-03-29',

  // Nama kalian
  namaCowok: 'Tegar',
  namaCewek: 'Eci',

  // Teks pembuka (muncul di layar gelap)
  pesanPembuka: 'Buat Eci, dibaca pelan-pelan ya...',

  // Judul di sampul buku
  judulBuku: 'Cerita Kita 🤍',

  // Halaman 1 — Hari Pertama
  hariPertama: {
    judul: 'Semuanya Dimulai dari Sini',
    teks: 'Jujur, semenjak kita bareng-bareng, hidup aku rasanya jauh lebih berwarna dan lebih berarti dari sebelum-sebelumnya.',
  },

  // Halaman 2 — Alasan (muncul satu-satu, typewriter)
  alasan: [
    'Aku suka banget tiap kali denger kamu ketawa, rasanya semua capek aku langsung ilang gitu aja...',
    'Caramu merhatiin hal-hal kecil tentang aku selalu bikin aku merasa beruntung banget bisa milikin kamu...',
    'Kamu itu selalu bisa jadi tempat paling nyaman buat aku cerita apa aja, tanpa perlu takut di-judge...',
    'Intinya, aku udah gak bisa lagi bayangin gimana masa depan aku kalau gak ada kamu di samping aku.',
  ],

  // Halaman 3 — Kata-kata jujur
  jujur: {
    judul: 'Yang Ada di Otak & Hatiku',
    baris: [
      'Aku pengen kamu tahu kalau sayangku ke kamu itu bener-bener nyata, Ci.',
      'Aku gak pernah main-main atau sekadar iseng waktu kita ngobrolin masa depan.',
      'Aku pengen jadi orang yang selalu nemenin kamu, baik pas lagi seneng maupun pas dunia lagi gak berpihak sama kamu.',
      'Kamu gak perlu ragu, karena aku beneran seserius itu sama hubungan kita.',
    ],
  },

  // Halaman 4 — Janji
  janji: {
    judul: 'Janji Aku ke Kamu',
    baris1: 'Jadi, gak usah takut atau ragu lagi ya buat jalanin hidup bareng aku...',
    baris2: 'Ayo kita hadapi semuanya berdua, susun mimpi-mimpi kita satu per satu.',
    baris3: 'Aku pilih kamu buat nemenin sisa hidup aku, Eci.',
  },
};

/* ============================================
   HEART PARTICLE (Canvas Background)
   ============================================ */
class Heart {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.init(true);
  }

  init(scatter = false) {
    this.x = Math.random() * this.w;
    this.y = scatter ? Math.random() * this.h : this.h + 20;
    this.size = Math.random() * 10 + 4;
    this.vy = -(Math.random() * 0.55 + 0.15);
    this.vx = (Math.random() - 0.5) * 0.25;
    this.opacity = Math.random() * 0.45 + 0.1; // Slightly brighter for cozy theme
    this.rot = Math.random() * 360;
    this.rotV = (Math.random() - 0.5) * 1.2;

    // Cozy cotton candy pastel colors
    const colors = [
      335 + Math.random() * 25, // Soft pink/rose
      175 + Math.random() * 25, // Baby blue/mint
      265 + Math.random() * 25, // Soft lavender
      25 + Math.random() * 25   // Warm peach/gold
    ];
    this.hue = colors[Math.floor(Math.random() * colors.length)];
    this.sat = 80 + Math.random() * 20; // Sweet saturation
    this.light = 70 + Math.random() * 15; // Bright pastel lighting
    this.wave = Math.random() * Math.PI * 2;
  }

  resize(w, h) { this.w = w; this.h = h; }

  update() {
    this.wave += 0.015;
    this.y += this.vy;
    this.x += this.vx + Math.sin(this.wave) * 0.25;
    this.rot += this.rotV;
    if (this.y < -this.size * 2) this.init();
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rot * Math.PI) / 180);
    ctx.fillStyle = `hsl(${this.hue},${this.sat}%,${this.light}%)`;
    const s = this.size;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.3);
    ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.25, 0, s * 0.6);
    ctx.bezierCurveTo(-s, -s * 0.25, -s * 0.5, -s, 0, -s * 0.3);
    ctx.fill();
    ctx.restore();
  }
}

/* ============================================
   SPARKLE PARTICLE (Final page)
   ============================================ */
class Sparkle {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 2.5 + 0.8;
    this.maxAlpha = Math.random() * 0.7 + 0.3;
    this.alpha = 0;
    this.phase = Math.random() * Math.PI * 2;
    this.speed = Math.random() * 0.04 + 0.015;
    this.hue = 35 + Math.random() * 25;
  }

  resize(w, h) { this.w = w; this.h = h; }

  update() {
    this.phase += this.speed;
    this.alpha = this.maxAlpha * (0.5 + 0.5 * Math.sin(this.phase));
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = `hsl(${this.hue},100%,78%)`;
    ctx.shadowColor = `hsl(${this.hue},100%,78%)`;
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/* ============================================
   CLICK HEART PARTICLE (Burst Effect)
   ============================================ */
class ClickHeart {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 4;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 2.5 + 1;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 1.5; // Slight upward force
    this.opacity = 1;
    this.decay = Math.random() * 0.015 + 0.015; // Fade out in about 1-2 seconds
    this.rot = Math.random() * 360;
    this.rotV = (Math.random() - 0.5) * 6;
    this.hue = 335 + Math.random() * 25; // Lovely red/pink range
    this.sat = 85 + Math.random() * 15;
    this.light = 60 + Math.random() * 15;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.rotV;
    this.opacity -= this.decay;
    this.vy += 0.06; // Gravity effect
    this.vx *= 0.97; // Air friction
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rot * Math.PI) / 180);
    ctx.fillStyle = `hsl(${this.hue},${this.sat}%,${this.light}%)`;
    const s = this.size;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.3);
    ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.25, 0, s * 0.6);
    ctx.bezierCurveTo(-s, -s * 0.25, -s * 0.5, -s, 0, -s * 0.3);
    ctx.fill();
    ctx.restore();
  }
}

/* ============================================
   FAIRY DUST PARTICLE TRAIL (Jejak Debu Peri)
   ============================================ */
class SparkleTrail {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 7 + 4; // Starting size
    this.opacity = 1;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 1.4 + 0.4;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 0.4; // Drift slightly upwards
    this.decay = Math.random() * 0.02 + 0.016; // Decay opacity
    this.rot = Math.random() * 360;
    this.rotV = (Math.random() - 0.5) * 4;
    this.hue = 35 + Math.random() * 20; // Sweet golden stardust tones
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.rotV;
    this.opacity -= this.decay;
    this.size *= 0.94; // Gracefully shrink
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rot * Math.PI) / 180);
    ctx.fillStyle = `hsl(${this.hue}, 100%, 75%)`;
    ctx.shadowColor = `hsl(${this.hue}, 100%, 75%)`;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    const r = this.size;
    // Elegant 4-pointed sparkle star path
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/* ============================================
   DIAGONAL SHOOTING STAR (Bintang Jatuh)
   ============================================ */
class ShootingStar {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.reset();
  }

  reset() {
    // Spawns from top-right down-left direction
    this.x = Math.random() * (this.w * 0.7) + this.w * 0.3;
    this.y = -60 - Math.random() * 120;
    this.speed = Math.random() * 5 + 4.5;
    this.dx = -this.speed;
    this.dy = this.speed * (0.6 + Math.random() * 0.35); // Diagonal trajectory angle
    this.length = Math.random() * 140 + 80;
    this.opacity = 0;
    this.maxOpacity = Math.random() * 0.45 + 0.25;
    this.phase = 'fadeIn'; // 'fadeIn' | 'shoot' | 'fadeOut'
    this.life = 0;
    this.maxLife = Math.random() * 80 + 90;
    this.hue = 340 + Math.random() * 40; // Pastel cotton-candy rose-gold / lilac hues
  }

  resize(w, h) {
    this.w = w;
    this.h = h;
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;
    this.life++;

    if (this.phase === 'fadeIn') {
      this.opacity += 0.04;
      if (this.opacity >= this.maxOpacity) {
        this.opacity = this.maxOpacity;
        this.phase = 'shoot';
      }
    } else if (this.phase === 'shoot') {
      if (this.life > this.maxLife * 0.75) {
        this.phase = 'fadeOut';
      }
    } else if (this.phase === 'fadeOut') {
      this.opacity -= 0.025;
      if (this.opacity <= 0) {
        this.reset();
      }
    }

    if (this.x < -this.length || this.y > this.h + this.length) {
      this.reset();
    }
  }

  draw(ctx) {
    if (this.opacity <= 0) return;
    ctx.save();
    ctx.globalAlpha = this.opacity;
    
    // Gradient trail representing romantic atmospheric friction
    const grad = ctx.createLinearGradient(
      this.x, this.y,
      this.x - this.dx * (this.length / this.speed * 0.6),
      this.y - this.dy * (this.length / this.speed * 0.6)
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.12, `hsla(${this.hue}, 100%, 75%, 0.85)`);
    grad.addColorStop(1, `hsla(${this.hue}, 100%, 75%, 0)`);

    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.random() * 1.2 + 1.3;
    ctx.lineCap = 'round';
    ctx.shadowColor = `hsla(${this.hue}, 100%, 80%, 0.55)`;
    ctx.shadowBlur = 9;

    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(
      this.x + this.dx * (this.length / this.speed * 0.6),
      this.y + this.dy * (this.length / this.speed * 0.6)
    );
    ctx.stroke();
    ctx.restore();
  }
}

/* ============================================
   MAIN COMPONENT
   ============================================ */
export default function BukuCinta() {
  // --- State ---
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState('opening'); // 'opening' | 'book'
  const [currentPage, setCurrentPage] = useState(-1);
  const [dayCount, setDayCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);
  const [typedLines, setTypedLines] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false); // Music playing state
  const [envelopeOpened, setEnvelopeOpened] = useState(false); // Envelope wax seal broken
  const [letterGlided, setLetterGlided] = useState(false); // Envelope letter rising state

  // --- Refs ---
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const sparkleCanvasRef = useRef(null);
  const heartsRef = useRef([]);
  const sparklesRef = useRef([]);
  const clickHeartsRef = useRef([]); // Click hearts list
  const sparkleTrailsRef = useRef([]);
  const shootingStarsRef = useRef([]);
  const audioRef = useRef(null); // Audio ref
  const animIdRef = useRef(null);
  const sparkleAnimIdRef = useRef(null);
  const pageRefs = useRef([]);
  const flipRef = useRef(null);
  const currentPageRef = useRef(-1);
  const typewriterTimeoutsRef = useRef([]);

  // Drag refs for 3D envelope tilt
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragRotRef = useRef({ x: 8, y: -30 });
  const isDraggingRef = useRef(false);

  // Keep ref in sync
  currentPageRef.current = currentPage;

  // --- Calculate day count ---
  useEffect(() => {
    const start = new Date(CONFIG.tanggalPertama + 'T00:00:00');
    const now = new Date();
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    setDayCount(Math.max(0, diff));

    // Set cozy background volume level
    if (audioRef.current) {
      audioRef.current.volume = 0.6;
    }
  }, []);

  // --- Audio & Particle interaction handlers ---
  const openEnvelope = (e) => {
    e.stopPropagation(); // Prevent spawning click hearts
    if (envelopeOpened) return;

    setEnvelopeOpened(true);

    // Play music synchronously on user interaction gesture stack
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Audio autoplay blocked or failed:', err));
    }

    // Glide letter card up after envelope flap opens
    setTimeout(() => {
      setLetterGlided(true);
    }, 450);

    // Automatically transition to the 3D book page after Eci reads the letter (3.5s)
    setTimeout(() => {
      gsap.to('.start-screen', {
        opacity: 0,
        scale: 0.95,
        duration: 1.0,
        ease: 'power2.inOut',
        onComplete: () => {
          setStarted(true);
          setPhase('opening');
          triggerConfetti(); // Hyper-animated confetti rain burst!
        }
      });
    }, 3500);
  };

  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const count = 80;

    // Shoot 80 large hearts/stars upwards from bottom
    for (let i = 0; i < count; i++) {
      const x = Math.random() * canvas.width;
      const y = canvas.height + 25;

      const ch = new ClickHeart(x, y);
      ch.vx = (Math.random() - 0.5) * 8; // wide speed spread
      ch.vy = -(Math.random() * 8 + 8); // high vertical velocity shoot
      ch.size = Math.random() * 11 + 6; // celebratory size
      ch.decay = Math.random() * 0.007 + 0.005; // live long

      clickHeartsRef.current.push(ch);
    }
  };

  const handleDragStart = (e) => {
    if (envelopeOpened) return;
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleDragMove = (e) => {
    if (!isDraggingRef.current || envelopeOpened) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    const newRotY = -30 + dx * 0.35;
    const newRotX = 8 - dy * 0.25;

    dragRotRef.current = { x: newRotX, y: newRotY };

    const cont = document.querySelector('.envelope-container');
    if (cont) {
      cont.style.transform = `rotateY(${newRotY}deg) rotateX(${newRotX}deg)`;
    }

    // Parallax Ghibli cloud displacements
    gsap.to('.cloud-layer.layer-1', { x: dx * 0.08, y: dy * 0.04, duration: 0.8, overwrite: 'auto' });
    gsap.to('.cloud-layer.layer-2', { x: dx * 0.20, y: dy * 0.09, duration: 0.8, overwrite: 'auto' });
    gsap.to('.cloud-layer.layer-3', { x: dx * 0.38, y: dy * 0.17, duration: 0.8, overwrite: 'auto' });
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;
    if (!envelopeOpened) {
      gsap.to('.envelope-container', {
        transform: 'rotateY(-30deg) rotateX(8deg)',
        duration: 1.2,
        ease: 'elastic.out(1, 0.65)',
        onComplete: () => {
          dragRotRef.current = { x: 8, y: -30 };
        }
      });

      // Elastic snap-back for clouds
      gsap.to('.cloud-layer.layer-1, .cloud-layer.layer-2, .cloud-layer.layer-3', {
        x: 0,
        y: 0,
        duration: 1.4,
        ease: 'elastic.out(1, 0.65)',
        overwrite: 'auto'
      });
    }
  };

  const toggleMusic = (e) => {
    e.stopPropagation(); // Prevent spawning heart click on top of music button
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log('Audio playback failed:', err));
    }
  };

  const handlePointerDown = (e) => {
    if (!started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Spawn 6 to 8 heart particles
    const count = Math.floor(Math.random() * 3) + 6;
    for (let i = 0; i < count; i++) {
      clickHeartsRef.current.push(new ClickHeart(x, y));
    }
  };

  const handlePointerMoveGlobal = (e) => {
    if (!started || isDraggingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Spawn golden fairy dust on pointer move (throttled probabilistic approach)
    if (Math.random() < 0.45) {
      sparkleTrailsRef.current.push(new SparkleTrail(x, y));
    }
  };

  // --- Heart canvas ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      heartsRef.current.forEach(h => h.resize(canvas.width, canvas.height));
      if (shootingStarsRef.current) {
        shootingStarsRef.current.forEach(s => s.resize(canvas.width, canvas.height));
      }
    };
    resize();
    window.addEventListener('resize', resize);

    heartsRef.current = Array.from({ length: 55 }, () => new Heart(canvas.width, canvas.height));
    shootingStarsRef.current = Array.from({ length: 3 }, () => new ShootingStar(canvas.width, canvas.height));
    sparkleTrailsRef.current = [];

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update & draw background diagonal shooting stars
      if (shootingStarsRef.current) {
        shootingStarsRef.current.forEach(s => {
          s.update();
          s.draw(ctx);
        });
      }

      // Update background floating hearts
      heartsRef.current.forEach(h => { h.update(); h.draw(ctx); });

      // Update & draw interactive click hearts
      clickHeartsRef.current = clickHeartsRef.current.filter(ch => {
        ch.update();
        ch.draw(ctx);
        return ch.opacity > 0;
      });

      // Update & draw interactive stardust pointer trails
      if (sparkleTrailsRef.current) {
        sparkleTrailsRef.current = sparkleTrailsRef.current.filter(st => {
          st.update();
          st.draw(ctx);
          return st.opacity > 0;
        });
      }

      animIdRef.current = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animIdRef.current);
    };
  }, []);

  // --- Sparkle canvas (final page) ---
  useEffect(() => {
    const canvas = sparkleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      sparklesRef.current.forEach(s => s.resize(canvas.width, canvas.height));
    };
    resize();
    window.addEventListener('resize', resize);

    sparklesRef.current = Array.from({ length: 80 }, () => new Sparkle(canvas.width, canvas.height));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparklesRef.current.forEach(s => { s.update(); s.draw(ctx); });
      sparkleAnimIdRef.current = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(sparkleAnimIdRef.current);
    };
  }, []);

  // --- Opening animation ---
  useEffect(() => {
    if (!started || phase !== 'opening') return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1 — Fade in opening text
      tl.set('.opening-text', { opacity: 0, y: 20 })
        .set('.book-scene', { opacity: 0 })
        .to('.opening-text', { opacity: 1, y: 0, duration: 2.2, ease: 'power2.out', delay: 0.6 })
        // 2 — Hold
        .to({}, { duration: 1.8 })
        // 3 — Fade out text
        .to('.opening-text', { opacity: 0, y: -25, duration: 1, ease: 'power2.in' })
        // 4 — Book appears
        .set('.book-scene', { opacity: 1 })
        .fromTo('.book-3d',
          { scale: 0, rotateY: -200, rotateX: 15, opacity: 0 },
          { scale: 1, rotateY: -30, rotateX: 8, opacity: 1, duration: 1.6, ease: 'back.out(1.4)' }
        )
        // 5 — Add floating class
        .call(() => {
          const el = document.querySelector('.book-scene');
          if (el) el.classList.add('book-floating');
        })
        // 6 — Float for a moment
        .to({}, { duration: 1.5 })
        // 7 — Cover opens
        .to('.cover-pivot', { rotateY: -155, duration: 1.8, ease: 'power2.inOut' })
        // 8 — Book glow
        .to('.book-glow', { opacity: 1, duration: 0.6 }, '-=0.6')
        // 9 — Hold open
        .to({}, { duration: 1.2 })
        // 10 — Remove float
        .call(() => {
          const el = document.querySelector('.book-scene');
          if (el) el.classList.remove('book-floating');
        })
        // 11 — Zoom towards camera
        .to('.book-3d', {
          scale: 12, opacity: 0,
          rotateY: 0, rotateX: 0,
          duration: 1.3, ease: 'power3.in',
        })
        .to('.book-glow', { opacity: 0, duration: 0.3 }, '-=1.0')
        // 12 — Fade overlay
        .to('.opening-overlay', {
          opacity: 0, duration: 0.4,
          onComplete: () => {
            setPhase('book');
            setCurrentPage(0);
          },
        });
    }, containerRef);

    return () => ctx.revert();
  }, [started, phase]);

  // --- 3D Mouse Parallax Tilt ---
  useEffect(() => {
    if (!started || phase !== 'opening') return;

    const handleMouseMove = (e) => {
      const bookScene = document.querySelector('.book-scene');
      // Only apply tilt if the book is in its active floating phase
      if (!bookScene || !bookScene.classList.contains('book-floating')) return;

      const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

      gsap.to('.book-3d', {
        rotateY: -30 + x * 25, // tilt up to 25 degrees on Y axis
        rotateX: 8 - y * 18,   // tilt up to 18 degrees on X axis
        duration: 0.8,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [started, phase]);

  // --- Page entry animations ---
  useEffect(() => {
    if (phase !== 'book' || currentPage < 0) return;

    const page = pageRefs.current[currentPage];
    if (!page) return;

    const ctx = gsap.context(() => {
      // Generic content fade-in
      const items = page.querySelectorAll('.animate-in');
      gsap.fromTo(items,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.18, ease: 'power2.out', delay: 0.35 }
      );

      // Page-specific animations
      if (currentPage === 0) {
        // Day counter count-up
        const counter = { value: 0 };
        gsap.to(counter, {
          value: dayCount,
          duration: 2.5,
          delay: 1,
          ease: 'power2.out',
          onUpdate: () => setDisplayCount(Math.floor(counter.value)),
        });
      }

      if (currentPage === 1) {
        startTypewriter();
      }

      if (currentPage === 2) {
        // Honest words — staggered blur-in
        const lines = page.querySelectorAll('.honest-line');
        gsap.fromTo(lines,
          { opacity: 0, y: 15, filter: 'blur(4px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)',
            stagger: 0.7, duration: 1, ease: 'power2.out', delay: 0.6,
          }
        );
        const emoji = page.querySelector('.honest-emoji');
        if (emoji) {
          gsap.to(emoji, {
            opacity: 1, duration: 1, delay: 0.6 + lines.length * 0.7 + 0.3,
          });
        }
      }

      if (currentPage === 3) {
        setShowSparkles(true);
        // Promise lines — one by one
        const lines = page.querySelectorAll('.promise-line');
        gsap.fromTo(lines,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, stagger: 0.9, duration: 0.9, ease: 'power2.out', delay: 0.5 }
        );
        // Highlight
        gsap.fromTo('.promise-highlight',
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 1.2, ease: 'back.out(1.7)', delay: 0.5 + lines.length * 0.9 + 0.3 }
        );
        // Names
        const nameDelay = 0.5 + lines.length * 0.9 + 1.8;
        gsap.fromTo('.names-container',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: nameDelay }
        );
        gsap.fromTo('.forever-text',
          { opacity: 0 },
          { opacity: 1, duration: 1.5, delay: nameDelay + 0.8 }
        );
      } else {
        setShowSparkles(false);
      }
    }, containerRef);

    return () => {
      ctx.revert();
      // Clear typewriter timeouts
      typewriterTimeoutsRef.current.forEach(clearTimeout);
      typewriterTimeoutsRef.current = [];
    };
  }, [currentPage, phase, dayCount]);

  // --- Typewriter ---
  const startTypewriter = useCallback(() => {
    const reasons = CONFIG.alasan;
    setTypedLines(new Array(reasons.length).fill(''));

    let lineIdx = 0;
    let charIdx = 0;

    const type = () => {
      if (lineIdx >= reasons.length) return;
      const line = reasons[lineIdx];
      charIdx++;

      setTypedLines(prev => {
        const next = [...prev];
        next[lineIdx] = line.substring(0, charIdx);
        return next;
      });

      if (charIdx < line.length) {
        const id = setTimeout(type, 35 + Math.random() * 25);
        typewriterTimeoutsRef.current.push(id);
      } else {
        lineIdx++;
        charIdx = 0;
        if (lineIdx < reasons.length) {
          const id = setTimeout(type, 550);
          typewriterTimeoutsRef.current.push(id);
        }
      }
    };

    const id = setTimeout(type, 700);
    typewriterTimeoutsRef.current.push(id);
  }, []);

  // --- Navigate pages ---
  const goToPage = useCallback((newPage) => {
    if (isAnimating || newPage < 0 || newPage > 3 || newPage === currentPageRef.current) return;
    setIsAnimating(true);

    const direction = newPage > currentPageRef.current ? 1 : -1;
    const flip = flipRef.current;
    const oldPage = pageRefs.current[currentPageRef.current];

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    // Fade out current page
    if (oldPage) {
      tl.to(oldPage, {
        opacity: 0, x: direction * -40,
        duration: 0.4, ease: 'power2.in',
      });
    }

    // Realistis 3D Page Peeling Fold Y-rotation
    if (flip) {
      tl.set(flip, {
        display: 'block',
        rotateY: direction > 0 ? 0 : -180,
        transformOrigin: 'left center',
      })
        .to(flip, {
          rotateY: direction > 0 ? -180 : 0,
          duration: 0.7,
          ease: 'power2.inOut'
        })
        .call(() => setCurrentPage(newPage))
        .set(flip, { display: 'none' });
    } else {
      tl.call(() => setCurrentPage(newPage));
    }

    // Reset new page position
    tl.call(() => {
      const newEl = pageRefs.current[newPage];
      if (newEl) gsap.set(newEl, { x: 0, opacity: 1 });
    });
  }, [isAnimating]);

  // --- Keyboard navigation ---
  useEffect(() => {
    const onKey = (e) => {
      if (phase !== 'book') return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToPage(currentPageRef.current + 1);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPage(currentPageRef.current - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, goToPage]);

  // --- Helpers ---
  const formatDate = (str) => {
    try {
      const d = new Date(str + 'T00:00:00');
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return str;
    }
  };

  const TOTAL_PAGES = 4;

  /* ==========================================
     RENDER
     ========================================== */
  return (
    <main
      ref={containerRef}
      className="buku-cinta-container"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMoveGlobal}
    >
      {/* Background audio track (Looks for public/music.mp3 first, then falls back to a highly stable academic piano URL) */}
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        onError={(e) => {
          // If local music.mp3 is not found, fallback to highly stable unblocked academic piano URL
          if (e.target.src.includes('/music.mp3')) {
            console.log("Local music.mp3 not found, falling back to academic server...");
            e.target.src = "https://ccrma.stanford.edu/~jos/mp3/pno-cs.mp3";
            e.target.load();
            if (isPlaying) e.target.play().catch(err => console.log('Fallback playback failed:', err));
          }
        }}
      />

      {/* Floating Music Control */}
      {started && (
        <button
          className={`music-btn ${isPlaying ? 'playing' : ''}`}
          onClick={toggleMusic}
          aria-label="Toggle Musik"
        >
          <div className="music-waves">
            <span className="wave-bar bar-1" />
            <span className="wave-bar bar-2" />
            <span className="wave-bar bar-3" />
            <span className="wave-bar bar-4" />
          </div>
          <span className="music-tooltip">{isPlaying ? 'Mute Musik' : 'Putar Musik'}</span>
        </button>
      )}

      {/* Background hearts */}
      <canvas ref={canvasRef} className="heart-canvas" />

      {/* Ghibli Parallax Floating Clouds */}
      <div className="clouds-container">
        <div className="cloud-layer layer-1" />
        <div className="cloud-layer layer-2" />
        <div className="cloud-layer layer-3" />
      </div>

      {/* Sparkle overlay (final page) */}
      <canvas
        ref={sparkleCanvasRef}
        className={`sparkle-canvas ${showSparkles ? 'visible' : ''}`}
      />

      {/* Vignette */}
      <div className="vignette" />

      {/* Ambient glow */}
      <div className="ambient-glow" />

      {/* ====== START SCREEN ====== */}
      {!started && (
        <div
          className="start-screen"
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerLeave={handleDragEnd}
        >
          {/* 3D Glassmorphic Envelope Container (Tapping anywhere opens it instantly) */}
          <div
            className="envelope-container"
            style={{ transform: 'rotateY(-30deg) rotateX(8deg)' }}
            onPointerDown={openEnvelope}
          >
            <div className="envelope-wrapper">
              {/* Envelope Flap (opens up) */}
              <div className={`envelope-flap ${envelopeOpened ? 'opened' : ''}`} />

              {/* Wax Seal Heart */}
              <div
                className={`envelope-seal ${envelopeOpened ? 'broken' : ''}`}
                onPointerDown={openEnvelope}
              >
                ❤️
              </div>

              {/* Inside letter card */}
              <div className={`envelope-card ${letterGlided ? 'glide-up' : ''}`}>
                <h3 className="card-title">Buat Eci 🤍</h3>
                {!envelopeOpened ? (
                  <p className="card-text">
                    Ada pesan manis dari Tegar khusus buat kamu.<br />
                    <strong>Ketuk amplop ini untuk membuka ya...</strong>
                  </p>
                ) : (
                  <p className="card-text" style={{ fontSize: '0.78rem', lineHeight: '1.45', color: '#5a3a20', padding: '0 5px' }}>
                    Hai Eci sayang... Aku bikin website ini khusus buat nunjukin kalau aku beneran sayang sama kamu. Aku pengen kamu percaya dan gak ragu lagi buat hidup bareng aku selamanya... 🤍
                  </p>
                )}
              </div>

              {/* Outer envelope sides */}
              <div className="envelope" />
              <div className="envelope-back" />
              <div className="envelope-left" />
              <div className="envelope-right" />
            </div>
          </div>
          <p className="start-text">Klik Suratnya Sayang 👆</p>
        </div>
      )}

      {/* ====== OPENING ====== */}
      {started && phase === 'opening' && (
        <div className="opening-overlay">
          <p className="opening-text">{CONFIG.pesanPembuka}</p>

          <div className="book-scene">
            <div className="book-3d">
              {/* Glow */}
              <div className="book-glow" />
              {/* Back cover */}
              <div className="book-face book-cover-back" />
              {/* Spine */}
              <div className="book-face book-spine" />
              {/* Page edges */}
              <div className="book-face book-pages-edge" />
              <div className="book-face book-top-edge" />
              <div className="book-face book-bottom-edge" />
              {/* Front cover (animated) */}
              <div className="cover-pivot">
                <div className="book-face book-cover-front">
                  <div className="cover-decoration">
                    <span className="cover-ornament">❦ ❦ ❦</span>
                    <h2 className="cover-title">{CONFIG.judulBuku}</h2>
                    <div className="cover-heart">♥</div>
                    <span className="cover-ornament">❦ ❦ ❦</span>
                  </div>
                </div>
                <div className="book-face book-cover-inside" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== BOOK PAGES ====== */}
      {phase === 'book' && (
        <>
          <div className="pages-wrapper">

            {/* --- PAGE 0: Hari Pertama --- */}
            <section
              ref={el => (pageRefs.current[0] = el)}
              className={`book-page ${currentPage === 0 ? 'active' : ''}`}
            >
              <div className="page-content">
                <div className="page-corner tl" />
                <div className="page-corner tr" />
                <div className="page-corner bl" />
                <div className="page-corner br" />

                <span className="page-label animate-in">— Halaman Pertama —</span>
                <h2 className="page-title animate-in">{CONFIG.hariPertama.judul}</h2>
                <div className="page-title-line animate-in" />
                <p className="page-body animate-in">
                  {CONFIG.hariPertama.teks}
                </p>
                <div className="day-counter-wrapper animate-in">
                  <span className="counter-label">Sudah</span>
                  <span className="counter-number">{displayCount}</span>
                  <span className="counter-unit">hari bersamamu</span>
                </div>
                <div className="counter-emoji animate-in">💕</div>
              </div>
            </section>

            {/* --- PAGE 1: Alasan --- */}
            <section
              ref={el => (pageRefs.current[1] = el)}
              className={`book-page ${currentPage === 1 ? 'active' : ''}`}
            >
              <div className="page-content">
                <div className="page-corner tl" />
                <div className="page-corner tr" />
                <div className="page-corner bl" />
                <div className="page-corner br" />

                <span className="page-label animate-in">— Halaman Kedua —</span>
                <h2 className="page-title animate-in">Alasan</h2>
                <div className="page-title-line animate-in" />
                <div className="typewriter-container animate-in">
                  {CONFIG.alasan.map((reason, i) => (
                    <p key={i} className="typewriter-line">
                      {typedLines[i] || ''}
                      {typedLines[i] !== undefined &&
                        typedLines[i].length > 0 &&
                        typedLines[i].length < reason.length && (
                          <span className="cursor">|</span>
                        )}
                    </p>
                  ))}
                </div>
              </div>
            </section>

            {/* --- PAGE 2: Yang Nggak Berani Diucapin --- */}
            <section
              ref={el => (pageRefs.current[2] = el)}
              className={`book-page ${currentPage === 2 ? 'active' : ''}`}
            >
              <div className="page-content">
                <div className="page-corner tl" />
                <div className="page-corner tr" />
                <div className="page-corner bl" />
                <div className="page-corner br" />

                <span className="page-label animate-in">— Halaman Ketiga —</span>
                <h2 className="page-title animate-in">{CONFIG.jujur.judul}</h2>
                <div className="page-title-line animate-in" />
                <div className="honest-container">
                  {CONFIG.jujur.baris.map((line, i) => (
                    <p key={i} className="honest-line">{line}</p>
                  ))}
                  <div className="honest-emoji">🤍</div>
                </div>
              </div>
            </section>

            {/* --- PAGE 3: Janji --- */}
            <section
              ref={el => (pageRefs.current[3] = el)}
              className={`book-page ${currentPage === 3 ? 'active' : ''}`}
            >
              <div className="page-content">
                <div className="page-corner tl" />
                <div className="page-corner tr" />
                <div className="page-corner bl" />
                <div className="page-corner br" />

                <span className="page-label animate-in">— Halaman Terakhir —</span>
                <h2 className="page-title animate-in">{CONFIG.janji.judul}</h2>
                <div className="page-title-line animate-in" />
                <div className="promise-container">
                  <p className="promise-line">{CONFIG.janji.baris1}</p>
                  <p className="promise-line">{CONFIG.janji.baris2}</p>
                  <p className="promise-highlight">{CONFIG.janji.baris3}</p>
                </div>
                <div className="names-container">
                  <span className="orbit-star star-1">✨</span>
                  <span className="orbit-star star-2">✨</span>
                  <span className="partner-name">{CONFIG.namaCowok}</span>
                  <span className="heart-between">♥</span>
                  <span className="partner-name">{CONFIG.namaCewek}</span>
                </div>
                <p className="forever-text">✨ Selamanya ✨</p>
              </div>
            </section>
          </div>

          {/* Page flip overlay */}
          <div ref={flipRef} className="page-flip" />

          {/* Navigation */}
          <nav className="book-nav">
            <button
              className="nav-btn prev"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 0 || isAnimating}
              aria-label="Halaman sebelumnya"
            >
              ‹
            </button>

            <div className="nav-dots">
              {Array.from({ length: TOTAL_PAGES }, (_, i) => (
                <div
                  key={i}
                  className={`nav-dot ${i === currentPage ? 'active' : ''}`}
                />
              ))}
            </div>

            <button
              className="nav-btn next"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= TOTAL_PAGES - 1 || isAnimating}
              aria-label="Halaman berikutnya"
            >
              ›
            </button>
          </nav>
        </>
      )}
    </main>
  );
}
