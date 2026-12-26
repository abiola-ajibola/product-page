"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, useProgress } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

import type { Product } from "../../data/products";
import styles from "./ProductViewer.module.css";

function scaleFactor(largestDimension: number) {
  if (largestDimension < 0.5) return 10;
  if (largestDimension > 1.2) return 2;
  return 2.8;
}

function GltfModel({ url }: { url: string }) {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
    loader.setDRACOLoader(dracoLoader);
  });
  const prepared = useMemo(() => {
    const scene = gltf.scene.clone(true);
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);

    const largestDimension = Math.max(size.x, size.y, size.z);
    const scale =
      largestDimension > 0
        ? scaleFactor(largestDimension) / largestDimension
        : 1;
    return { scene, scale };
  }, [gltf]);

  return <primitive object={prepared.scene} scale={prepared.scale} />;
}

function ProductModel({ product }: { product: Product }) {
  const group = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  useFrame((state) => {
    if (!group.current || reduceMotion) return;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={group}>
      <Suspense fallback={null}>
        <GltfModel url={product.model} />
      </Suspense>
    </group>
  );
}

export function ProductViewer({ product }: { product: Product }) {
  const { active, progress } = useProgress();
  const reduceMotion = useReducedMotion();

  return (
    <>
      {active && (
        <div className={styles.loader} role="status" aria-live="polite">
          <span className={styles.ring} aria-hidden="true" />
          <span>{Math.round(progress)}%</span>
        </div>
      )}
      <Canvas
        shadows
        camera={
          product.cameraProps
            ? product.cameraProps
            : { position: [5, 0.25, 5.2], fov: 38 }
        }
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[4, 6, 5]} intensity={2.4} castShadow />
        <directionalLight
          position={[-4, 1, 3]}
          intensity={0.8}
          color="#dcecff"
        />
        <ProductModel product={product} />
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping={!reduceMotion}
          dampingFactor={0.06}
          minDistance={3.5}
          maxDistance={8}
        />
      </Canvas>
    </>
  );
}
