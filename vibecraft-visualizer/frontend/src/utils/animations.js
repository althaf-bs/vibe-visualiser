import { MAX_OBJECTS } from './constants';

export const getInitialProps = (type) => {
    switch (type) {
        case 'box': return { args: [1, 1, 1] };
        case 'sphere': return { args: [0.7, 32, 32] };
        case 'cone': return { args: [0.7, 1.5, 32] };
        case 'torus': return { args: [0.6, 0.2, 16, 100] };
        case 'icosahedron': return { args: [0.8, 0] };
        default: return { args: [1, 1, 1] };
    }
};

// Animation variants for Framer Motion 3D or Spring
export const fadeAnimation = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
    transition: { duration: 0.5, ease: 'easeOut' }
};
