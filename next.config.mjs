import withPWAInit from "@ducanh2912/next-pwa";
/** @type {import('next').NextConfig} */

const withPWA = withPWAInit({
    dest: "public",
    disable: process.env.NODE_ENV === 'development',
    register: true,
  });

const nextConfig = withPWA({
    images:{
        domains: ['utfs.io'],
    }
});

export default nextConfig;
