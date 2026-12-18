import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Scene3D() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return undefined;
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            52,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        camera.position.set(0, 0, 10);

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight, false);

        const disposables = [];

        // Main 3D Geometric Cluster
        const heroCluster = new THREE.Group();
        heroCluster.position.set(3.4, 0.2, -2);
        scene.add(heroCluster);

        const outerGeo = new THREE.IcosahedronGeometry(2.15, 1);
        const outerMat = new THREE.MeshBasicMaterial({
            color: 0x00d9ff,
            wireframe: true,
            transparent: true,
            opacity: 0.22,
        });
        const outerMesh = new THREE.Mesh(outerGeo, outerMat);
        heroCluster.add(outerMesh);
        disposables.push(outerGeo, outerMat);

        const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
        const innerMat = new THREE.MeshBasicMaterial({
            color: 0x8a63ff,
            wireframe: true,
            transparent: true,
            opacity: 0.34,
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        heroCluster.add(innerMesh);
        disposables.push(innerGeo, innerMat);

        const ringGeo = new THREE.TorusGeometry(3.05, 0.022, 12, 96);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0x00d9ff,
            transparent: true,
            opacity: 0.28,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.6;
        ringMesh.rotation.y = 0.4;
        heroCluster.add(ringMesh);
        disposables.push(ringGeo, ringMat);

        const ringTwoGeo = new THREE.TorusGeometry(2.55, 0.018, 12, 84);
        const ringTwoMat = new THREE.MeshBasicMaterial({
            color: 0x8a63ff,
            transparent: true,
            opacity: 0.25,
        });
        const ringTwoMesh = new THREE.Mesh(ringTwoGeo, ringTwoMat);
        ringTwoMesh.rotation.x = -Math.PI / 3;
        ringTwoMesh.rotation.z = 0.6;
        heroCluster.add(ringTwoMesh);
        disposables.push(ringTwoGeo, ringTwoMat);

        // Secondary Floating 3D Polyhedrons across Depth
        const floatingShapes = [];
        const shapeSpecs = [
            { pos: [-5.5, 2.6, -4.5], size: 0.65, color: 0x8a63ff, speed: 0.45 },
            { pos: [-4.2, -3.1, -6.0], size: 0.85, color: 0x00d9ff, speed: 0.32 },
            { pos: [5.4, -3.4, -5.5], size: 0.55, color: 0x00d9ff, speed: 0.5 },
            { pos: [0.5, 3.6, -8.5], size: 0.9, color: 0x8a63ff, speed: 0.25 },
        ];

        shapeSpecs.forEach((spec, idx) => {
            const geo = idx % 2 === 0
                ? new THREE.OctahedronGeometry(spec.size, 0)
                : new THREE.TetrahedronGeometry(spec.size, 0);
            const mat = new THREE.MeshBasicMaterial({
                color: spec.color,
                wireframe: true,
                transparent: true,
                opacity: 0.22,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(...spec.pos);
            mesh.userData = { baseY: spec.pos[1], speed: spec.speed, phase: idx * 1.4 };
            scene.add(mesh);
            floatingShapes.push(mesh);
            disposables.push(geo, mat);
        });

        // 3D Particle Starfield
        const particleCount = 320;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const palette = [
            new THREE.Color(0x00d9ff),
            new THREE.Color(0x8a63ff),
            new THREE.Color(0xbce8ff),
        ];

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 32;
            positions[i3 + 1] = (Math.random() - 0.5) * 22;
            positions[i3 + 2] = -Math.random() * 18 + 2;

            const c = palette[i % palette.length];
            colors[i3] = c.r;
            colors[i3 + 1] = c.g;
            colors[i3 + 2] = c.b;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMat = new THREE.PointsMaterial({
            size: 0.085,
            vertexColors: true,
            transparent: true,
            opacity: 0.72,
            depthWrite: false,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);
        disposables.push(particleGeo, particleMat);

        // Pointer & Scroll State
        const targetPointer = { x: 0, y: 0 };
        const currentPointer = { x: 0, y: 0 };
        let scrollRatio = 0;

        const updateClusterLayout = () => {
            const isNarrow = window.innerWidth <= 900;
            heroCluster.position.x = isNarrow ? 0 : 3.4;
            heroCluster.position.y = isNarrow ? 1.5 : 0.2;
            heroCluster.scale.setScalar(isNarrow ? 0.72 : 1);
        };
        updateClusterLayout();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(window.innerWidth, window.innerHeight, false);
            updateClusterLayout();
        };

        const handlePointerMove = (event) => {
            targetPointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
            targetPointer.y = -(event.clientY / window.innerHeight - 0.5) * 2;
        };

        const handleScroll = () => {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            scrollRatio = window.scrollY / maxScroll;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        if (prefersReducedMotion) {
            renderer.render(scene, camera);
            return () => {
                window.removeEventListener('resize', handleResize);
                window.removeEventListener('pointermove', handlePointerMove);
                window.removeEventListener('scroll', handleScroll);
                disposables.forEach((item) => item.dispose());
                renderer.dispose();
            };
        }

        let rafId = 0;
        const clock = new THREE.Clock();

        const animate = () => {
            const elapsed = clock.getElapsedTime();

            currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
            currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

            // Camera parallax & scroll travel
            camera.position.x = currentPointer.x * 0.85;
            camera.position.y = currentPointer.y * 0.55 - scrollRatio * 1.6;
            camera.position.z = 10 - scrollRatio * 2.2;
            camera.lookAt(0, -scrollRatio * 1.2, -2);

            // Rotate main 3D cluster
            outerMesh.rotation.y = elapsed * 0.22 + scrollRatio * 2.5 + currentPointer.x * 0.35;
            outerMesh.rotation.x = elapsed * 0.14 + currentPointer.y * 0.25;
            innerMesh.rotation.y = -elapsed * 0.38;
            innerMesh.rotation.z = elapsed * 0.26;
            ringMesh.rotation.z = elapsed * 0.35;
            ringTwoMesh.rotation.y = -elapsed * 0.42;

            // Float secondary 3D shapes
            floatingShapes.forEach((mesh) => {
                const { baseY, speed, phase } = mesh.userData;
                mesh.rotation.x = elapsed * speed;
                mesh.rotation.y = elapsed * (speed * 1.2);
                mesh.position.y = baseY + Math.sin(elapsed * 0.9 + phase) * 0.35;
            });

            // Gently drift 3D particle field
            particles.rotation.y = elapsed * 0.035 + currentPointer.x * 0.08;
            particles.rotation.x = elapsed * 0.015 + currentPointer.y * 0.05;

            renderer.render(scene, camera);
            rafId = window.requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('scroll', handleScroll);
            disposables.forEach((item) => item.dispose());
            renderer.dispose();
        };
    }, []);

    return <canvas ref={canvasRef} className="scene-3d-canvas" aria-hidden="true" />;
}
