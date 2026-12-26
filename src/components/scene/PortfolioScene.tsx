import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from './SceneErrorBoundary';

export interface OrbitTarget {
  x: number;
  y: number;
  scale: number;
}

/* ------------------------------------------------------------------ */
/* Custom GLSL Architectural Topographic Horizon Shader               */
/* Subtle obsidian + copper contour waves reacting to pointer/scroll  */
/* ------------------------------------------------------------------ */
const CONTOUR_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float d = distance(uv, 0.5 + uPointer * 0.14);
    float waveA = sin(pos.x * 0.58 + uTime * 0.28 + uScroll * 3.0) * 0.22;
    float waveB = cos(pos.y * 0.65 - uTime * 0.22) * 0.18;
    float ripple = sin(d * 10.5 - uTime * 0.75) * exp(-d * 2.6) * 0.28;
    pos.z += waveA + waveB + ripple;
    vElevation = pos.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CONTOUR_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    float contour = abs(fract(vElevation * 4.2) - 0.5);
    float line = smoothstep(0.065, 0.015, contour);

    // Secondary soft radial fade so the shader dissolves cleanly into obsidian
    float edgeFade = smoothstep(0.68, 0.18, distance(vUv, vec2(0.5)));

    vec3 copper = vec3(0.831, 0.486, 0.243);
    vec3 bone = vec3(0.941, 0.925, 0.894);
    vec3 col = mix(bone * 0.35, copper, smoothstep(-0.15, 0.35, vElevation));

    float alpha = line * edgeFade * 0.22;
    gl_FragColor = vec4(col, alpha);
  }
`;

function ContourField({
  scrollRef,
  pointerRef,
  reducedMotion,
}: {
  scrollRef: React.MutableRefObject<{ progress: number; y: number }>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((state, rawDelta) => {
    if (!matRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    if (!reducedMotion) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    matRef.current.uniforms.uScroll.value = THREE.MathUtils.damp(
      matRef.current.uniforms.uScroll.value,
      scrollRef.current.progress,
      3.0,
      delta,
    );
    matRef.current.uniforms.uPointer.value.x = THREE.MathUtils.damp(
      matRef.current.uniforms.uPointer.value.x,
      pointerRef.current.x,
      2.6,
      delta,
    );
    matRef.current.uniforms.uPointer.value.y = THREE.MathUtils.damp(
      matRef.current.uniforms.uPointer.value.y,
      pointerRef.current.y,
      2.6,
      delta,
    );
  });

  return (
    <mesh position={[0, -0.4, -5.2]} rotation={[-0.42, 0, 0]}>
      <planeGeometry args={[20, 13, 96, 64]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={CONTOUR_VERTEX}
        fragmentShader={CONTOUR_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

interface SculptureProps {
  scrollRef: React.MutableRefObject<{ progress: number; y: number }>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  activeOrbit: OrbitTarget | null;
  reducedMotion: boolean;
  isMobile: boolean;
}

function KineticAstrolabe({
  scrollRef,
  pointerRef,
  wrapperRef,
  activeOrbit,
  reducedMotion,
  isMobile,
}: SculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const middleRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const prevScrollRef = useRef(0);
  const scrollBoostRef = useRef(0);
  const { viewport } = useThree();

  const targetRot = useRef({ x: 0.25, y: -0.35 });

  // Precision radial tick markers around the outer gimbal ring (ECE dial homage)
  const ticks = useMemo(() => {
    const count = isMobile ? 24 : 48;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const major = i % 4 === 0;
      return {
        key: i,
        position: [Math.cos(angle) * 2.28, Math.sin(angle) * 2.28, 0] as [number, number, number],
        rotation: [0, 0, angle] as [number, number, number],
        length: major ? 0.16 : 0.068,
        thickness: major ? 0.022 : 0.011,
        major,
      };
    });
  }, [isMobile]);

  // Orbital copper/bone nodes along the outer shell
  const nodes = useMemo(() => {
    const count = isMobile ? 6 : 12;
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 2.66;
      return {
        key: i,
        position: [
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi),
          r * Math.cos(phi),
        ] as [number, number, number],
        copper: i % 2 === 0,
      };
    });
  }, [isMobile]);

  const filamentGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i].position;
      const b = nodes[(i + 1) % nodes.length].position;
      pts.push(new THREE.Vector3(...a), new THREE.Vector3(...b));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [nodes]);

  useEffect(() => {
    return () => {
      filamentGeo.dispose();
    };
  }, [filamentGeo]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const p = scrollRef.current.progress;

    // Velocity-coupled spin boost for tactile physical scroll feedback
    const scrollVel = p - prevScrollRef.current;
    prevScrollRef.current = p;
    scrollBoostRef.current = THREE.MathUtils.damp(
      scrollBoostRef.current,
      scrollVel * 28,
      4.5,
      delta,
    );

    if (!rootRef.current) return;

    const wideDesktop = viewport.width > 7.5;
    const baseHeroX = wideDesktop ? Math.min(viewport.width * 0.215, 2.4) : 0;
    const baseHeroY = wideDesktop ? 0.06 : -0.15;

    const scrollPhase = Math.min(1, p / 0.28);
    const latePhase = Math.max(0, (p - 0.55) / 0.45);
    const goalX = isMobile
      ? 0
      : THREE.MathUtils.lerp(baseHeroX, -baseHeroX * 0.34, scrollPhase) +
        latePhase * 0.85;
    const goalY = THREE.MathUtils.lerp(baseHeroY, 0.35, scrollPhase) - latePhase * 0.38;
    const goalZ = THREE.MathUtils.lerp(0, -2.15, scrollPhase) + latePhase * 0.9;

    const baseScale = isMobile
      ? Math.min(viewport.width / 6.2, 0.72)
      : Math.min(viewport.width / 11.0, 1.06);
    const targetScale =
      baseScale *
      (activeOrbit ? activeOrbit.scale : 1) *
      THREE.MathUtils.lerp(1, 0.78, scrollPhase);

    rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, goalX, 2.8, delta);
    rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, goalY, 2.8, delta);
    rootRef.current.position.z = THREE.MathUtils.damp(rootRef.current.position.z, goalZ, 2.4, delta);

    const s = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 3.0, delta);
    rootRef.current.scale.setScalar(s);

    // Smooth opacity modulation for crisp editorial legibility
    if (wrapperRef.current) {
      const heroFade = Math.min(1, p / 0.22);
      const footerLift = Math.max(0, (p - 0.78) / 0.22);
      const baseOpacity = isMobile
        ? THREE.MathUtils.lerp(0.62, 0.24, heroFade)
        : THREE.MathUtils.lerp(1.0, 0.38, heroFade) + footerLift * 0.26;
      wrapperRef.current.style.opacity = baseOpacity.toFixed(3);
    }

    const orbitX = activeOrbit ? activeOrbit.x : 0.22;
    const orbitY = activeOrbit ? activeOrbit.y : -0.35;
    targetRot.current.x =
      orbitX + (reducedMotion ? 0 : pointerRef.current.y * 0.34) + p * 1.15;
    targetRot.current.y =
      orbitY + (reducedMotion ? 0 : pointerRef.current.x * 0.52) + p * 2.1;

    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      targetRot.current.x,
      2.2,
      delta,
    );
    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      targetRot.current.y,
      2.2,
      delta,
    );

    if (reducedMotion) return;

    const boost = scrollBoostRef.current;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08 + p * 1.4 + boost * 0.35;
      outerRingRef.current.rotation.x = Math.sin(t * 0.18) * 0.08;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.y = -t * 0.14 - p * 2.1 - boost * 0.6;
      middleRingRef.current.rotation.x = 0.65 + Math.cos(t * 0.21) * 0.12;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.22 + p * 2.6 + boost * 0.85;
      innerRingRef.current.rotation.y = t * 0.16;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3 + boost * 0.9;
      coreRef.current.rotation.x = t * 0.2;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = -t * 0.07 + p * 0.9;
      satellitesRef.current.rotation.z = t * 0.04;
    }
  });

  const radialSegments = isMobile ? 64 : 128;

  return (
    <group ref={rootRef}>
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.16}
        floatIntensity={reducedMotion ? 0 : 0.32}
      >
        {/* Outer Anodized Titanium Gimbal Ring + Machined Calibration Dial */}
        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[2.22, 0.072, 24, radialSegments]} />
            <meshStandardMaterial
              color="#1b1b20"
              metalness={0.94}
              roughness={0.24}
              envMapIntensity={1.5}
            />
          </mesh>
          <mesh rotation={[0, 0, 0.2]}>
            <torusGeometry args={[2.35, 0.011, 12, radialSegments]} />
            <meshStandardMaterial color="#b4afa6" metalness={0.96} roughness={0.18} />
          </mesh>

          {/* Twin engineered pivot bearing hubs linking outer to middle gimbal */}
          {[0, Math.PI].map((ang) => (
            <group
              key={`hub-${ang}`}
              position={[Math.cos(ang) * 2.0, Math.sin(ang) * 2.0, 0]}
              rotation={[0, 0, ang + Math.PI / 2]}
            >
              <mesh>
                <cylinderGeometry args={[0.04, 0.04, 0.44, 16]} />
                <meshStandardMaterial color="#a8a299" metalness={0.95} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.18, 0]}>
                <cylinderGeometry args={[0.09, 0.09, 0.06, 20]} />
                <meshStandardMaterial color="#d47c3e" metalness={0.94} roughness={0.24} />
              </mesh>
            </group>
          ))}

          {ticks.map((tick) => (
            <mesh key={tick.key} position={tick.position} rotation={tick.rotation}>
              <boxGeometry args={[tick.length, tick.thickness, tick.major ? 0.065 : 0.025]} />
              <meshStandardMaterial
                color={tick.major ? '#d47c3e' : '#7a756f'}
                metalness={0.92}
                roughness={0.24}
              />
            </mesh>
          ))}
        </group>

        {/* Middle Burnished Copper Gimbal Ring + Machined Axis Pins */}
        <group ref={middleRingRef} rotation={[0.68, 0.3, 0]}>
          <mesh>
            <torusGeometry args={[1.76, 0.056, 24, radialSegments]} />
            <meshStandardMaterial
              color="#d47c3e"
              metalness={0.95}
              roughness={0.2}
              envMapIntensity={1.85}
            />
          </mesh>
          {/* Twin opposing counterweights & inner pivot studs */}
          {[0, Math.PI].map((ang) => (
            <group
              key={`cw-${ang}`}
              position={[Math.cos(ang) * 1.76, Math.sin(ang) * 1.76, 0]}
              rotation={[0, 0, ang]}
            >
              <mesh>
                <cylinderGeometry args={[0.098, 0.098, 0.16, 20]} />
                <meshStandardMaterial color="#232329" metalness={0.94} roughness={0.22} />
              </mesh>
              <mesh position={[ang === 0 ? -0.22 : 0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.024, 0.024, 0.32, 12]} />
                <meshStandardMaterial color="#e79e66" metalness={0.94} roughness={0.2} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Inner Brushed Steel Ring */}
        <group ref={innerRingRef} rotation={[0.25, 0.9, 0.4]}>
          <mesh>
            <torusGeometry args={[1.32, 0.038, 20, radialSegments]} />
            <meshStandardMaterial
              color="#cfc9bf"
              metalness={0.95}
              roughness={0.16}
              envMapIntensity={1.6}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.32, 0.013, 12, radialSegments]} />
            <meshStandardMaterial color="#d47c3e" metalness={0.94} roughness={0.22} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[1.08, 0.008, 10, radialSegments]} />
            <meshStandardMaterial color="#f0ece4" metalness={0.96} roughness={0.15} />
          </mesh>
        </group>

        {/* Central Optical Prism & Molten Copper Lattice Core */}
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.88, 0]} />
            <meshPhysicalMaterial
              color="#f5f0e7"
              metalness={0.04}
              roughness={0.05}
              transmission={0.9}
              thickness={1.15}
              ior={1.48}
              iridescence={0.25}
              iridescenceIOR={1.3}
              clearcoat={1}
              clearcoatRoughness={0.05}
              reflectivity={0.95}
              envMapIntensity={2.1}
              attenuationColor="#d47c3e"
              attenuationDistance={2.2}
            />
          </mesh>

          <mesh scale={1.032}>
            <icosahedronGeometry args={[0.88, 0]} />
            <meshBasicMaterial color="#e79e66" wireframe transparent opacity={0.32} />
          </mesh>

          {/* Inner solid burnished copper octahedron core */}
          <mesh scale={0.44}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#e59557"
              emissive="#c46624"
              emissiveIntensity={0.82}
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>

          {/* Precision inner equatorial ring */}
          <mesh rotation={[Math.PI / 2, 0.4, 0]}>
            <torusGeometry args={[0.64, 0.015, 14, 64]} />
            <meshStandardMaterial color="#f0ece4" metalness={0.96} roughness={0.14} />
          </mesh>
        </group>

        {/* Satellite ECE Signal Nodes & Filaments */}
        <group ref={satellitesRef}>
          <lineSegments geometry={filamentGeo}>
            <lineBasicMaterial color="#d47c3e" transparent opacity={0.24} />
          </lineSegments>
          {nodes.map((node) => (
            <mesh key={node.key} position={node.position}>
              <octahedronGeometry args={[node.copper ? 0.064 : 0.045, 0]} />
              <meshStandardMaterial
                color={node.copper ? '#e59557' : '#d8d3ca'}
                emissive={node.copper ? '#b85b1e' : '#000000'}
                emissiveIntensity={node.copper ? 0.42 : 0}
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 28 : 64}
          scale={[11, 7.5, 5]}
          size={1.25}
          speed={0.16}
          opacity={0.36}
          color="#e79e66"
        />
      )}
    </group>
  );
}

function StudioFallback() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="relative w-[min(86vw,360px)] h-[min(86vw,360px)] md:w-[540px] md:h-[540px] md:translate-x-[22%]">
        <div className="absolute inset-0 rounded-full border border-bone/10" />
        <div className="absolute inset-10 rounded-full border border-copper/35 rotate-12" />
        <div className="absolute inset-24 rounded-full border border-bone/20 -rotate-45" />
        <div className="absolute inset-[42%] rotate-45 border border-copper-light/60 bg-copper/10 backdrop-blur-sm" />
      </div>
    </div>
  );
}

interface PortfolioSceneProps {
  scrollRef: React.MutableRefObject<{ progress: number; y: number }>;
  activeOrbit: OrbitTarget | null;
  reducedMotion: boolean;
  isMobile: boolean;
}

export function PortfolioScene({
  scrollRef,
  activeOrbit,
  reducedMotion,
  isMobile,
}: PortfolioSceneProps) {
  const [contextLost, setContextLost] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  if (contextLost) {
    return <StudioFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<StudioFallback />}>
      <div
        ref={wrapperRef}
        className="fixed inset-0 z-0 pointer-events-none will-change-[opacity]"
        aria-hidden="true"
      >
        <Canvas
          dpr={isMobile ? [1, 1.4] : [1, 1.85]}
          camera={{ position: [0, 0, 7.2], fov: 38, near: 0.1, far: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <ambientLight intensity={0.3} color="#f0ece4" />
          <directionalLight position={[6, 5, 5]} intensity={2.4} color="#fff1df" />
          <directionalLight position={[-6, -3, -4]} intensity={1.25} color="#c5ced8" />
          <pointLight position={[2.2, 0.6, 2.6]} intensity={2.2} color="#d47c3e" distance={11} />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.9}
              color="#fff4e4"
              scale={[8, 2, 1]}
              position={[4, 5, 4]}
              rotation={[-Math.PI / 4, -Math.PI / 6, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.9}
              color="#d47c3e"
              scale={6}
              position={[-5, 2, -2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#b8c4d4"
              scale={[10, 1.5, 1]}
              position={[0, -5, 3]}
              rotation={[Math.PI / 2.2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.25}
              color="#f0ece4"
              scale={[6, 6, 1]}
              position={[0, 0, -6]}
            />
          </Environment>

          {!isMobile && (
            <ContourField
              scrollRef={scrollRef}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
            />
          )}

          <KineticAstrolabe
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            wrapperRef={wrapperRef}
            activeOrbit={activeOrbit}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
        <div className="hero-vignette absolute inset-0" />
      </div>
    </SceneErrorBoundary>
  );
}
