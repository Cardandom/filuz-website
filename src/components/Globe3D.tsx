import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

interface Globe3DProps {
  scrollProgress?: number; // 0 (initial hero) to 1 (zooming into Puerto Cabello)
}

export default function Globe3D({ scrollProgress = 0 }: Globe3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const beaconGroupRef = useRef<THREE.Group | null>(null);
  const animFrameRef = useRef<number>(0);
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });

  // Coordinates for Puerto Cabello, Venezuela: 10.47306° N, -68.0125° W
  const PUERTO_CABELLO = { lat: 10.47306, lon: -68.0125 };
  const GLOBE_RADIUS = 3.2;

  // Convert lat/long to 3D Cartesian coordinates on sphere
  const latLonToVector3 = useCallback((lat: number, lon: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }, []);

  // Procedural Earth texture with continent landmasses & Venezuela highlight
  const createProceduralEarthTexture = useCallback(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    // Deep oceanic background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, '#102B3F');
    bgGrad.addColorStop(0.5, '#153448');
    bgGrad.addColorStop(1, '#071C2A');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Latitude & Longitude grid lines (technical wireframe look)
    ctx.strokeStyle = 'rgba(8, 126, 128, 0.08)';
    ctx.lineWidth = 1;
    // Parallels
    for (let y = 0; y <= canvas.height; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    // Meridians
    for (let x = 0; x <= canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    // Equator and Prime Meridian accents
    ctx.strokeStyle = 'rgba(8, 126, 128, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    // Draw simplified continent landmass dot matrix
    const toCanvasX = (lon: number) => ((lon + 180) / 360) * canvas.width;
    const toCanvasY = (lat: number) => ((90 - lat) / 180) * canvas.height;

    // Landmass approximations
    const continents = [
      // South America
      { minLat: -55, maxLat: 12, minLon: -82, maxLon: -34, density: 0.8 },
      // North America
      { minLat: 15, maxLat: 72, minLon: -168, maxLon: -52, density: 0.7 },
      // Central America
      { minLat: 7, maxLat: 22, minLon: -92, maxLon: -77, density: 0.75 },
      // Europe
      { minLat: 36, maxLat: 70, minLon: -10, maxLon: 40, density: 0.7 },
      // Africa
      { minLat: -35, maxLat: 37, minLon: -18, maxLon: 52, density: 0.75 },
      // Asia
      { minLat: 10, maxLat: 75, minLon: 40, maxLon: 180, density: 0.75 },
      // Australia
      { minLat: -44, maxLat: -10, minLon: 112, maxLon: 154, density: 0.7 },
    ];

    // Seeded dot drawing
    continents.forEach((cont) => {
      const step = 6;
      for (let lat = cont.minLat; lat <= cont.maxLat; lat += 1.8) {
        for (let lon = cont.minLon; lon <= cont.maxLon; lon += 1.8) {
          // Exclude rough oceanic cuts
          if (cont.minLat === -55 && cont.maxLat === 12) {
            // South America wedge filter
            if (lon > -34 - (lat + 55) * 0.4) continue;
            if (lat < -20 && lon < -75) continue;
          }
          if (Math.random() < cont.density) {
            const cx = toCanvasX(lon);
            const cy = toCanvasY(lat);
            ctx.fillStyle = 'rgba(117, 196, 191, 0.45)';
            ctx.beginPath();
            ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    });

    // Venezuela polygon highlight (Lat: 0.5 to 12.5, Lon: -73.5 to -59.8)
    const vzlaPoints = [
      { lat: 12.2, lon: -70.0 }, // Paraguaná / Falcón
      { lat: 11.8, lon: -71.5 }, // Guajira
      { lat: 9.0, lon: -73.0 },  // Zulia / Perijá
      { lat: 7.3, lon: -72.4 },  // Táchira
      { lat: 6.0, lon: -69.5 },  // Apure
      { lat: 1.5, lon: -66.8 },  // Amazonas
      { lat: 1.0, lon: -65.0 },  // Sur Amazonas
      { lat: 4.5, lon: -61.5 },  // Bolívar
      { lat: 8.5, lon: -60.0 },  // Delta Amacuro
      { lat: 10.7, lon: -63.0 }, // Sucre
      { lat: 10.5, lon: -68.0 }, // Carabobo / Puerto Cabello
    ];

    ctx.save();
    ctx.beginPath();
    vzlaPoints.forEach((pt, i) => {
      const x = toCanvasX(pt.lon);
      const y = toCanvasY(pt.lat);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();

    // Venezuela glowing fill
    ctx.fillStyle = 'rgba(255, 149, 0, 0.35)'; // Corporate orange accent
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255, 149, 0, 0.9)';
    ctx.stroke();

    // Extra beacon dot on Puerto Cabello (lat 10.47, lon -68.01)
    const pcX = toCanvasX(PUERTO_CABELLO.lon);
    const pcY = toCanvasY(PUERTO_CABELLO.lat);
    ctx.fillStyle = '#FF9500';
    ctx.beginPath();
    ctx.arc(pcX, pcY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#F6F5F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }, [latLonToVector3, PUERTO_CABELLO.lat, PUERTO_CABELLO.lon]);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Detect software WebGL
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 8.5);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight.position.set(5, 4, 6);
    scene.add(dirLight);

    const blueRimLight = new THREE.DirectionalLight(0x38bdf8, 3.0);
    blueRimLight.position.set(-6, -2, -4);
    scene.add(blueRimLight);

    const amberFillLight = new THREE.DirectionalLight(0xf59e0b, 1.8);
    amberFillLight.position.set(2, 6, 3);
    scene.add(amberFillLight);

    // Globe Group
    const globeGroup = new THREE.Group();
    globeGroupRef.current = globeGroup;
    scene.add(globeGroup);

    // 1. Core Sphere
    const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const earthTexture = createProceduralEarthTexture();
    const sphereMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.65,
      metalness: 0.25,
      bumpScale: 0.05,
    });
    const globeMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(globeMesh);

    // 2. Outer Atmospheric Glow Shell
    const glowGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.025, 48, 48);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x087e80,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    globeGroup.add(glowMesh);

    // 3. Orbital Ring Network
    const ringGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.25, GLOBE_RADIUS * 1.27, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x087e80,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.3;
    ringMesh.rotation.y = Math.PI / 8;
    globeGroup.add(ringMesh);

    // 4. Beacon on Puerto Cabello
    const beaconGroup = new THREE.Group();
    beaconGroupRef.current = beaconGroup;

    const pcPos = latLonToVector3(PUERTO_CABELLO.lat, PUERTO_CABELLO.lon, GLOBE_RADIUS);
    beaconGroup.position.copy(pcPos);

    // Align beacon orientation to sphere normal
    const normal = pcPos.clone().normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal);
    beaconGroup.setRotationFromQuaternion(quaternion);

    // Pulsing base ring
    const beaconRingGeo = new THREE.RingGeometry(0.08, 0.24, 32);
    const beaconRingMat = new THREE.MeshBasicMaterial({
      color: 0xff9500,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const beaconRing = new THREE.Mesh(beaconRingGeo, beaconRingMat);
    beaconRing.rotation.x = -Math.PI / 2;
    beaconGroup.add(beaconRing);

    // Vertical telemetry laser pin
    const pinGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.9, 16);
    pinGeo.translate(0, 0.45, 0);
    const pinMat = new THREE.MeshBasicMaterial({
      color: 0xff9500,
      transparent: true,
      opacity: 0.9,
    });
    const pinMesh = new THREE.Mesh(pinGeo, pinMat);
    beaconGroup.add(pinMesh);

    // Beacon Top Glowing Orb
    const orbGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0xf6f5f0,
    });
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    orbMesh.position.y = 0.9;
    beaconGroup.add(orbMesh);

    globeGroup.add(beaconGroup);

    // Set initial orientation so South America / Puerto Cabello faces front-right
    // Puerto Cabello lon is -68°
    globeGroup.rotation.y = 0.85;
    globeGroup.rotation.x = 0.25;

    // Mouse Drag interaction
    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !globeGroupRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      globeGroupRef.current.rotation.y += deltaX * 0.005;
      globeGroupRef.current.rotation.x += deltaY * 0.005;

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Touch support
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !globeGroupRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
      const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

      globeGroupRef.current.rotation.y += deltaX * 0.005;
      globeGroupRef.current.rotation.x += deltaY * 0.005;

      previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight;
      cameraRef.current.aspect = newW / newH;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Gentle auto-rotation when user is not dragging
      if (!isDraggingRef.current && globeGroupRef.current) {
        globeGroupRef.current.rotation.y += 0.0015;
      }

      // Beacon ring pulsating animation
      if (beaconRingMat) {
        const pulse = Math.sin(elapsed * 4) * 0.5 + 0.5;
        beaconRing.scale.set(1 + pulse * 0.35, 1 + pulse * 0.35, 1);
        beaconRingMat.opacity = 0.5 + pulse * 0.5;
      }

      renderer.render(scene, camera);
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      sphereGeo.dispose();
      sphereMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      beaconRingGeo.dispose();
      beaconRingMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      earthTexture.dispose();
      renderer.dispose();
    };
  }, [createProceduralEarthTexture, latLonToVector3, PUERTO_CABELLO.lat, PUERTO_CABELLO.lon]);

  // Adjust camera & globe rotation according to scroll progress
  useEffect(() => {
    if (!cameraRef.current || !globeGroupRef.current) return;
    // As user scrolls: camera zooms in from 8.5 to 5.2, bringing Puerto Cabello straight to the eye
    const targetZ = THREE.MathUtils.lerp(8.5, 5.0, scrollProgress);
    const targetY = THREE.MathUtils.lerp(1.2, 0.4, scrollProgress);
    cameraRef.current.position.z = targetZ;
    cameraRef.current.position.y = targetY;

    // Focus rotation onto Puerto Cabello coordinates as scroll progresses
    if (scrollProgress > 0.05) {
      const targetRotY = THREE.MathUtils.lerp(0.85, 1.25, scrollProgress);
      const targetRotX = THREE.MathUtils.lerp(0.25, -0.15, scrollProgress);
      globeGroupRef.current.rotation.y += (targetRotY - globeGroupRef.current.rotation.y) * 0.1;
      globeGroupRef.current.rotation.x += (targetRotX - globeGroupRef.current.rotation.x) * 0.1;
    }
  }, [scrollProgress]);

  return (
    <div className="relative w-full h-full cursor-grab active:cursor-grabbing select-none">
      <div ref={mountRef} className="w-full h-full" />

    </div>
  );
}
