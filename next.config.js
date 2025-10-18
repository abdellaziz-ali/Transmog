/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['www.bungie.net', 'bungie.net'],
  },
  env: {
    BUNGIE_API_KEY: process.env.BUNGIE_API_KEY,
    MONGODB_URI: process.env.MONGODB_URI,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  },
}

module.exports = nextConfig
