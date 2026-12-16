import * as THREE from 'three';

export class Scene3D {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.camera = null;
    this.renderer = null;
    this.lights = [];
    this.snowParticles = null;
    this.snowSpeeds = [];
    this.snowDrifts = [];
    this.starField = null;
    this.isDarkMode = true;
    this.setupScene();
  }

  setupScene() {
    // Camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 1, 3);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      precision: 'highp',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.container.appendChild(this.renderer.domElement);

    // Background
    this.updateBackground();

    // Lighting
    this.setupLighting();

    // Environment map (optional but nice)
    this.addEnvironment();

    // Full-screen night sky stars & falling snow
    this.addSnowAndStars();
  }

  setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);
    this.lights.push(ambientLight);

    // Main directional light
    const directionalLight = new THREE.DirectionalLight(0x00d9ff, 1);
    directionalLight.position.set(5, 10, 7);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.far = 50;
    this.scene.add(directionalLight);
    this.lights.push(directionalLight);

    // Secondary light (fill light)
    const fillLight = new THREE.DirectionalLight(0x1e90ff, 0.5);
    fillLight.position.set(-5, 5, 5);
    this.scene.add(fillLight);
    this.lights.push(fillLight);

    // Point light for accent
    const pointLight = new THREE.PointLight(0xff006e, 0.8);
    pointLight.position.set(3, 2, 3);
    this.scene.add(pointLight);
    this.lights.push(pointLight);
  }

  addEnvironment() {
    // Deep winter night sky gradient
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#010409');
    gradient.addColorStop(0.55, '#081022');
    gradient.addColorStop(1, '#0d1117');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    const texture = new THREE.CanvasTexture(canvas);
    this.scene.background = texture;
  }

  createSnowflakeTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.45, 'rgba(226, 232, 240, 0.75)');
    grad.addColorStop(1, 'rgba(226, 232, 240, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  }

  addSnowAndStars() {
    // Distant starry night sky
    const starCount = 450;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 40;
      starPositions[i * 3 + 1] = (Math.random() - 0.1) * 22;
      starPositions[i * 3 + 2] = -6 - Math.random() * 24;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xcbd5e1,
      size: 0.06,
      transparent: true,
      opacity: 0.75,
    });
    this.starField = new THREE.Points(starGeo, starMat);
    this.scene.add(this.starField);

    // 3D falling snow particles across full viewport
    const snowCount = 900;
    const snowPositions = new Float32Array(snowCount * 3);
    this.snowSpeeds = [];
    this.snowDrifts = [];
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 18;
      snowPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      this.snowSpeeds.push(0.012 + Math.random() * 0.024);
      this.snowDrifts.push(Math.random() * Math.PI * 2);
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      map: this.createSnowflakeTexture(),
      color: 0xf1f5f9,
      size: 0.11,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.snowParticles = new THREE.Points(snowGeo, snowMat);
    this.scene.add(this.snowParticles);
  }

  updateSnow(time = 0) {
    if (!this.snowParticles) return;
    const pos = this.snowParticles.geometry.attributes.position.array;
    const count = this.snowSpeeds.length;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      pos[idx + 1] -= this.snowSpeeds[i];
      pos[idx] += Math.sin(time * 0.001 + this.snowDrifts[i]) * 0.004;
      if (pos[idx + 1] < -7) {
        pos[idx + 1] = 7;
        pos[idx] = (Math.random() - 0.5) * 18;
      }
    }
    this.snowParticles.geometry.attributes.position.needsUpdate = true;
    if (this.starField) {
      this.starField.rotation.y = time * 0.00003;
    }
  }

  updateBackground() {
    if (this.isDarkMode) {
      this.scene.fog = new THREE.Fog(0x010409, 12, 60);
      if (this.renderer) {
        this.renderer.setClearColor(0x010409, 1);
      }
    } else {
      this.scene.fog = new THREE.Fog(0xf5f5f5, 100, 1000);
      if (this.renderer) {
        this.renderer.setClearColor(0xf5f5f5, 1);
      }
    }
  }

  addToScene(object) {
    this.scene.add(object);
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.updateBackground();
    this.updateLightingForTheme();
  }

  updateLightingForTheme() {
    // Update light intensities for theme
    if (this.lights.length > 0) {
      this.lights[0].intensity = this.isDarkMode ? 0.6 : 0.8;
    }
  }

  onMouseMove(event) {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Optional: Add camera follow or parallax effect
    this.camera.position.x += (x * 0.5 - this.camera.position.x) * 0.05;
    this.camera.position.y += (y * 0.5 + 1 - this.camera.position.y) * 0.05;
    this.camera.lookAt(0, 1, 0);
  }

  onWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}