/* ═══════════════════════════════════════════════════════════════════
   SURAJ SURVE — WORLD-CLASS AI & ROBOTICS LAB INTERACTIVE ENGINE
   Spotlight Tracker · ROS2 Visualizer · ⌘K Command Palette · Telemetry
   ═══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── SPOTLIGHT BORDER EFFECT (LINEAR STYLE) ───
  const spotlightCards = document.querySelectorAll('.bento-card, .portrait-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ─── TYPEWRITER HERO HEADLINE ───
  const roles = [
    'AI & Robotics Engineer',
    'ROS2 & Digital Twin Developer',
    'GATE DA Qualified Engineer',
    'Building MANAS Humanoid (70 Links)',
    'Generative AI & LLM Builder',
    'Full-Stack Developer (1K+ Live Users)',
    'Deep Reinforcement Learning (AirSim)'
  ];
  const tw = document.getElementById('typewriter');
  let roleIdx = 0, charIdx = 0, deleting = false;

  function typewrite() {
    if (!tw) return;
    const current = roles[roleIdx];
    if (!deleting) {
      tw.innerHTML = current.substring(0, charIdx + 1) + '<span class="typewriter-cursor"></span>';
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typewrite, 2200);
        return;
      }
      setTimeout(typewrite, 55);
    } else {
      tw.innerHTML = current.substring(0, charIdx - 1) + '<span class="typewriter-cursor"></span>';
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typewrite, 350);
        return;
      }
      setTimeout(typewrite, 25);
    }
  }
  typewrite();

  // ─── COUNTER ANIMATION ───
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.done) {
        e.target.dataset.done = '1';
        const target = parseInt(e.target.dataset.count);
        const duration = 1800;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          e.target.textContent = Math.floor(eased * target) + (target > 5 ? '+' : '');
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterObserver.observe(el));

  // ─── TOP HEADER SCROLL HIDE/SHOW & ELEVATION ───
  const topHeader = document.getElementById('topHeader');
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (topHeader) {
      if (current > 100) {
        topHeader.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.05)';
      } else {
        topHeader.style.boxShadow = 'none';
      }
    }
    lastScrollY = current;
  }, { passive: true });

  // ─── ACTIVE SECTION HIGHLIGHT ───
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-60px 0px -40% 0px' });
  sections.forEach(s => sectionObserver.observe(s));

  // ─── MOBILE MENU TOGGLE ───
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinksEl = document.getElementById('navLinks');
  if (mobileToggle && navLinksEl) {
    mobileToggle.addEventListener('click', () => {
      navLinksEl.classList.toggle('mobile-open');
    });
    navLinksEl.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinksEl.classList.remove('mobile-open'));
    });
  }

  // ─── PROJECT FILTERS ───
  const filterTabs = document.querySelectorAll('.filter-tab');
  const bentoCards = document.querySelectorAll('.bento-card[data-tags]');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      bentoCards.forEach(card => {
        const matches = filter === 'all' || card.dataset.tags.includes(filter);
        if (matches) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ─── INTERACTIVE ROS2 PIPELINE VISUALIZER ───
  const pipelineData = {
    step1: {
      title: "01. NATURAL LANGUAGE / AUDIO INGESTION",
      topic: "/voice_command [std_msgs/msg/String]",
      latency: "14ms end-to-end",
      protocol: "Whisper STT / WebRTC Stream",
      code: "ros2 topic pub --once /voice_command std_msgs/msg/String \"{data: 'pick blue cylinder at zone A'}\""
    },
    step2: {
      title: "02. LOCAL LLM INTENT & REASONING (QWEN/DEEPSEEK)",
      topic: "/robot/target_intent [manas_msgs/msg/TaskIntent]",
      latency: "38ms (4-bit GGUF via Ollama/vLLM)",
      protocol: "LangChain JSON Parser + CoT Prompting",
      code: "intent = brain_node.reason(prompt=\"pick blue cylinder\")\n# Extracted: {action: 'PICK', object: 'cylinder_blue', coords: [0.35, -0.12, 0.18]}"
    },
    step3: {
      title: "03. INVERSE KINEMATICS & TRAJECTORY PLANNING",
      topic: "/arm_controller/trajectory [trajectory_msgs/msg/JointTrajectory]",
      latency: "8ms (Trac-IK / MoveIt 2)",
      protocol: "6-DOF DH Parameters + Collision Mesh Check",
      code: "arm_group.set_pose_target(target_pose)\nplan = arm_group.plan()\narm_group.execute(plan)"
    },
    step4: {
      title: "04. HIGH-THROUGHPUT TELEMETRY BRIDGE",
      topic: "/joint_states [sensor_msgs/msg/JointState]",
      latency: "60+ Hz UDP Telemetry Bridge",
      protocol: "Custom binary UDP schema v2.0",
      code: "udp_bridge.broadcast_joint_telemetry(q1, q2, q3, q4, q5, q6)\n# Synchronized across Physical Bus Servos & Unity/Isaac Twin"
    },
    step5: {
      title: "05. ISAAC SIM TWIN & PHYSICAL EXECUTION",
      topic: "Bidirectional State Sync (70 Links / 6-DOF)",
      latency: "Zero drift feedback loop",
      protocol: "Hardware Serial Bus + NVIDIA Omniverse PhysX",
      code: "serial_bus.write_angles([deg1, deg2, deg3, deg4, deg5, deg6])\nisaac_sim.step_physics()"
    }
  };

  const visStepBtns = document.querySelectorAll('.vis-step-btn');
  const visConsoleTitle = document.getElementById('visConsoleTitle');
  const visConsoleTopic = document.getElementById('visConsoleTopic');
  const visConsoleLatency = document.getElementById('visConsoleLatency');
  const visConsoleProtocol = document.getElementById('visConsoleProtocol');
  const visConsoleCode = document.getElementById('visConsoleCode');

  visStepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      visStepBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const stepKey = btn.dataset.step;
      const data = pipelineData[stepKey];
      if (data && visConsoleTitle) {
        visConsoleTitle.textContent = data.title;
        visConsoleTopic.textContent = data.topic;
        visConsoleLatency.textContent = data.latency;
        visConsoleProtocol.textContent = data.protocol;
        visConsoleCode.textContent = data.code;
      }
    });
  });

  // ─── COMMAND PALETTE (⌘K / CTRL+K) ───
  const cmdBackdrop = document.getElementById('cmdPaletteBackdrop');
  const cmdTrigger = document.getElementById('cmdTriggerBtn');
  const cmdInput = document.getElementById('cmdInput');
  const cmdItems = document.querySelectorAll('.cmd-item');

  function openCommandPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('open');
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.focus();
      filterCommandItems('');
    }
  }

  function closeCommandPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('open');
  }

  if (cmdTrigger) {
    cmdTrigger.addEventListener('click', openCommandPalette);
  }

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains('open')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    } else if (e.key === 'Escape' && cmdBackdrop && cmdBackdrop.classList.contains('open')) {
      closeCommandPalette();
    }
  });

  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCommandPalette();
    });
  }

  function filterCommandItems(query) {
    const q = query.toLowerCase().trim();
    cmdItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? 'flex' : 'none';
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', (e) => {
      filterCommandItems(e.target.value);
    });
  }

  cmdItems.forEach(item => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      closeCommandPalette();
      executeCommandAction(action);
    });
  });

  function executeCommandAction(action) {
    if (!action) return;
    if (action.startsWith('nav:')) {
      const url = action.replace('nav:', '');
      window.location.href = url;
    } else if (action.startsWith('scroll:')) {
      const targetId = action.replace('scroll:', '');
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'copy-email') {
      copyEmailToClipboard();
    } else if (action === 'download-resume') {
      const a = document.createElement('a');
      a.href = 'assets/Resume.pdf';
      a.download = 'Suraj_Surve_Resume.pdf';
      a.click();
      showToast('Downloading verified Resume PDF...');
    } else if (action === 'toggle-theme') {
      toggleTheme();
    } else if (action === 'open-github') {
      window.open('https://github.com/surajsurve4511', '_blank');
    } else if (action === 'open-linkedin') {
      window.open('https://www.linkedin.com/in/suraj-surve-327207235', '_blank');
    }
  }

  // ─── TOAST NOTIFICATION ENGINE ───
  function showToast(message) {
    let toast = document.getElementById('toastMsg');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastMsg';
      toast.className = 'toast-msg';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>✓</span> <span>${message}</span>`;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // ─── COPY EMAIL ───
  function copyEmailToClipboard() {
    const email = 'surajsurve02022@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast(`Copied ${email} to clipboard!`);
    }).catch(() => {
      showToast('Email: surajsurve02022@gmail.com');
    });
  }

  document.querySelectorAll('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      copyEmailToClipboard();
    });
  });

  // ─── THEME TOGGLE (WARM LIGHT LUXURY / OBSIDIAN) ───
  const themeToggle = document.getElementById('themeToggleBtn');
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);

  function toggleTheme() {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    showToast(`Switched to ${next} theme`);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // ─── CONTACT FORM AJAX ───
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (formStatus) {
        formStatus.textContent = 'Transmitting message...';
        formStatus.style.color = 'var(--accent-gold)';
      }
      const formData = new FormData(contactForm);
      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          if (formStatus) {
            formStatus.textContent = '✓ Transmission verified. Suraj will reply within 24 hours.';
            formStatus.style.color = 'var(--accent-emerald)';
          }
          contactForm.reset();
          showToast('Message sent successfully!');
        } else {
          throw new Error('Network error');
        }
      } catch {
        if (formStatus) {
          formStatus.textContent = 'Notice: Form endpoint unavailable. Please email directly at surajsurve02022@gmail.com';
          formStatus.style.color = 'var(--accent-gold)';
        }
      }
    });
  }

  // ─── 3D PERSPECTIVE PHYSICS ON EXECUTIVE CARD ───
  const execCard = document.querySelector('.executive-card');
  if (execCard) {
    execCard.addEventListener('mousemove', (e) => {
      const rect = execCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      execCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    execCard.addEventListener('mouseleave', () => {
      execCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // ─── TEENAGE ENGINEERING PROCEDURAL AUDIO HAPTICS ENGINE ───
  let sfxEnabled = localStorage.getItem('suraj_sfx_enabled') === 'true';
  const sfxToggleBtn = document.getElementById('sfxToggleBtn');
  const sfxLabel = document.getElementById('sfxLabel');

  function updateSfxUI() {
    if (sfxToggleBtn && sfxLabel) {
      if (sfxEnabled) {
        sfxToggleBtn.classList.add('sfx-active');
        sfxLabel.textContent = 'SFX: ON';
      } else {
        sfxToggleBtn.classList.remove('sfx-active');
        sfxLabel.textContent = 'SFX: OFF';
      }
    }
  }
  updateSfxUI();

  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playProceduralSound(type) {
    if (!sfxEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === 'click') {
        // High-precision mechanical switch click
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(820, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.04);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(now + 0.045);
      } else if (type === 'hover') {
        // Micro-haptic tactile tick
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(620, now);
        gain.gain.setValueAtTime(0.012, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(now + 0.025);
      } else if (type === 'servo') {
        // Dual-harmonic robotic servo whirr
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc2.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(380, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.16);
        osc2.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc2.start();
        osc.stop(now + 0.18);
        osc2.stop(now + 0.18);
      } else if (type === 'open') {
        // Harmonic modal chime
        const freqs = [523.25, 659.25, 783.99]; // C5 major
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.03);
          gain.gain.setValueAtTime(0.025, now + idx * 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35 + idx * 0.03);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.03);
          osc.stop(now + 0.4 + idx * 0.03);
        });
      }
    } catch(e) {}
  }

  if (sfxToggleBtn) {
    sfxToggleBtn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      localStorage.setItem('suraj_sfx_enabled', sfxEnabled);
      updateSfxUI();
      if (sfxEnabled) playProceduralSound('click');
    });
  }

  // Hook clicks and hovers to interactive buttons
  document.querySelectorAll('.btn-primary, .btn-secondary, .filter-tab, .vis-step-btn, .theme-toggle-btn, .btn-cmd, .exec-social-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => playProceduralSound('hover'));
    btn.addEventListener('click', () => playProceduralSound('click'));
  });

  // ─── MAGNETIC BUTTON PHYSICS (APPLE / STRIPE SPEC) ───
  const magneticElements = document.querySelectorAll('.btn-primary, .btn-secondary, .exec-social-btn, .preset-btn, .sfx-toggle-btn');
  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.28;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // ─── HOLOGRAPHIC GOLD FOIL SPECULAR ON GATE DA CARD ───
  const gateCard = document.querySelector('.holographic-gate-card');
  if (gateCard) {
    gateCard.addEventListener('mousemove', (e) => {
      const rect = gateCard.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      gateCard.style.setProperty('--foil-x', `${x.toFixed(1)}%`);
      gateCard.style.setProperty('--foil-y', `${y.toFixed(1)}%`);
    });
  }

  // ─── 1. DEDICATED 3D INDUSTRIAL ROBOTIC ARM SIMULATION STUDIO (THREE.JS) ───
  function initRobot3DSimulation() {
    const container = document.getElementById('robot3dViewport');
    if (!container || typeof THREE === 'undefined') return;

    // Dimensions
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 380;

    // Three.js Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = null; // transparent to use CSS luxury gradient

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(450, 320, 500);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // OrbitControls
    let controls = null;
    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.maxPolarAngle = Math.PI / 2 - 0.02; // prevent going below floor
      controls.minDistance = 250;
      controls.maxDistance = 850;
      controls.target.set(0, 160, 0);
    }

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.2);
    keyLight.position.set(300, 500, 350);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const blueFillLight = new THREE.DirectionalLight(0x2563eb, 0.45);
    blueFillLight.position.set(-300, 250, -200);
    scene.add(blueFillLight);

    const warmUnderLight = new THREE.DirectionalLight(0xb45309, 0.25);
    warmUnderLight.position.set(0, -100, 100);
    scene.add(warmUnderLight);

    // Industrial Test Floor Plate
    const floorGeo = new THREE.CylinderGeometry(280, 280, 6, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1e2433,
      metalness: 0.6,
      roughness: 0.4
    });
    const floorPlate = new THREE.Mesh(floorGeo, floorMat);
    floorPlate.position.y = -3;
    floorPlate.receiveShadow = true;
    scene.add(floorPlate);

    // Calibration Grid Ring
    const gridHelper = new THREE.PolarGridHelper(260, 16, 8, 32, 0x2563eb, 0x334155);
    gridHelper.position.y = 0.5;
    scene.add(gridHelper);

    // Reach Safety Envelope Ring
    const reachGeo = new THREE.RingGeometry(340, 342, 64);
    const reachMat = new THREE.MeshBasicMaterial({ color: 0xb45309, side: THREE.DoubleSide, transparent: true, opacity: 0.25 });
    const reachRing = new THREE.Mesh(reachGeo, reachMat);
    reachRing.rotation.x = Math.PI / 2;
    reachRing.position.y = 0.6;
    scene.add(reachRing);

    // Materials Palette (Authentic Universal Robots / Franka PBR)
    const matAluminum = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 });
    const matGraphite = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 });
    const matCobaltAccent = new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.5, roughness: 0.3 });
    const matGoldJoint = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 });

    // ── Build 6-DOF Kinematic Robot Arm Hierarchy ──
    // Base Flange & Mount
    const baseMount = new THREE.Group();
    const baseGeo = new THREE.CylinderGeometry(52, 62, 38, 36);
    const baseMesh = new THREE.Mesh(baseGeo, matGraphite);
    baseMesh.position.y = 19;
    baseMesh.castShadow = true;
    baseMount.add(baseMesh);

    const baseRingGeo = new THREE.TorusGeometry(54, 3, 16, 36);
    const baseRing = new THREE.Mesh(baseRingGeo, matCobaltAccent);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 38;
    baseMount.add(baseRing);
    scene.add(baseMount);

    // J1: Base Pan Group (rotates around Y)
    const joint1Group = new THREE.Group();
    joint1Group.position.y = 38;
    baseMount.add(joint1Group);

    const j1CylinderGeo = new THREE.CylinderGeometry(44, 44, 52, 36);
    const j1Mesh = new THREE.Mesh(j1CylinderGeo, matAluminum);
    j1Mesh.position.y = 26;
    j1Mesh.castShadow = true;
    joint1Group.add(j1Mesh);

    // J2: Shoulder Lift Group (rotates around Z)
    const joint2Group = new THREE.Group();
    joint2Group.position.y = 52;
    joint1Group.add(joint2Group);

    const shoulderCapGeo = new THREE.CylinderGeometry(38, 38, 64, 32);
    const shoulderCap = new THREE.Mesh(shoulderCapGeo, matGraphite);
    shoulderCap.rotation.x = Math.PI / 2;
    shoulderCap.castShadow = true;
    joint2Group.add(shoulderCap);

    // Link 1: Upper Arm Link (UR5e length ~ 160 in scene units)
    const arm1Length = 150;
    const arm1Geo = new THREE.CylinderGeometry(26, 30, arm1Length, 32);
    const arm1Mesh = new THREE.Mesh(arm1Geo, matAluminum);
    arm1Mesh.position.y = arm1Length / 2;
    arm1Mesh.castShadow = true;
    joint2Group.add(arm1Mesh);

    // Centerline Cobalt Pinstripe on Upper Arm
    const stripe1Geo = new THREE.CylinderGeometry(27, 31, arm1Length - 20, 16, 1, false, 0, Math.PI / 4);
    const stripe1Mesh = new THREE.Mesh(stripe1Geo, matCobaltAccent);
    stripe1Mesh.position.y = arm1Length / 2;
    joint2Group.add(stripe1Mesh);

    // J3: Elbow Flex Group (rotates around Z)
    const joint3Group = new THREE.Group();
    joint3Group.position.y = arm1Length;
    joint2Group.add(joint3Group);

    const elbowCapGeo = new THREE.CylinderGeometry(32, 32, 54, 32);
    const elbowCap = new THREE.Mesh(elbowCapGeo, matGoldJoint);
    elbowCap.rotation.x = Math.PI / 2;
    elbowCap.castShadow = true;
    joint3Group.add(elbowCap);

    // Link 2: Forearm Link (UR5e length ~ 135 in scene units)
    const arm2Length = 130;
    const arm2Geo = new THREE.CylinderGeometry(22, 25, arm2Length, 32);
    const arm2Mesh = new THREE.Mesh(arm2Geo, matAluminum);
    arm2Mesh.position.y = arm2Length / 2;
    arm2Mesh.castShadow = true;
    joint3Group.add(arm2Mesh);

    // J4: Wrist 1 Pitch Group (rotates around Z)
    const joint4Group = new THREE.Group();
    joint4Group.position.y = arm2Length;
    joint3Group.add(joint4Group);

    const wrist1CapGeo = new THREE.CylinderGeometry(24, 24, 42, 32);
    const wrist1Cap = new THREE.Mesh(wrist1CapGeo, matGraphite);
    wrist1Cap.rotation.x = Math.PI / 2;
    wrist1Cap.castShadow = true;
    joint4Group.add(wrist1Cap);

    // J5: Wrist 2 Yaw Group (rotates around Y)
    const joint5Group = new THREE.Group();
    joint5Group.position.y = 28;
    joint4Group.add(joint5Group);

    const wrist2CapGeo = new THREE.CylinderGeometry(20, 20, 36, 32);
    const wrist2Cap = new THREE.Mesh(wrist2CapGeo, matAluminum);
    wrist2Cap.position.y = 12;
    wrist2Cap.castShadow = true;
    joint5Group.add(wrist2Cap);

    // J6: Wrist 3 Roll Group (Tool Flange, rotates around Z/Y)
    const joint6Group = new THREE.Group();
    joint6Group.position.y = 30;
    joint5Group.add(joint6Group);

    const flangeGeo = new THREE.CylinderGeometry(22, 22, 10, 32);
    const flangeMesh = new THREE.Mesh(flangeGeo, matGoldJoint);
    flangeMesh.position.y = 5;
    joint6Group.add(flangeMesh);

    // End-Effector: 2-Finger Industrial Parallel Gripper
    const gripperBaseGeo = new THREE.BoxGeometry(34, 12, 22);
    const gripperBase = new THREE.Mesh(gripperBaseGeo, matGraphite);
    gripperBase.position.y = 15;
    joint6Group.add(gripperBase);

    const fingerGeo = new THREE.BoxGeometry(6, 26, 12);
    const fingerLeft = new THREE.Mesh(fingerGeo, matAluminum);
    fingerLeft.position.set(-10, 30, 0);
    const fingerRight = new THREE.Mesh(fingerGeo, matAluminum);
    fingerRight.position.set(10, 30, 0);
    joint6Group.add(fingerLeft);
    joint6Group.add(fingerRight);

    // RGB Coordinate Tripods
    const baseAxes = new THREE.AxesHelper(65);
    baseAxes.position.y = 1;
    scene.add(baseAxes);

    const tcpAxes = new THREE.AxesHelper(45);
    tcpAxes.position.y = 42;
    joint6Group.add(tcpAxes);

    let showTripods = true;
    const btnToggleFrames = document.getElementById('btnToggleFrames');
    if (btnToggleFrames) {
      btnToggleFrames.addEventListener('click', () => {
        showTripods = !showTripods;
        baseAxes.visible = showTripods;
        tcpAxes.visible = showTripods;
        btnToggleFrames.classList.toggle('active', showTripods);
        playProceduralSound('click');
      });
    }

    // ── Joint Angles State (in Radians) ──
    const angles = {
      j1: 0,
      j2: -0.61, // -35 deg
      j3: 1.31,  // 75 deg
      j4: -0.70, // -40 deg
      j5: 1.57,  // 90 deg
      j6: 0,
      grip: 24   // mm
    };

    const targetAngles = { ...angles };

    function applyAnglesToModel() {
      joint1Group.rotation.y = angles.j1;
      joint2Group.rotation.z = angles.j2;
      joint3Group.rotation.z = angles.j3;
      joint4Group.rotation.z = angles.j4;
      joint5Group.rotation.y = angles.j5;
      joint6Group.rotation.z = angles.j6;

      fingerLeft.position.x = -angles.grip / 2;
      fingerRight.position.x = angles.grip / 2;
    }

    // ── FK Sliders Binding ──
    const sJ1 = document.getElementById('sliderJ1');
    const sJ2 = document.getElementById('sliderJ2');
    const sJ3 = document.getElementById('sliderJ3');
    const sJ4 = document.getElementById('sliderJ4');
    const sJ5 = document.getElementById('sliderJ5');
    const sJ6 = document.getElementById('sliderJ6');
    const sGrip = document.getElementById('sliderGrip');

    const vJ1 = document.getElementById('valJ1');
    const vJ2 = document.getElementById('valJ2');
    const vJ3 = document.getElementById('valJ3');
    const vJ4 = document.getElementById('valJ4');
    const vJ5 = document.getElementById('valJ5');
    const vJ6 = document.getElementById('valJ6');
    const vGrip = document.getElementById('valGrip');

    function updateSlidersFromTarget() {
      if (sJ1) { sJ1.value = (targetAngles.j1 * 180 / Math.PI).toFixed(0); if (vJ1) vJ1.textContent = sJ1.value + '°'; }
      if (sJ2) { sJ2.value = (targetAngles.j2 * 180 / Math.PI).toFixed(0); if (vJ2) vJ2.textContent = sJ2.value + '°'; }
      if (sJ3) { sJ3.value = (targetAngles.j3 * 180 / Math.PI).toFixed(0); if (vJ3) vJ3.textContent = sJ3.value + '°'; }
      if (sJ4) { sJ4.value = (targetAngles.j4 * 180 / Math.PI).toFixed(0); if (vJ4) vJ4.textContent = sJ4.value + '°'; }
      if (sJ5) { sJ5.value = (targetAngles.j5 * 180 / Math.PI).toFixed(0); if (vJ5) vJ5.textContent = sJ5.value + '°'; }
      if (sJ6) { sJ6.value = (targetAngles.j6 * 180 / Math.PI).toFixed(0); if (vJ6) vJ6.textContent = sJ6.value + '°'; }
      if (sGrip) { sGrip.value = targetAngles.grip.toFixed(0); if (vGrip) vGrip.textContent = sGrip.value + 'mm'; }
    }

    function onSliderInput() {
      targetAngles.j1 = (parseFloat(sJ1.value) * Math.PI) / 180;
      targetAngles.j2 = (parseFloat(sJ2.value) * Math.PI) / 180;
      targetAngles.j3 = (parseFloat(sJ3.value) * Math.PI) / 180;
      targetAngles.j4 = (parseFloat(sJ4.value) * Math.PI) / 180;
      targetAngles.j5 = (parseFloat(sJ5.value) * Math.PI) / 180;
      targetAngles.j6 = (parseFloat(sJ6.value) * Math.PI) / 180;
      targetAngles.grip = parseFloat(sGrip.value);

      if (vJ1) vJ1.textContent = sJ1.value + '°';
      if (vJ2) vJ2.textContent = sJ2.value + '°';
      if (vJ3) vJ3.textContent = sJ3.value + '°';
      if (vJ4) vJ4.textContent = sJ4.value + '°';
      if (vJ5) vJ5.textContent = sJ5.value + '°';
      if (vJ6) vJ6.textContent = sJ6.value + '°';
      if (vGrip) vGrip.textContent = sGrip.value + 'mm';
    }

    [sJ1, sJ2, sJ3, sJ4, sJ5, sJ6, sGrip].forEach(slider => {
      if (slider) slider.addEventListener('input', onSliderInput);
    });

    // ── Mode IK vs FK Toggling ──
    const btnModeIK = document.getElementById('btnModeIK');
    const btnModeFK = document.getElementById('btnModeFK');
    const fkPanel = document.getElementById('fkSlidersPanel');

    if (btnModeIK && btnModeFK) {
      btnModeIK.addEventListener('click', () => {
        btnModeIK.classList.add('active');
        btnModeFK.classList.remove('active');
        if (fkPanel) fkPanel.style.display = 'none';
        playProceduralSound('click');
      });

      btnModeFK.addEventListener('click', () => {
        btnModeFK.classList.add('active');
        btnModeIK.classList.remove('active');
        if (fkPanel) fkPanel.style.display = 'grid';
        updateSlidersFromTarget();
        playProceduralSound('click');
      });
    }

    // ── Presets Poses ──
    const poses = {
      home: { j1: 0, j2: -0.61, j3: 1.31, j4: -0.70, j5: 1.57, j6: 0, grip: 24 },
      pick: { j1: -0.78, j2: -0.26, j3: 1.92, j4: -1.65, j5: -0.78, j6: 0, grip: 10 },
      place: { j1: 1.13, j2: -0.44, j3: 1.48, j4: -1.05, j5: 1.13, j6: 0.35, grip: 45 },
      inspect: { j1: 0, j2: -1.05, j3: 0.78, j4: -1.31, j5: 1.57, j6: 0.78, grip: 24 },
      trajectory: { loop: true }
    };

    let isTrajectoryLoop = false;
    let trajectoryTime = 0;

    const poseButtons = document.querySelectorAll('[data-pose]');
    poseButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        poseButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const poseName = btn.dataset.pose;
        playProceduralSound('servo');

        if (poseName === 'trajectory') {
          isTrajectoryLoop = true;
        } else {
          isTrajectoryLoop = false;
          const target = poses[poseName];
          if (target) {
            Object.assign(targetAngles, target);
            updateSlidersFromTarget();
          }
        }
      });
    });

    // Reset Camera
    const btnResetCamera = document.getElementById('btnResetCamera');
    if (btnResetCamera) {
      btnResetCamera.addEventListener('click', () => {
        camera.position.set(450, 320, 500);
        if (controls) controls.target.set(0, 160, 0);
        playProceduralSound('click');
      });
    }

    // Telemetry HUD Elements
    const hudCoords = document.getElementById('hud3dCoords');
    const hudJ13 = document.getElementById('hud3dJ13');
    const hudJ46 = document.getElementById('hud3dJ46');
    const hudStatus = document.getElementById('hud3dStatus');

    // World Position Vector for TCP
    const tcpWorldPos = new THREE.Vector3();

    // Resize Handler
    function onWindowResize() {
      const newW = container.clientWidth || 600;
      const newH = container.clientHeight || 380;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    }
    window.addEventListener('resize', onWindowResize);

    // ── Render & Simulation Loop ──
    function animate() {
      requestAnimationFrame(animate);

      if (isTrajectoryLoop) {
        trajectoryTime += 0.025;
        targetAngles.j1 = Math.sin(trajectoryTime * 0.6) * 1.1;
        targetAngles.j2 = -0.5 + Math.sin(trajectoryTime * 1.2) * 0.45;
        targetAngles.j3 = 1.2 + Math.cos(trajectoryTime * 1.2) * 0.55;
        targetAngles.j4 = -targetAngles.j2 - targetAngles.j3 + Math.PI / 2;
        targetAngles.j5 = Math.sin(trajectoryTime * 0.8) * 1.2;
        targetAngles.j6 = trajectoryTime * 1.5;
        targetAngles.grip = 15 + Math.sin(trajectoryTime * 2) * 12;
        updateSlidersFromTarget();
      }

      // Smooth Spring Easing for all Joint Rotations
      angles.j1 += (targetAngles.j1 - angles.j1) * 0.085;
      angles.j2 += (targetAngles.j2 - angles.j2) * 0.085;
      angles.j3 += (targetAngles.j3 - angles.j3) * 0.085;
      angles.j4 += (targetAngles.j4 - angles.j4) * 0.085;
      angles.j5 += (targetAngles.j5 - angles.j5) * 0.085;
      angles.j6 += (targetAngles.j6 - angles.j6) * 0.085;
      angles.grip += (targetAngles.grip - angles.grip) * 0.1;

      applyAnglesToModel();

      if (controls) controls.update();
      renderer.render(scene, camera);

      // Update 3D Telemetry HUD
      tcpAxes.getWorldPosition(tcpWorldPos);
      if (hudCoords) {
        hudCoords.textContent = `X: ${tcpWorldPos.x.toFixed(0)}mm | Y: ${tcpWorldPos.y.toFixed(0)}mm | Z: ${tcpWorldPos.z.toFixed(0)}mm`;
      }
      if (hudJ13) {
        hudJ13.textContent = `${(angles.j1 * 180 / Math.PI).toFixed(1)}° / ${(angles.j2 * 180 / Math.PI).toFixed(1)}° / ${(angles.j3 * 180 / Math.PI).toFixed(1)}°`;
      }
      if (hudJ46) {
        hudJ46.textContent = `${(angles.j4 * 180 / Math.PI).toFixed(1)}° / ${(angles.j5 * 180 / Math.PI).toFixed(1)}° / ${(angles.j6 * 180 / Math.PI).toFixed(1)}°`;
      }
      if (hudStatus) {
        hudStatus.textContent = isTrajectoryLoop ? 'TRAJECTORY EXEC // 60 FPS' : 'CONVERGED // 60 FPS WEBGL';
      }
    }
    animate();
  }
  initRobot3DSimulation();

  // ─── 2. THINKING ORGANISM — BIOLOGICAL MULTI-AGENT NERVOUS SYSTEM SIMULATION ───
  function initThinkingOrganismSimulation() {
    const agentPills = document.querySelectorAll('.organism-node-pill');
    if (!agentPills || agentPills.length === 0) return;
    const orgTag = document.getElementById('orgAgentTag');
    const orgModel = document.getElementById('orgAgentModel');
    const orgDesc = document.getElementById('orgAgentDesc');
    const orgInput = document.getElementById('orgAgentInput');
    const orgOutput = document.getElementById('orgAgentOutput');
    const orgCode = document.getElementById('orgAgentCode');
    const btnMutate = document.getElementById('btnMutateWeights');
    const orgPillarStatus = document.getElementById('orgPillarStatus');

    const agentDatabase = {
      oracle: {
        tag: 'ACTIVE AGENT: ORACLE // DISCOVERY',
        model: 'Gemini 2.5 Flash',
        desc: 'Continuous market scanner identifying enterprise targets exhibiting active growth, high technical friction, or budget signals via deep web scraping and DOM heuristics.',
        input: 'Target Web Domains, LinkedIn Executive Roster, Job Board Signals',
        output: 'Verified Company Entities with HTTP status & DNS records',
        code: 'npm run oracle:dry  # Discovers candidates & persists to Supabase "leads"'
      },
      researcher: {
        tag: 'ACTIVE AGENT: RESEARCHER // TECH STACK AUDIT',
        model: 'Gemini 2.5 Flash + Cheerio',
        desc: 'Deep web scraper conducting non-invasive client infrastructure audits: detects frontend libraries, cloud providers, analytics tags, and developer job requirements.',
        input: 'Client homepage URL, public sitemap, robots.txt, CDN assets',
        output: 'Structured Technical Profile JSON (e.g., outdated legacy stack, API latency)',
        code: 'npm run researcher:dry  # Audits client tech stack & generates diagnostic report'
      },
      strategist: {
        tag: 'ACTIVE AGENT: STRATEGIST // PSYCHOLOGICAL ANGLE',
        model: 'DeepSeek R1 via OpenRouter',
        desc: 'Applies behavioral sales psychology to align prospect vulnerabilities with high-conversion value angles (e.g. latency bottleneck, compliance exposure, migration ROI).',
        input: 'Audited Company Profile + Decision Maker Persona + Industry Macro Trends',
        output: 'Selected Psychological Framework + Value Proposition Thesis',
        code: 'npm run strategist:dry  # Synthesizes optimal psychological pitch angle'
      },
      sniper: {
        tag: 'ACTIVE AGENT: SNIPER // BESPOKE COPYWRITING',
        model: 'DeepSeek R1 / Claude 3.5 Sonnet',
        desc: 'Generates zero-template, 100% personalized cold outreach transmissions, email pitches, and multi-channel follow-up sequences with extreme perplexity calibration.',
        input: 'Strategist Angle + Prospect Executive Bio + Verified Email Signature',
        output: 'Hyper-Personalized Multi-Touch Outreach Sequence',
        code: 'npm run sniper:dry  # Formulates bespoke high-converting outbound transmission'
      },
      controller: {
        tag: 'ACTIVE AGENT: STATE CONTROLLER // FSM QUEUE',
        model: 'Deterministic Node.js FSM',
        desc: 'Central Finite State Machine enforcing pipeline integrity, verification gates, token consumption caps, and deduplication prior to message queue dispatch.',
        input: 'Lead pipeline transition event (`DISCOVERED` -> `AUDITED` -> `FORMULATED`)',
        output: 'State machine checkpoint persisted to Supabase PostgreSQL',
        code: 'npm run controller:once  # Evaluates deterministic verification gates'
      },
      evolution: {
        tag: 'ACTIVE AGENT: EVOLUTION NODE // GENETIC OPTIMIZATION',
        model: 'Genetic Reinforcement Algorithm',
        desc: 'Self-optimizing reinforcement feedback loop that analyzes prospect response rates, open metrics, and positive sentiment to mutate low-performing copywriting angles.',
        input: 'Inbound Reply Telemetry, Sentiment Classification, Positive Reply Ratio',
        output: 'Re-weighted 4-Pillar Genetic Matrix (`ANGLE`, `SIGNAL`, `TIMING`, `QUALITY`)',
        code: 'node src/evolution/mutate.js  # Refines outreach weights across 4 pillars'
      }
    };

    function selectAgent(agentKey) {
      agentPills.forEach(p => p.classList.toggle('active', p.dataset.agent === agentKey));
      const data = agentDatabase[agentKey];
      if (data) {
        if (orgTag) orgTag.textContent = data.tag;
        if (orgModel) orgModel.textContent = data.model;
        if (orgDesc) orgDesc.textContent = data.desc;
        if (orgInput) orgInput.textContent = data.input;
        if (orgOutput) orgOutput.textContent = data.output;
        if (orgCode) orgCode.textContent = data.code;
      }
    }

    agentPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const agentKey = pill.dataset.agent;
        selectAgent(agentKey);
        playProceduralSound('click');
      });
    });

    // Autonomous Pulsing Synapse Simulation (Cycle through agents every 3.5s)
    const agentKeys = ['oracle', 'researcher', 'strategist', 'sniper', 'controller', 'evolution'];
    let currentAgentIdx = 0;
    let isUserHovering = false;

    const organismFlow = document.getElementById('organismNodesFlow');
    if (organismFlow) {
      organismFlow.addEventListener('mouseenter', () => { isUserHovering = true; });
      organismFlow.addEventListener('mouseleave', () => { isUserHovering = false; });
    }

    setInterval(() => {
      if (!isUserHovering) {
        currentAgentIdx = (currentAgentIdx + 1) % agentKeys.length;
        selectAgent(agentKeys[currentAgentIdx]);
      }
    }, 3800);

    // Interactive Genetic Evolutionary Mutation Simulator
    let generation = 42;
    if (btnMutate) {
      btnMutate.addEventListener('click', () => {
        generation++;
        playProceduralSound('servo');

        const newAngle = (0.80 + Math.random() * 0.18).toFixed(2);
        const newSignal = (0.85 + Math.random() * 0.14).toFixed(2);
        const newTiming = (0.70 + Math.random() * 0.25).toFixed(2);
        const newQuality = (0.92 + Math.random() * 0.07).toFixed(2);
        const avgFitness = (((parseFloat(newAngle) + parseFloat(newSignal) + parseFloat(newTiming) + parseFloat(newQuality)) / 4) * 100).toFixed(1);

        const elAngle = document.getElementById('valPillarAngle');
        const fillAngle = document.getElementById('fillPillarAngle');
        if (elAngle) elAngle.textContent = newAngle;
        if (fillAngle) fillAngle.style.width = `${parseFloat(newAngle) * 100}%`;

        const elSignal = document.getElementById('valPillarSignal');
        const fillSignal = document.getElementById('fillPillarSignal');
        if (elSignal) elSignal.textContent = newSignal;
        if (fillSignal) fillSignal.style.width = `${parseFloat(newSignal) * 100}%`;

        const elTiming = document.getElementById('valPillarTiming');
        const fillTiming = document.getElementById('fillPillarTiming');
        if (elTiming) elTiming.textContent = newTiming;
        if (fillTiming) fillTiming.style.width = `${parseFloat(newTiming) * 100}%`;

        const elQuality = document.getElementById('valPillarQuality');
        const fillQuality = document.getElementById('fillPillarQuality');
        if (elQuality) elQuality.textContent = newQuality;
        if (fillQuality) fillQuality.style.width = `${parseFloat(newQuality) * 100}%`;

        if (orgPillarStatus) {
          orgPillarStatus.textContent = `GEN: ${generation} // FITNESS: ${avgFitness}%`;
        }
      });
    }
  }
  initThinkingOrganismSimulation();

  // ─── 3. AIRSIM 3D UAV DRONE FLIGHT SIMULATOR (DOUBLE DQN + HER) ───
  function initAirSimDroneSimulation() {
    const canvas = document.getElementById('droneFlightCanvas');
    const container = document.getElementById('droneCanvasWrap');
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let width = 0, height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = container.clientWidth || 400;
      height = container.clientHeight || 220;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    // Drone 3D State
    let droneX = width / 2;
    let droneY = height / 2 + 10;
    let droneRoll = 0;
    let dronePitch = 0;
    let altitude = 14.2;
    let velocity = 4.8;
    let rotorAngle = 0;
    let showLidar = true;

    // Procedural Obstacles in 3D Corridor
    const obstacles = [];
    for (let i = 0; i < 6; i++) {
      obstacles.push({
        x: (Math.random() - 0.5) * 260,
        y: (Math.random() - 0.5) * 120,
        z: 300 + i * 180,
        radius: 24 + Math.random() * 22,
        color: Math.random() > 0.5 ? '#2563eb' : '#b45309'
      });
    }

    const hudState = document.getElementById('hudDroneState');
    const hudAlt = document.getElementById('hudDroneAlt');
    const hudLidar = document.getElementById('hudDroneLidar');

    const btnAuto = document.getElementById('btnDroneAuto');
    const btnEvade = document.getElementById('btnDroneEvade');
    const btnLidar = document.getElementById('btnDroneLidar');

    let evadeActive = false;

    if (btnAuto) {
      btnAuto.addEventListener('click', () => {
        evadeActive = false;
        btnAuto.classList.add('active');
        if (btnEvade) btnEvade.classList.remove('active');
        playProceduralSound('click');
      });
    }

    if (btnEvade) {
      btnEvade.addEventListener('click', () => {
        evadeActive = true;
        btnEvade.classList.add('active');
        if (btnAuto) btnAuto.classList.remove('active');
        playProceduralSound('servo');
      });
    }

    if (btnLidar) {
      btnLidar.addEventListener('click', () => {
        showLidar = !showLidar;
        btnLidar.classList.toggle('active', showLidar);
        playProceduralSound('click');
      });
    }

    // Animation Loop
    function renderDrone() {
      requestAnimationFrame(renderDrone);
      ctx.clearRect(0, 0, width, height);

      rotorAngle += 0.45;
      const fov = 240;
      const cx = width / 2;
      const cy = height / 2;

      // Draw Perspective Grid Corridor
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      const cornerPoints = [
        [-180, -90], [180, -90], [180, 90], [-180, 90]
      ];
      cornerPoints.forEach(pt => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + pt[0] * 1.5, cy + pt[1] * 1.5);
        ctx.stroke();
      });

      // Update & Render Obstacles
      let nearestDist = 999;
      obstacles.forEach(obs => {
        obs.z -= velocity * 0.9;
        if (obs.z < 20) {
          obs.z = 1000;
          obs.x = (Math.random() - 0.5) * 280;
          obs.y = (Math.random() - 0.5) * 140;
        }

        const scale = fov / (obs.z + fov);
        const screenX = cx + obs.x * scale;
        const screenY = cy + obs.y * scale;
        const screenR = obs.radius * scale;

        if (obs.z < nearestDist) nearestDist = obs.z;

        // Draw 3D Wireframe Obstacle Cube/Sphere
        ctx.beginPath();
        ctx.arc(screenX, screenY, screenR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(15, 23, 42, ${Math.min(0.8, scale * 1.2)})`;
        ctx.fill();
        ctx.strokeStyle = obs.color;
        ctx.lineWidth = Math.max(1, scale * 2.5);
        ctx.stroke();
      });

      // Autonomous Double DQN Avoidance Vector
      let targetX = cx;
      let targetY = cy;

      if (evadeActive || nearestDist < 160) {
        targetX = cx + Math.sin(Date.now() * 0.003) * 60;
        targetY = cy - 35;
        droneRoll = (targetX - cx) * 0.005;
        dronePitch = -0.15;
        if (hudState) {
          hudState.textContent = 'EVASIVE MANEUVER // CLIMBING';
          hudState.style.color = '#f59e0b';
        }
      } else {
        targetX = cx + Math.sin(Date.now() * 0.0015) * 25;
        targetY = cy + Math.cos(Date.now() * 0.002) * 15;
        droneRoll = (targetX - cx) * 0.002;
        dronePitch = 0.02;
        if (hudState) {
          hudState.textContent = 'AUTONOMOUS FLIGHT // DOUBLE DQN';
          hudState.style.color = 'var(--accent-emerald)';
        }
      }

      droneX += (targetX - droneX) * 0.08;
      droneY += (targetY - droneY) * 0.08;

      // Render LIDAR Projection Rays
      if (showLidar) {
        ctx.save();
        const rayCount = 8;
        for (let i = 0; i < rayCount; i++) {
          const angle = (i / rayCount) * Math.PI * 2 + rotorAngle * 0.1;
          const rayLen = nearestDist < 180 ? 70 : 130;
          const rx = droneX + Math.cos(angle) * rayLen;
          const ry = droneY + Math.sin(angle) * (rayLen * 0.5);

          ctx.beginPath();
          ctx.moveTo(droneX, droneY);
          ctx.lineTo(rx, ry);
          ctx.strokeStyle = nearestDist < 140 ? 'rgba(239, 68, 68, 0.45)' : 'rgba(56, 189, 248, 0.25)';
          ctx.setLineDash([3, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }

      // Render 3D Quadcopter Drone
      ctx.save();
      ctx.translate(droneX, droneY);
      ctx.rotate(droneRoll);

      // Central Carbon Frame
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing Center Flight Controller LED
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fillStyle = nearestDist < 140 ? '#ef4444' : '#10b981';
      ctx.fill();

      // 4 Drone Motor Arms & Spinning Rotors
      const armAngles = [-Math.PI / 4, Math.PI / 4, (3 * Math.PI) / 4, (-3 * Math.PI) / 4];
      const armLength = 28;

      armAngles.forEach((ang, idx) => {
        const mx = Math.cos(ang) * armLength;
        const my = Math.sin(ang) * (armLength * 0.6);

        // Carbon Arm
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(mx, my);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Motor Hub
        ctx.beginPath();
        ctx.arc(mx, my, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0284c7';
        ctx.fill();

        // Spinning Propeller Disks
        ctx.beginPath();
        ctx.ellipse(mx, my, 12, 3.5, rotorAngle * (idx % 2 === 0 ? 1 : -1), 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      ctx.restore();

      // Update Telemetry
      if (hudAlt) {
        altitude = (14.0 + (cy - droneY) * 0.05).toFixed(1);
        velocity = (4.5 + Math.abs(droneRoll) * 10).toFixed(1);
        hudAlt.textContent = `Z: ${altitude}m · ${velocity} m/s`;
      }
      if (hudLidar) {
        hudLidar.textContent = nearestDist < 160 ? `OBSTACLE DETECT // ${nearestDist.toFixed(0)}m` : 'CORRIDOR CLEAR // 8 RAYS ACTIVE';
      }
    }
    renderDrone();
  }
  initAirSimDroneSimulation();


  // ─── FULL-SCREEN ARCHITECTURE BLUEPRINT MODAL ENGINE ───
  const openBlueprintBtn = document.getElementById('openBlueprintBtn');
  const closeBlueprintBtn = document.getElementById('closeBlueprintBtn');
  const blueprintModalBackdrop = document.getElementById('blueprintModalBackdrop');
  const blueprintNodeCards = document.querySelectorAll('.blueprint-node-card');

  const bpSubsystem = document.getElementById('bpSubsystem');
  const bpHardware = document.getElementById('bpHardware');
  const bpTopic = document.getElementById('bpTopic');
  const bpTimeout = document.getElementById('bpTimeout');
  const bpCode = document.getElementById('bpCode');

  const blueprintDatabase = {
    stt: {
      subsystem: 'Acoustic Ingestion & Indic Phoneme Parser',
      hardware: 'Dual MEMS Microphone Array · TensorRT FP16 On-Device',
      topic: '/audio/voice_command [std_msgs/msg/String]',
      timeout: '50ms sliding window threshold with silence auto-detection',
      code: 'ros2 run manas_audio indic_stt_node --ros-args -p sample_rate:=16000 -p beam_size:=5'
    },
    llm: {
      subsystem: 'Quantized LLM Cognitive Reasoning & Task Decomposition',
      hardware: '4-bit GGUF via Ollama / vLLM (Zero Cloud Roundtrip)',
      topic: '/robot/target_intent [manas_msgs/msg/TaskIntent]',
      timeout: '120ms token budget limit with strict JSON Schema verification',
      code: 'def parse_intent(query: str) -> TaskGraph:\n    return brain_node.reason(prompt=query, grammar="task_schema.gbnf")'
    },
    ik: {
      subsystem: '6-DOF Analytical Jacobian & MoveIt 2 Collision Avoidance',
      hardware: 'Real-time Linux PREEMPT_RT Kernel (x86_64)',
      topic: '/arm_controller/joint_trajectory [trajectory_msgs/msg/JointTrajectory]',
      timeout: '8ms cycle budget; Trac-IK convergence threshold 1e-4',
      code: 'arm_group.set_planner_id("RRTConnectkConfigDefault")\narm_group.plan_and_execute(target_pose)'
    },
    telemetry: {
      subsystem: 'Custom High-Speed Binary UDP Telemetry Bridge v2.0',
      hardware: 'Hardware SPI / High-Speed Serial RS485 Bus',
      topic: '/joint_states [sensor_msgs/msg/JointState] @ 60+ Hz',
      timeout: '16.6ms deadline watchdog; auto-holds pose on missing frame',
      code: 'struct TelemetryFrame {\n    uint32_t seq_id;\n    float joint_angles[6];\n    float imu_quaternion[4];\n};'
    },
    twin: {
      subsystem: 'NVIDIA Isaac Sim & PhysX Real-Time Digital Twin',
      hardware: 'Omniverse RTX Renderer · USD Stage Synchronization',
      topic: '/isaac_twin/joint_states [sensor_msgs/msg/JointState]',
      timeout: '0.016s simulation step; 0 drift state observer matrix',
      code: 'world.step(render=True)\nisaac_robot.set_joint_positions(synced_hardware_angles)'
    }
  };

  function openBlueprint() {
    if (blueprintModalBackdrop) {
      blueprintModalBackdrop.classList.add('open');
      blueprintModalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      playProceduralSound('open');
    }
  }

  function closeBlueprint() {
    if (blueprintModalBackdrop) {
      blueprintModalBackdrop.classList.remove('open');
      blueprintModalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      playProceduralSound('click');
    }
  }

  if (openBlueprintBtn) openBlueprintBtn.addEventListener('click', openBlueprint);
  if (closeBlueprintBtn) closeBlueprintBtn.addEventListener('click', closeBlueprint);

  if (blueprintModalBackdrop) {
    blueprintModalBackdrop.addEventListener('click', (e) => {
      if (e.target === blueprintModalBackdrop) closeBlueprint();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && blueprintModalBackdrop && blueprintModalBackdrop.classList.contains('open')) {
      closeBlueprint();
    }
  });

  blueprintNodeCards.forEach(card => {
    card.addEventListener('click', () => {
      blueprintNodeCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      playProceduralSound('click');

      const nodeKey = card.dataset.node;
      const data = blueprintDatabase[nodeKey];
      if (data) {
        if (bpSubsystem) bpSubsystem.textContent = data.subsystem;
        if (bpHardware) bpHardware.textContent = data.hardware;
        if (bpTopic) bpTopic.textContent = data.topic;
        if (bpTimeout) bpTimeout.textContent = data.timeout;
        if (bpCode) bpCode.textContent = data.code;
      }
    });
  });

  // ─── HERO AMBIENT KINEMATICS CONSTELLATION CANVAS ───
  function initHeroKinematicsCanvas() {
    const canvas = document.getElementById('kinematicHeroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0, height = 0;
    let mouseX = -1000, mouseY = -1000;
    let targetMouseX = -1000, targetMouseY = -1000;

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: window.innerWidth, height: 600 };
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      if (targetMouseX === -1000) {
        targetMouseX = width * 0.72;
        targetMouseY = height * 0.48;
        mouseX = targetMouseX;
        mouseY = targetMouseY;
      }
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    }, { passive: true });

    // Kinematic Arm Chain Segments (3-DOF Planar Linkage)
    const armLengths = [125, 95, 75, 45];
    let angles = [0.3, -0.6, 0.4, -0.2];

    // Ambient constellation background nodes
    const nodeCount = 28;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * (width || 800),
        y: Math.random() * (height || 500),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.4 + 0.2
      });
    }

    let time = 0;
    function renderKinematics() {
      requestAnimationFrame(renderKinematics);
      if (!ctx || width === 0 || height === 0) return;

      time += 0.015;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const primaryLineCol = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(37, 99, 235, 0.16)';
      const goldAccentCol = isDark ? 'rgba(245, 158, 11, 0.65)' : 'rgba(180, 83, 9, 0.55)';
      const nodeCol = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(100, 116, 139, 0.2)';

      // 1. Draw ambient constellation nodes & proximity links
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeCol;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n.x - n2.x;
          const dy = n.y - n2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 110 * 110) {
            const alpha = (1 - Math.sqrt(distSq) / 110) * 0.12;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = isDark ? `rgba(148, 163, 184, ${alpha})` : `rgba(100, 116, 139, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // 2. Kinematic Articulated Chain (Follows mouse smoothly)
      const baseX = width * 0.82;
      const baseY = height * 0.78;

      // Inverse Kinematics target pointing to cursor
      const dx = mouseX - baseX;
      const dy = mouseY - baseY;
      const targetAngle = Math.atan2(dy, dx);

      angles[0] = targetAngle + Math.sin(time * 0.8) * 0.15;
      angles[1] = Math.sin(time * 1.2) * 0.4 - 0.3;
      angles[2] = Math.cos(time * 1.5) * 0.5 + 0.2;
      angles[3] = Math.sin(time * 2.0) * 0.3;

      let cx = baseX;
      let cy = baseY;
      let currentAngle = 0;

      // Base pedestal
      ctx.beginPath();
      ctx.arc(baseX, baseY, 8, 0, Math.PI * 2);
      ctx.fillStyle = goldAccentCol;
      ctx.fill();

      // Base coordinate axis
      ctx.beginPath();
      ctx.arc(baseX, baseY, 36, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(180, 83, 9, 0.15)';
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 0; i < armLengths.length; i++) {
        currentAngle += angles[i];
        const nx = cx + Math.cos(currentAngle) * armLengths[i];
        const ny = cy + Math.sin(currentAngle) * armLengths[i];

        // Link segment
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.strokeStyle = i % 2 === 0 ? primaryLineCol : goldAccentCol;
        ctx.lineWidth = i === 0 ? 3 : (i === 1 ? 2.5 : 2);
        ctx.stroke();

        // Joint Pin
        ctx.beginPath();
        ctx.arc(nx, ny, 4.5 - i * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#38bdf8' : '#2563eb';
        ctx.fill();

        cx = nx;
        cy = ny;
      }

      // End-Effector Tool Center Point (TCP) Crosshair
      const tcpX = cx;
      const tcpY = cy;
      ctx.beginPath();
      ctx.arc(tcpX, tcpY, 10, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? '#38bdf8' : '#2563eb';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // TCP Telemetry Badge
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.8)' : 'rgba(37, 99, 235, 0.85)';
      ctx.fillText(`TCP [${Math.round(tcpX)}, ${Math.round(tcpY)}]`, tcpX + 14, tcpY - 8);
      ctx.fillText(`J1:${(angles[0] * 57.3).toFixed(0)}° J2:${(angles[1] * 57.3).toFixed(0)}°`, tcpX + 14, tcpY + 6);
    }
    renderKinematics();
  }
  initHeroKinematicsCanvas();

  // ─── AGRISMART SENSOR TELEMETRY & VPD SIMULATOR ───
  function initAgriSmartVpdSimulation() {
    const sliderTemp = document.getElementById('sliderAgriTemp');
    const sliderHum = document.getElementById('sliderAgriHumidity');
    if (!sliderTemp || !sliderHum) return;

    const valTemp = document.getElementById('valAgriTemp');
    const valHum = document.getElementById('valAgriHumidity');
    const vpdVal = document.getElementById('agriVpdVal');
    const vpdStatus = document.getElementById('agriVpdStatus');
    const vpdFill = document.getElementById('agriVpdFill');
    const foggerState = document.getElementById('agriFoggerState');
    const heaterState = document.getElementById('agriHeaterState');

    function calculateVPD() {
      const T = parseFloat(sliderTemp.value);
      const RH = parseFloat(sliderHum.value);

      if (valTemp) valTemp.textContent = `${T.toFixed(1)}°C`;
      if (valHum) valHum.textContent = `${RH.toFixed(0)}%`;

      // Tetens formula for Saturation Vapor Pressure (kPa)
      const svp = 0.61078 * Math.exp((17.27 * T) / (T + 237.3));
      // Actual Vapor Pressure (kPa)
      const avp = svp * (RH / 100);
      // Vapor Pressure Deficit (kPa)
      const vpd = Math.max(0, svp - avp);

      if (vpdVal) vpdVal.textContent = `${vpd.toFixed(2)} kPa`;

      // Gauge meter percentage (clamped to 0-2.5 kPa range)
      const meterPercent = Math.min(Math.max((vpd / 2.5) * 100, 5), 100);
      if (vpdFill) vpdFill.style.width = `${meterPercent}%`;

      // Status classification & closed-loop PID actuators
      if (vpd < 0.4) {
        if (vpdStatus) {
          vpdStatus.textContent = 'UNDER-TRANSPIRATION // HIGH MOLD RISK';
          vpdStatus.style.color = '#ef4444';
        }
        if (vpdFill) vpdFill.style.backgroundColor = '#ef4444';
        if (foggerState) foggerState.textContent = 'OFF // 0%';
        if (heaterState) heaterState.textContent = 'PID 45% (DRYING)';
      } else if (vpd <= 0.8) {
        if (vpdStatus) {
          vpdStatus.textContent = 'EARLY VEGETATIVE // TRANSPIRATION LOW';
          vpdStatus.style.color = '#0284c7';
        }
        if (vpdFill) vpdFill.style.backgroundColor = '#0284c7';
        if (foggerState) foggerState.textContent = 'OFF // 0%';
        if (heaterState) heaterState.textContent = 'IDLE // 0%';
      } else if (vpd <= 1.25) {
        if (vpdStatus) {
          vpdStatus.textContent = 'OPTIMAL TRANSPIRATION // FLOWERING';
          vpdStatus.style.color = '#10b981';
        }
        if (vpdFill) vpdFill.style.backgroundColor = '#10b981';
        if (foggerState) foggerState.textContent = 'PID 30% (NOMINAL)';
        if (heaterState) heaterState.textContent = 'IDLE // 0%';
      } else if (vpd <= 1.6) {
        if (vpdStatus) {
          vpdStatus.textContent = 'HIGH WATER DEMAND // STOMATA CLOSING';
          vpdStatus.style.color = '#f59e0b';
        }
        if (vpdFill) vpdFill.style.backgroundColor = '#f59e0b';
        if (foggerState) foggerState.textContent = 'PID 75% (MIST)';
        if (heaterState) heaterState.textContent = 'OFF // 0%';
      } else {
        if (vpdStatus) {
          vpdStatus.textContent = 'DESICCATION DANGER // EMERGENCY FOG';
          vpdStatus.style.color = '#ef4444';
        }
        if (vpdFill) vpdFill.style.backgroundColor = '#ef4444';
        if (foggerState) foggerState.textContent = 'OVERDRIVE // 100%';
        if (heaterState) heaterState.textContent = 'SAFETY CUTOFF';
      }
    }

    sliderTemp.addEventListener('input', () => {
      calculateVPD();
      playProceduralSound('hover');
    });

    sliderHum.addEventListener('input', () => {
      calculateVPD();
      playProceduralSound('hover');
    });

    calculateVPD();
  }
  initAgriSmartVpdSimulation();

  // ─── GATE NEXUS MATHEMATICAL BENCHMARK EXPLORER ───
  function initGateNexusExplorer() {
    const tabBtns = document.querySelectorAll('.nexus-tab-btn[data-nexus]');
    if (!tabBtns || tabBtns.length === 0) return;

    const titleEl = document.getElementById('nexusTitle');
    const formulaEl = document.getElementById('nexusFormula');
    const descEl = document.getElementById('nexusDesc');
    const codeEl = document.getElementById('nexusCode');

    const nexusDb = {
      svd: {
        title: 'Singular Value Decomposition (A = U · Σ · Vᵀ)',
        formula: 'σ₁ = 4.828,  σ₂ = 1.172,  Condition Number κ = 4.12',
        desc: 'Transforms arbitrary m × n transformation matrices into orthogonal coordinate bases and singular values, revealing low-rank subspace approximations and principal variance directions.',
        code: 'U, S, Vt = np.linalg.svd(A_covariance); energy_ratio = np.sum(S[:k]) / np.sum(S)'
      },
      markov: {
        title: 'Discrete Markov Chain Stationary Distribution (π · P = π)',
        formula: 'π = [0.428, 0.357, 0.215],  λ₁ = 1.000,  |λ₂| = 0.450 < 1',
        desc: 'Computes the left eigenvector corresponding to eigenvalue λ=1 for irreducible ergodic transition matrices, proving long-term equilibrium convergence in stochastic robotic agents.',
        code: 'eigenvals, eigenvecs = np.linalg.eig(P.T); pi = (eigenvecs[:, 0] / np.sum(eigenvecs[:, 0])).real'
      },
      grad: {
        title: 'Convex Optimization & Gradient Descent with Momentum',
        formula: 'θ_{t+1} = θ_t - γ v_t - η ∇L(θ_t),  Hessian H ≻ 0',
        desc: 'Analyzes curvature conditioning via the Hessian matrix eigenspectrum, damping oscillations across ravines and accelerating convergence along optimal loss manifolds.',
        code: 'v = beta * v + lr * grad; theta -= v  # Exponentially decaying moving average'
      }
    };

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        playProceduralSound('click');

        const key = btn.dataset.nexus;
        const item = nexusDb[key];
        if (item) {
          if (titleEl) titleEl.textContent = item.title;
          if (formulaEl) formulaEl.textContent = item.formula;
          if (descEl) descEl.textContent = item.desc;
          if (codeEl) codeEl.textContent = item.code;
        }
      });
    });
  }
  initGateNexusExplorer();

});

