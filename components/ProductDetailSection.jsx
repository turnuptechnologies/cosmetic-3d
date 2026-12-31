'use client';
import { SafeCanvas as Canvas } from './SafeCanvas';
import Model from '../components/model';
import { useRef } from 'react';
import * as THREE from 'three';
import { motion, useInView } from 'framer-motion';
import { ContactShadows, Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import Image from 'next/image';

function JarModel() {
    const jarRef = useRef();

    return (
        <group ref={jarRef} rotation={[0.2, 0.5, 0]}>
            {/* Jar Body */}
            <mesh position={[0, 0.5, 0]} castShadow>
                <cylinderGeometry args={[1, 1, 2, 32]} />
                <meshStandardMaterial
                    color="#333"
                    metalness={0.3}
                    roughness={0.2}
                />
            </mesh>

            {/* Jar Lid */}
            <mesh position={[0, 1.6, 0]} castShadow>
                <cylinderGeometry args={[1.1, 1.1, 0.2, 32]} />
                <meshStandardMaterial
                    color="#a0c4e4"
                    metalness={0.5}
                    roughness={0.3}
                />
            </mesh>

            {/* Label */}
            <mesh position={[0, 0.5, 1.02]} rotation={[0, 0, 0]}>
                <planeGeometry args={[1.8, 1.2]} />
                <meshBasicMaterial side={THREE.DoubleSide}>
                    <canvasTexture
                        attach="map"
                        args={[256, 256, { format: THREE.RGBAFormat }]}
                        onUpdate={(canvas) => {
                            const ctx = canvas.getContext('2d');
                            ctx.fillStyle = 'transparent';
                            ctx.fillRect(0, 0, 256, 256);
                            ctx.fillStyle = 'white';
                            ctx.font = '20px Arial';
                            ctx.textAlign = 'center';
                            ctx.fillText('QLEAR', 128, 50);
                            ctx.font = '12px Arial';
                            ctx.fillText('SUPER CELL DEEP', 128, 80);
                            ctx.fillText('MOISTURIZING', 128, 100);
                            ctx.fillText('HYDRATION CREAM', 128, 120);
                        }}
                    />
                </meshBasicMaterial>
            </mesh>
        </group>
    );
}

const scrollDown = (e) => {
    e.preventDefault();
    // Get the next section element
    const currentSection = e.target.closest('section');
    const nextSection = currentSection.nextElementSibling;

    if (nextSection) {
        nextSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    } else {
        // If no next section, scroll to bottom
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
};

export function ProductDetailSection({ side, model, content }) {
    const stats = [
        { value: '40%', label: 'Reduction in fine lines' },
        { value: '65%', label: 'Improved skin firmness' },
        { value: '78%', label: 'Enhanced hydration' }
    ];

    return (
        <section className="w-full min-h-[70vh] bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div
                    className={`
    flex flex-col-reverse lg:flex-row 
    gap-12 items-center
    ${side === "left" ? "lg:flex-row-reverse" : ""}
  `}
                >
                    {/* Left Column - Text Content */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#FFFFFF]">{content?.title}</h1>
                            {/* <p className="text-gray-400 mb-6">1.5 FL OZ</p> */}
                            <p className="text-gray-300 text-[14px] font-normal leading-relaxed mb-8">
                                {content?.description}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {content?.tags.map((item, index) => (
                                <span
                                    key={index}
                                    className="text-sm text-gray-300 rounded-lg transition-all duration-300 relative overflow-hidden group inline-block"
                                >
                                    <span className="mr-2 text-[#FFFFFF] text-lg leading-none">•</span>
                                    <span className="relative">
                                        {item}
                                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#e90077] transition-all duration-300 group-hover:w-full"></span>
                                    </span>
                                </span>
                            ))}
                        </div>
                        <p className="text-gray-300 text-[14px] font-normal leading-relaxed mb-8">
                            {content?.statement}
                        </p>
                        {/* <div className="mt-12">
                            <h3 className="text-2xl font-semibold mb-6 text-center lg:text-left">Clinical Study Results</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className="p-6 rounded-lg text-center">
                                        <p className="text-3xl font-bold  mb-2">{stat.value}</p>
                                        <p className="text-sm text-gray-300">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div> */}
                    </div>

                    {/* Right Column - 3D Model */}
                    <motion.div
                        className="w-full lg:w-1/2 h-[400px] lg:h-[600px] relative"
                        initial={{ x: side === 'right' ? 200 : -200, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{
                            type: 'spring',
                            stiffness: 60,
                            damping: 15,
                            duration: 0.5
                        }}
                    >
                        <div className="w-full h-full flex items-center justify-center">
                            <Image
                                src="/images/night-jar.webp"
                                alt="Cosmetic Product"
                                width={300}
                                height={400}
                                className="w-auto h-full object-contain"
                                priority
                            />
                        </div>

                        <button
                            onClick={scrollDown}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 
                   text-white animate-bounce p-3 rounded-full 
                   bg-white/10 hover:bg-white/20 transition-all
                   z-50 cursor-pointer touch-manipulation
                   focus:outline-none focus:ring-2 focus:ring-white/30
                   md:hidden"
                            aria-label="Scroll Down"
                            type="button"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export function ProductDetailSectiontwo({ side, model, content }) {
    const stats = [
        { value: '40%', label: 'Reduction in fine lines' },
        { value: '65%', label: 'Improved skin firmness' },
        { value: '78%', label: 'Enhanced hydration' }
    ];

    return (
        <section className="w-full min-h-[70vh] bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className={`flex flex-col lg:flex-row gap-12 items-center 
                               ${side === "left" ? "flex-col-reverse lg:flex-row-reverse" : ""}`}
                >
                    {/* Left Column - Text Content */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#FFFFFF]">{content?.title}</h1>
                            {/* <p className="text-gray-400 mb-6">1.5 FL OZ</p> */}
                            <p className="text-gray-300 text-[14px] font-normal leading-relaxed mb-8">
                                {content?.description}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {content?.tags.map((item, index) => (
                                <span
                                    key={index}
                                    className="text-sm text-gray-300 rounded-lg transition-all duration-300 relative overflow-hidden group inline-block"
                                >
                                    <span className="mr-2 text-[#FFFFFF] text-lg leading-none">•</span>
                                    <span className="relative">
                                        {item}
                                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#e90077] transition-all duration-300 group-hover:w-full"></span>
                                    </span>
                                </span>
                            ))}
                        </div>
                        <p className="text-gray-300 text-[14px] font-normal leading-relaxed mb-8">
                            {content?.statement}
                        </p>
                        {/* <div className="mt-12">
                            <h3 className="text-2xl font-semibold mb-6 text-center lg:text-left">Clinical Study Results</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className="p-6 rounded-lg text-center">
                                        <p className="text-3xl font-bold  mb-2">{stat.value}</p>
                                        <p className="text-sm text-gray-300">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div> */}
                    </div>

                    {/* Right Column - 3D Model */}
<motion.div
    className="w-full lg:w-1/2 h-[400px] lg:h-[600px] relative"
    initial={{ x: side === 'right' ? 200 : -200, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{
        type: 'spring',
        stiffness: 60,
        damping: 15,
        duration: 0.5
    }}
>
    <div className="w-full h-full flex items-center justify-center">
        <Image 
            src="/images/oral-care-luxury-toothpaste-cosmetic-chemist-lab-2026.webp" 
            alt="Cosmetic Product" 
            width={300}
            height={400}
            className="w-auto h-full object-contain"
            priority
        />
    </div>

    <button
        onClick={scrollDown}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 
                   text-white animate-bounce p-3 rounded-full 
                   bg-white/10 hover:bg-white/20 transition-all
                   z-50 cursor-pointer touch-manipulation
                   focus:outline-none focus:ring-2 focus:ring-white/30
                   md:hidden"
        aria-label="Scroll Down"
        type="button"
    >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
            />
        </svg>
    </button>
</motion.div>
                </div>
            </div>
        </section>
    );
}
