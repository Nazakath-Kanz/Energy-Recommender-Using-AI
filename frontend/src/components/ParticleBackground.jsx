import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useEffect } from "react";

// Floating particles
function Particles({ count = 1500 }) {
  const group = useRef();
  const { mouse } = useThree();

  const positions = Array.from({ length: count }, () => [
    (Math.random() - 0.5) * 300,
    (Math.random() - 0.5) * 300,
    (Math.random() - 0.5) * 300,
  ]);

  useFrame(() => {
    if (group.current) {
      group.current.rotation.x += 0.0005;
      group.current.rotation.y += 0.0005;
      group.current.rotation.y += mouse.x * 0.001;
      group.current.rotation.x += mouse.y * 0.001;
    }
  });

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial
            emissive="#00ffcc"
            emissiveIntensity={2}
            color="#8a2be2"
          />
        </mesh>
      ))}
    </group>
  );
}

// Particle trails (energy streams)
function ParticleTrails({ count = 400 }) {
  const group = useRef();

  const trails = Array.from({ length: count }, () => ({
    position: [
      (Math.random() - 0.5) * 250,
      (Math.random() - 0.5) * 250,
      (Math.random() - 0.5) * 250,
    ],
    speed: Math.random() * 0.02 + 0.005,
  }));

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((mesh, i) => {
        mesh.position.y += trails[i].speed;
        if (mesh.position.y > 150) mesh.position.y = -150;
      });
    }
  });

  return (
    <group ref={group}>
      {trails.map((trail, i) => (
        <mesh key={i} position={trail.position}>
          <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
          <meshStandardMaterial
            emissive="#00d4ff"
            emissiveIntensity={3}
            color="#00ff88"
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

// NEW: Orbiting ring of particles around the sun
function OrbitalRing({ radius = 20, count = 120, speed = 0.003, color = "#00ffcc", tilt = 0 }) {
  const group = useRef();

  const positions = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius * 0.18, Math.sin(angle) * radius];
  });

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += speed;
      group.current.rotation.x = tilt;
    }
  });

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.18, 6, 6]} />
          <meshStandardMaterial
            emissive={color}
            emissiveIntensity={3}
            color={color}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

// NEW: Cosmic dust cloud — slow drifting large sparse particles
function CosmicDust({ count = 300 }) {
  const group = useRef();

  const dust = Array.from({ length: count }, () => ({
    position: [
      (Math.random() - 0.5) * 500,
      (Math.random() - 0.5) * 500,
      (Math.random() - 0.5) * 200,
    ],
    drift: [(Math.random() - 0.5) * 0.012, (Math.random() - 0.5) * 0.008, 0],
    size: Math.random() * 0.35 + 0.08,
  }));

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((mesh, i) => {
        mesh.position.x += dust[i].drift[0];
        mesh.position.y += dust[i].drift[1];
        if (mesh.position.x > 250) mesh.position.x = -250;
        if (mesh.position.x < -250) mesh.position.x = 250;
        if (mesh.position.y > 250) mesh.position.y = -250;
        if (mesh.position.y < -250) mesh.position.y = 250;
      });
    }
  });

  return (
    <group ref={group}>
      {dust.map((d, i) => (
        <mesh key={i} position={d.position}>
          <sphereGeometry args={[d.size, 5, 5]} />
          <meshStandardMaterial
            emissive="#a060ff"
            emissiveIntensity={1.2}
            color="#5020aa"
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

// NEW: Energy sparks — small fast particles bursting outward from center
function EnergySparks({ count = 200 }) {
  const group = useRef();

  const sparks = Array.from({ length: count }, () => {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    const speed = 0.04 + Math.random() * 0.12;
    return {
      position: [0, 0, 0],
      velocity: [
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.sin(phi) * Math.sin(theta) * speed,
        Math.cos(phi) * speed,
      ],
      life: Math.random(),
      maxLife: 0.6 + Math.random() * 0.4,
      color: Math.random() > 0.5 ? "#ff6600" : "#ffcc00",
    };
  });

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((mesh, i) => {
        const s = sparks[i];
        s.life += 0.008;
        if (s.life > s.maxLife) {
          s.life = 0;
          mesh.position.set(0, 0, 0);
        }
        mesh.position.x += s.velocity[0];
        mesh.position.y += s.velocity[1];
        mesh.position.z += s.velocity[2];
        const fade = 1 - s.life / s.maxLife;
        mesh.material.opacity = fade * 0.9;
        const scale = 1 + s.life * 2;
        mesh.scale.set(scale, scale, scale);
      });
    }
  });

  return (
    <group ref={group}>
      {sparks.map((s, i) => (
        <mesh key={i} position={[0, 0, 0]}>
          <sphereGeometry args={[0.1, 4, 4]} />
          <meshStandardMaterial
            emissive={s.color}
            emissiveIntensity={4}
            color={s.color}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

// NEW: Warp tunnel — concentric rings rushing toward the viewer
function WarpTunnel({ count = 28 }) {
  const group = useRef();

  const rings = Array.from({ length: count }, (_, i) => ({
    z: -400 + i * 16,
    radius: 18 + Math.random() * 10,
    speed: 1.2 + Math.random() * 0.8,
    color: i % 3 === 0 ? "#00ffcc" : i % 3 === 1 ? "#7b2fff" : "#00d4ff",
  }));

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((mesh, i) => {
        mesh.position.z += rings[i].speed;
        if (mesh.position.z > 80) mesh.position.z = -400;
        const progress = (mesh.position.z + 400) / 480;
        const s = 0.3 + progress * 1.4;
        mesh.scale.set(s, s, 1);
        mesh.material.opacity = Math.max(0, 0.55 - progress * 0.5);
      });
    }
  });

  return (
    <group ref={group}>
      {rings.map((ring, i) => (
        <mesh key={i} position={[0, 0, ring.z]} rotation={[0, 0, 0]}>
          <torusGeometry args={[ring.radius, 0.08, 8, 80]} />
          <meshStandardMaterial
            emissive={ring.color}
            emissiveIntensity={2.5}
            color={ring.color}
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

// NEW: Shooting stars — fast streaks crossing the scene
function ShootingStars({ count = 18 }) {
  const group = useRef();

  const stars = Array.from({ length: count }, () => ({
    position: [
      (Math.random() - 0.5) * 400,
      (Math.random() - 0.5) * 400,
      (Math.random() - 0.5) * 300,
    ],
    velocity: [
      (Math.random() - 0.5) * 3.5,
      -(Math.random() * 1.5 + 0.5),
      (Math.random() - 0.5) * 1.5,
    ],
    length: 2 + Math.random() * 4,
  }));

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((mesh, i) => {
        const s = stars[i];
        mesh.position.x += s.velocity[0];
        mesh.position.y += s.velocity[1];
        mesh.position.z += s.velocity[2];
        if (
          mesh.position.x < -250 || mesh.position.x > 250 ||
          mesh.position.y < -250
        ) {
          mesh.position.set(
            (Math.random() - 0.5) * 400,
            200 + Math.random() * 100,
            (Math.random() - 0.5) * 300
          );
        }
      });
    }
  });

  return (
    <group ref={group}>
      {stars.map((s, i) => (
        <mesh
          key={i}
          position={s.position}
          rotation={[0, 0, Math.atan2(s.velocity[1], s.velocity[0])]}
        >
          <capsuleGeometry args={[0.06, s.length, 4, 8]} />
          <meshStandardMaterial
            emissive="#ffffff"
            emissiveIntensity={5}
            color="#aaddff"
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

// Animated nebula background
function GalaxyBackground() {
  const shaderRef = useRef();

  useFrame(({ clock }) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.time.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh position={[0, 0, -400]}>
      <planeGeometry args={[1000, 1000]} />
      <shaderMaterial
        ref={shaderRef}
        uniforms={{
          time: { value: 0 },
          color1: { value: [0.02, 0.04, 0.18] },
          color2: { value: [0.18, 0.0, 0.35] },
          color3: { value: [0.0, 0.55, 0.38] },
        }}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          uniform float time;
          uniform vec3 color1;
          uniform vec3 color2;
          uniform vec3 color3;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          float starField(vec2 uv, float density) {
            vec2 grid = floor(uv * density);
            vec2 local = fract(uv * density);
            float star = hash(grid);
            if (star > 0.985) {
              float twinkle = 0.5 + 0.5 * sin(time * 2.5 + star * 100.0);
              float d = length(local - 0.5);
              return smoothstep(0.18, 0.0, d) * twinkle * star;
            }
            return 0.0;
          }

          void main() {
            vec3 gradient = mix(color1, color2, vUv.y + 0.2 * sin(time * 0.2));
            gradient = mix(gradient, color3, smoothstep(0.3, 1.0, vUv.x + 0.2 * cos(time * 0.3)));

            float stars  = starField(vUv, 80.0);
            float stars2 = starField(vUv * 1.7 + 0.3, 120.0);
            float stars3 = starField(vUv * 0.6 + 0.7, 50.0);

            vec3 starColor = vec3(0.9, 0.97, 1.0) * stars
                           + vec3(0.7, 0.85, 1.0) * stars2
                           + vec3(1.0, 0.95, 0.8) * stars3 * 1.4;

            float wisp1 = smoothstep(0.0, 1.0,
              sin(vUv.x * 4.0 + time * 0.15) * cos(vUv.y * 3.0 + time * 0.1) * 0.5 + 0.5
            ) * 0.08;
            float wisp2 = smoothstep(0.0, 1.0,
              cos(vUv.x * 6.0 - time * 0.12) * sin(vUv.y * 5.0 + time * 0.08) * 0.5 + 0.5
            ) * 0.06;

            vec3 nebula = vec3(0.1, 0.3, 0.6) * wisp1 + vec3(0.5, 0.1, 0.8) * wisp2;

            gl_FragColor = vec4(gradient + starColor + nebula, 1.0);
          }
        `}
      />
    </mesh>
  );
}

// Sun at the center
function Sun() {
  const sunRef = useRef();

  useFrame(({ clock }) => {
    if (sunRef.current) {
      const pulse = 1 + 0.3 * Math.sin(clock.getElapsedTime() * 2);
      sunRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <mesh ref={sunRef}>
      <sphereGeometry args={[5, 64, 64]} />
      <meshStandardMaterial
        emissive="orange"
        emissiveIntensity={6}
        color="yellow"
      />
    </mesh>
  );
}

// Animated solar flares
function SolarFlares({ count = 6 }) {
  const group = useRef();

  const flares = Array.from({ length: count }, (_, i) => ({
    angle: (i / count) * Math.PI * 2,
    radius: 8,
    speed: 0.01 + Math.random() * 0.02,
  }));

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.children.forEach((mesh, i) => {
        const flare = flares[i];
        const t = clock.getElapsedTime() * flare.speed;
        mesh.position.x = Math.cos(flare.angle + t) * flare.radius;
        mesh.position.y = Math.sin(flare.angle + t) * flare.radius;
      });
    }
  });

  return (
    <group ref={group}>
      {flares.map((flare, i) => (
        <mesh key={i}>
          <torusGeometry args={[1, 0.2, 16, 100]} />
          <meshStandardMaterial
            emissive="red"
            emissiveIntensity={3}
            color="orange"
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

// Occasional lightning strikes on left and right sides of the screen
function LightningOverlay() {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    function drawBolt(x1, y1, x2, y2, roughness, color, alpha, width) {
      if (roughness < 5) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = width;
        ctx.shadowBlur = 22;
        ctx.shadowColor = color;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        return;
      }
      const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * roughness;
      const my = (y1 + y2) / 2 + (Math.random() - 0.5) * roughness * 0.4;
      drawBolt(x1, y1, mx, my, roughness / 2, color, alpha, width);
      drawBolt(mx, my, x2, y2, roughness / 2, color, alpha, width);

      if (roughness > 20 && Math.random() < 0.35) {
        const bx = mx + (Math.random() - 0.5) * roughness * 1.5;
        const by = my + Math.random() * roughness * 1.2;
        drawBolt(mx, my, bx, by, roughness / 3, color, alpha * 0.5, width * 0.5);
      }
    }

    function triggerStrike(side) {
      const W = canvas.width;
      const H = canvas.height;

      const x1 = side === "left"
        ? Math.random() * W * 0.12
        : W - Math.random() * W * 0.12;
      const y1 = Math.random() * H * 0.25;
      const x2 = side === "left"
        ? x1 + 30 + Math.random() * 60
        : x1 - 30 - Math.random() * 60;
      const y2 = y1 + H * (0.4 + Math.random() * 0.35);

      let flashes = 0;
      const maxFlashes = Math.floor(Math.random() * 2) + 2;

      function flash() {
        if (flashes >= maxFlashes) return;
        ctx.clearRect(0, 0, W, H);
        drawBolt(x1, y1, x2, y2, 90, "#7b2fff", 0.22, 9);
        drawBolt(x1, y1, x2, y2, 90, "#00d4ff", 0.45, 4);
        drawBolt(x1, y1, x2, y2, 90, "#ffffff", 0.92, 1.2);
        flashes++;
        setTimeout(() => {
          ctx.clearRect(0, 0, W, H);
          setTimeout(flash, 55 + Math.random() * 70);
        }, 55 + Math.random() * 55);
      }

      flash();
    }

    function schedule() {
      const delay = 2800 + Math.random() * 4500;
      setTimeout(() => {
        triggerStrike(Math.random() < 0.5 ? "left" : "right");
        schedule();
      }, delay);
    }
    schedule();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 20,
      }}
    />
  );
}

function ParticleBackground() {
  return (
    <>
      <Canvas className="absolute inset-0 z-0">
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 0]} intensity={3} color="orange" />

        {/* Galaxy nebula backdrop */}
        <GalaxyBackground />

        {/* Central Sun with pulsing glow */}
        <Sun />

        {/* Solar Flares */}
        <SolarFlares count={6} />

        {/* Particles + Trails */}
        <Particles count={1500} />
        <ParticleTrails count={400} />

        {/* Orbital rings around the sun */}
        <OrbitalRing radius={22} count={120} speed={0.004} color="#00ffcc" tilt={0.3} />
        <OrbitalRing radius={32} count={160} speed={-0.003} color="#7b2fff" tilt={-0.5} />
        <OrbitalRing radius={44} count={200} speed={0.002} color="#00d4ff" tilt={0.8} />

        {/* Cosmic dust cloud */}
        <CosmicDust count={300} />

        {/* Energy sparks bursting from sun */}
        <EnergySparks count={200} />

        {/* Warp tunnel rings rushing toward viewer */}
        <WarpTunnel count={28} />

        {/* Shooting stars crossing the scene */}
        <ShootingStars count={18} />

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>

      {/* Lightning strikes on left and right edges */}
      <LightningOverlay />
    </>
  );
}

export default ParticleBackground;