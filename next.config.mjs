/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets phones on the home network run the development server's scripts.
  // It has no effect on the production site.
  allowedDevOrigins: ['192.168.0.*'],
  async redirects() {
    return [
      {
        source: '/work',
        destination: '/about#work',
        permanent: true,
      },
      {
        source: '/field-log',
        destination: '/about#field-log',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/about#contact',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
