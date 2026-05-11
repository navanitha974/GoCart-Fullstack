/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'ik.imagekit.io' },
            { protocol: 'https', hostname: '**.apple.com' },
            { protocol: 'https', hostname: '**.samsung.com' },
            { protocol: 'https', hostname: '**.gsmarena.com' },
            { protocol: 'https', hostname: 'placehold.co' },
            // Catch-all: allows any https image source (prevents unconfigured-host errors)
            { protocol: 'https', hostname: '**' },
        ],
    },
};

export default nextConfig;
