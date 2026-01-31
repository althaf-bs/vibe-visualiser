import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { useThreeScene } from '../hooks/useThreeScene';
import { getInitialProps } from '../utils/animations';

const Asset = ({ data }) => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            // Subtle rotation based on intensity
            const speed = (data.intensity || 5) * 0.002;
            meshRef.current.rotation.x += speed;
            meshRef.current.rotation.y += speed;
        }
    });

    const { args } = getInitialProps(data.type);

    // DEBUG: Log asset type
    console.log(`🎨 Asset rendering. Type: ${data.type}, Pos: ${data.position}`);

    return (
        <Float floatIntensity={data.intensity ? data.intensity / 2 : 2}>
            <mesh ref={meshRef} position={data.position} scale={data.scale}>
                {data.type === 'box' && <boxGeometry args={args} />}
                {data.type === 'sphere' && <sphereGeometry args={args} />}
                {data.type === 'cone' && <coneGeometry args={args} />}
                {data.type === 'torus' && <torusGeometry args={args} />}
                {data.type === 'icosahedron' && <icosahedronGeometry args={args} />}

                {/* Fallback Geometry */}
                {!['box', 'sphere', 'cone', 'torus', 'icosahedron'].includes(data.type) && (
                    <boxGeometry args={[1, 1, 1]} />
                )}

                <meshStandardMaterial
                    color={data.color}
                    emissive={data.color}
                    emissiveIntensity={0.5}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>
        </Float>
    );
};

const SceneContent = () => {
    const { objects, environment } = useThreeScene();

    // Environment color based on vibe
    // This could adjust ambient light or background

    // Environment color based on vibe
    // This could adjust ambient light or background

    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color={environment.vibe === 'nature' ? 'green' : 'blue'} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            {objects.map((obj) => (
                <Asset key={obj.id} data={obj} />
            ))}

            <EffectComposer>
                <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={0.5} />
                <ChromaticAberration offset={[0.0005, 0.0005]} />
            </EffectComposer>
        </>
    );
};

const SpeechVisualizer = () => {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                <SceneContent />
            </Canvas>
        </div>
    );
};

export default SpeechVisualizer;
