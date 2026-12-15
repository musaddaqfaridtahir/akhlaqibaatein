import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/status-maker',
        destination: '/duain',
        permanent: true,
      },
      {
        source: '/:lang(ur|roman|en)/status-maker',
        destination: '/:lang/duain',
        permanent: true,
      },
      {
        source: '/naat/faaslon-ko-takalluf-hai-hum-se-agar',
        destination: '/naat',
        permanent: true,
      },
      {
        source: '/:lang(ur|roman|en)/naat/faaslon-ko-takalluf-hai-hum-se-agar',
        destination: '/:lang/naat',
        permanent: true,
      },
      {
        source: '/naat/tajdar-e-haram-ae-shahenshah-e-deen',
        destination: '/naat',
        permanent: true,
      },
      {
        source: '/:lang(ur|roman|en)/naat/tajdar-e-haram-ae-shahenshah-e-deen',
        destination: '/:lang/naat',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          source: '/en/:path*',
          destination: '/:path*?lang=en',
        },
        {
          source: '/roman/:path*',
          destination: '/:path*?lang=ro',
        },
      ],
    };
  },
};

export default nextConfig;
