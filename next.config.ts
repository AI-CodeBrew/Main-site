import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // mem0ai optionally imports AWS Bedrock / sqlite / pg — don't bundle those into routes
  serverExternalPackages: ["mem0ai", "better-sqlite3", "pg"],
  async redirects() {
    return [
      {
        source: "/blogs/shopify-in-pakistan",
        destination:
          "/blogs/shopify-in-pakistan-the-complete-2026-guide-to-launching-ranking-and-scaling-your-online-store",
        permanent: true,
      },
    ];
  },
  // Dev only: let shared tunnel links (VS Code Ports, Cloudflare) load the dev server's scripts.
  allowedDevOrigins: ["*.devtunnels.ms", "*.trycloudflare.com", "*.loca.lt"],
  images: {
    // Prefer modern formats for next/image (homepage + rest of site).
    formats: ["image/avif", "image/webp"],
    // Allow qualities used by homepage platform slides (mobile 72 / desktop 78).
    qualities: [72, 75, 78],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fynktech-website.b-cdn.net",
        port: "",
        pathname: "/**",
      },
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'huggingface.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'langchain.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.pinecone.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'fastapi.tiangolo.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'supabase.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'planetscale.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'vapi.ai',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'elevenlabs.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'rime.ai',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.speechmatics.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.llamaindex.ai',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'weaviate.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'qdrant.tech',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'n8n.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.make.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'tray.io',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'playwright.dev',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pptr.dev',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'robotframework.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.uipath.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ui.shadcn.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'nestjs.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'argo-cd.readthedocs.io',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
