import React, { useRef, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface MagneticTextProps {
    children: React.ReactNode;
    threshold?: number; // Distance at which effect starts
    strength?: number;  // How strong the repel is
    className?: string; // Allow custom classes
}

export const MagneticText: React.FC<MagneticTextProps> = ({
    children,
    threshold = 200,
    strength = 0.5,
    className = ""
}) => {
    const ref = useRef<HTMLDivElement>(null);

    // Motion values for X and Y position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring physics for smooth movement and return
    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!ref.current) return;

            const rect = ref.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const dx = e.clientX - centerX;
            const dy = e.clientY - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < threshold) {
                // Calculate repel force (inversely proportional to distance)
                // The closer the mouse, the stronger the push away (negative vector)
                const force = (threshold - distance) / threshold;

                // Repel vector: Push in opposite direction of mouse
                const moveX = -(dx * force * strength);
                const moveY = -(dy * force * strength);

                x.set(moveX);
                y.set(moveY);
            } else {
                // Return to center
                x.set(0);
                y.set(0);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [threshold, strength, x, y]);

    return (
        <motion.div
            ref={ref}
            style={{ x: springX, y: springY, display: 'inline-block' }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
