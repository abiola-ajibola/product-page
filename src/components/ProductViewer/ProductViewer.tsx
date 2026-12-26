"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, useAnimations, useProgress } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Product } from "../../data/products";

import styles from "./ProductViewer.module.css";

function useGLTF(url: string) {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
    loader.setDRACOLoader(dracoLoader);
  });
  return useMemo(() => {
    const scene = cloneSkinned(gltf.scene);
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);

    const largestDimension = Math.max(size.x, size.y, size.z);
    const scale = largestDimension > 0 ? 2.8 / largestDimension : 1;
    return { scene, scale, model: gltf };
  }, [gltf]);
}

type GLTFModelProps = {
  url: string;
  isPlaying: boolean;
  onHasAnimationChange: (available: boolean) => void;
};

function GLTFModel({ url, isPlaying, onHasAnimationChange }: GLTFModelProps) {
  const { model, scale, scene } = useGLTF(url);
  const { actions, clips } = useAnimations(model.animations, scene);

  useEffect(() => {
    onHasAnimationChange(clips.length > 0);
  }, [clips.length, onHasAnimationChange]);

  useEffect(() => {
    if (clips.length === 0) return;
    const action = actions[clips[0].name];
    if (isPlaying) action?.play();
    else action?.stop();
  }, [actions, clips, isPlaying]);

  return <primitive object={scene} scale={scale} />;
}

function ProductModel({
  product,
  isPlaying,
  onHasAnimationChange,
}: {
  product: Product;
  isPlaying: boolean;
  onHasAnimationChange: (available: boolean) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  useFrame((state) => {
    if (!group.current || reduceMotion) return;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={group}>
      <Suspense fallback={null}>
        <GLTFModel
          url={product.model}
          isPlaying={isPlaying}
          onHasAnimationChange={onHasAnimationChange}
        />
      </Suspense>
    </group>
  );
}

export function ProductViewer({ product }: { product: Product }) {
  const { active, progress } = useProgress();
  const reduceMotion = useReducedMotion();
  const [hasAnimation, setHasAnimation] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      {active && (
        <div className={styles.loader} role="status" aria-live="polite">
          <span className={styles.ring} aria-hidden="true" />
          <span>{Math.round(progress)}%</span>
        </div>
      )}
      {hasAnimation && (
        <button
          className={styles.animationButton}
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
        >
          <span aria-hidden="true">{isPlaying ? "■" : "▶"}</span>
          {isPlaying ? "Stop animation" : "Play animation"}
        </button>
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
        <ProductModel
          product={product}
          isPlaying={isPlaying}
          onHasAnimationChange={setHasAnimation}
        />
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
