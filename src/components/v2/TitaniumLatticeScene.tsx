import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from '@/components/scene/SceneErrorBoundary';

const GRID_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vHeight;
  void main() {
    vUv = uv;
    vec3 p = position;
    float dist = distance(uv, 0.5 + uPointer * 0.16);
    float wave = sin(p.x * 0.65 + uTime * 0.45) * 0.14 + cos(p.y * 0.65 - uTime * 0.35) * 0.14;
    float lens = exp(-dist * 3.8) * 0.42;
    p.z += wave + lens;
    vHeight = p.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const GRID_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  varying float vHeight;
  void main() {
    vec2 grid = abs(fract(vUv * 26.0 - 0.5) - 0.5) / fwidth(vUv * 26.0);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);
    float fade = smoothstep(0.62, 0.16, distance(vUv, vec2(0.5)));
    vec3 silver = vec3(0.76, 0.84, 0.94);
    vec3 mint = vec3(0.20, 0.83, 0.60);
    vec3 col = mix(silver * 0.55, mint, smoothstep(0.18, 0.48, vHeight));
    gl_FragColor = vec4(col, line * fade * 0.24);
  }
`;

function TitaniumMonolith({
  scrollRef,
  pointerRef,
  reducedMotion,
  isMobile,
}: {
  scrollRef: React.MutableRefObject<{ progress: number; y: number }>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const slabsRef = useRef<THREE.Group>(null);
  const gridMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  // Stacked glass monolith layers forming an architectural server/CMS core
  const slabs = useMemo(
    () => [
      { y: -0.92, s: [2.2, 0.16, 2.2] as [number, number, number], r: 0.08 },
      { y: -0.32, s: [1.85, 0.14, 1.85] as [number, number, number], r: -0.14 },
      { y: 0.28, s: [1.5, 0.14, 1.5] as [number, number, number], r: 0.22 },
      { y: 0.86, s: [1.15, 0.12, 1.15] as [number, number, number], r: -0.3 },
    ],
    [],
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const p = scrollRef.current.progress;

    if (gridMatRef.current) {
      if (!reducedMotion) {
        gridMatRef.current.uniforms.uTime.value = t;
      }
      gridMatRef.current.uniforms.uPointer.value.x = THREE.MathUtils.damp(
        gridMatRef.current.uniforms.uPointer.value.x,
        pointerRef.current.x,
        2.5,
        delta,
      );
      gridMatRef.current.uniforms.uPointer.value.y = THREE.MathUtils.damp(
        gridMatRef.current.uniforms.uPointer.value.y,
        pointerRef.current.y,
        2.5,
        delta,
      );
    }

    if (!groupRef.current) return;

    const targetX = isMobile ? 0 : THREE.MathUtils.lerp(2.4, -1.8, Math.min(1, p * 1.4));
    const targetY = THREE.MathUtils.lerp(-0.1, 0.35, Math.min(1, p));
    const targetZ = THREE.MathUtils.lerp(-1.2, -3.2, Math.min(1, p));

    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 2.2, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 2.2, delta);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 2.2, delta);

    const rotX = 0.28 + (reducedMotion ? 0 : pointerRef.current.y * 0.22) + p * 0.65;
    const rotY = -0.55 + (reducedMotion ? 0 : pointerRef.current.x * 0.38) + t * (reducedMotion ? 0 : 0.14) + p * 1.4;
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, rotX, 2.2, delta);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, rotY, 2.2, delta);

    if (slabsRef.current && !reducedMotion) {
      slabsRef.current.children.forEach((child, idx) => {
        child.position.y = slabs[idx].y + Math.sin(t * 0.9 + idx * 0.85) * 0.08 + p * (idx - 1.5) * 0.35;
      });
    }
  });

  return (
    <>
      {!isMobile && (
        <mesh position={[0, -2.2, -2.5]} rotation={[-Math.PI / 2.25, 0, 0]}>
          <planeGeometry args={[26, 20, 48, 48]} />
          <shaderMaterial
            ref={gridMatRef}
            vertexShader={GRID_VERTEX}
            fragmentShader={GRID_FRAGMENT}
            uniforms={uniforms}
            transparent
            depthWrite={false}
          />
        </mesh>
      )}

      <group ref={groupRef} scale={isMobile ? 0.65 : 0.92}>
        <Float
          speed={reducedMotion ? 0 : 1.0}
          rotationIntensity={reducedMotion ? 0 : 0.1}
          floatIntensity={reducedMotion ? 0 : 0.28}
        >
          {/* Outer brushed wireframe frame cube */}
          <mesh>
            <boxGeometry args={[2.8, 2.8, 2.8]} />
            <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.14} />
          </mesh>

          {/* Architectural floating titanium-glass monolith slabs */}
          <group ref={slabsRef}>
            {slabs.map((slab, idx) => (
              <group key={idx} position={[0, slab.y, 0]} rotation={[0, slab.r, 0]}>
                <mesh>
                  <boxGeometry args={slab.s} />
                  <meshPhysicalMaterial
                    color="#0f172a"
                    metalness={0.85}
                    roughness={0.18}
                    clearcoat={1}
                    clearcoatRoughness={0.08}
                    reflectivity={0.95}
                    envMapIntensity={1.9}
                  />
                </mesh>
                <mesh scale={[1.01, 1.02, 1.01]}>
                  <boxGeometry args={slab.s} />
                  <meshBasicMaterial
                    color={idx === 2 ? '#34d399' : '#cbd5e1'}
                    wireframe
                    transparent
                    opacity={idx === 2 ? 0.35 : 0.18}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* Vertical central data axis beam */}
          <mesh>
            <cylinderGeometry args={[0.025, 0.025, 2.9, 16]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#10b981"
              emissiveIntensity={1.15}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>

        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 20 : 48}
            scale={[9, 6, 5]}
            size={1.2}
            speed={0.16}
            opacity={0.3}
            color="#cbd5e1"
          />
        )}
      </group>
    </>
  );
}

export function TitaniumLatticeScene({
  scrollRef,
  reducedMotion,
  isMobile,
}: {
  scrollRef: React.MutableRefObject<{ progress: number; y: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const [lost, setLost] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  if (lost) return null;

  return (
    <SceneErrorBoundary fallback={null}>
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-65"
        aria-hidden="true"
      >
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0.4, 7.6], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setLost(true);
              },
              false,
            );
          }}
        >
          <ambientLight intensity={0.28} color="#e2e8f0" />
          <directionalLight position={[5, 6, 4]} intensity={2.2} color="#f8fafc" />
          <directionalLight position={[-6, -2, -3]} intensity={1.1} color="#64748b" />
          <pointLight position={[2.2, 0.5, 2.5]} intensity={1.8} color="#34d399" distance={10} />

          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={2.5} color="#f8fafc" scale={[8, 2, 1]} position={[4, 5, 4]} />
            <Lightformer form="ring" intensity={1.5} color="#34d399" scale={6} position={[-5, 2, -2]} rotation={[0, Math.PI / 2, 0]} />
            <Lightformer form="rect" intensity={1.4} color="#94a3b8" scale={[10, 1.5, 1]} position={[0, -5, 3]} rotation={[Math.PI / 2.2, 0, 0]} />
          </Environment>

          <TitaniumMonolith
            scrollRef={scrollRef}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 45%, transparent 15%, rgba(6,8,13,0.62) 60%, #06080d 95%)',
          }}
        />
      </div>
    </SceneErrorBoundary>
  );
}
