export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            fontFamily: {
                display: ['Space Grotesk', 'sans-serif'],
            },
            boxShadow: {
                glow: '0 0 60px rgba(219, 39, 119, 0.18)',
            },
            colors: {
                plum: '#2e0d3a',
                magenta: '#d25bd0',
                neon: '#ff79e6',
            },
        },
    },
    plugins: [],
};