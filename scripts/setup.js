#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

console.log('🏛️  Transmog Temple Setup')
console.log('========================\n')

// Check if Node.js version is compatible
const nodeVersion = process.version
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0])

if (majorVersion < 18) {
  console.error('❌ Node.js 18 or higher is required. Current version:', nodeVersion)
  process.exit(1)
}

console.log('✅ Node.js version:', nodeVersion)

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json not found. Please run this script from the project root.')
  process.exit(1)
}

// Install dependencies
console.log('\n📦 Installing dependencies...')
try {
  execSync('npm install', { stdio: 'inherit' })
  console.log('✅ Dependencies installed successfully')
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message)
  process.exit(1)
}

// Create .env.local from example
if (!fs.existsSync('.env.local')) {
  console.log('\n🔧 Creating environment file...')
  try {
    fs.copyFileSync('env.example', '.env.local')
    console.log('✅ Created .env.local from env.example')
    console.log('⚠️  Please update .env.local with your actual values')
  } catch (error) {
    console.error('❌ Failed to create .env.local:', error.message)
  }
} else {
  console.log('✅ .env.local already exists')
}

// Create public directories
console.log('\n📁 Creating public directories...')
const publicDirs = ['uploads', 'icons', 'outfits', 'themes', 'avatars']

publicDirs.forEach(dir => {
  const dirPath = path.join('public', dir)
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
    console.log(`✅ Created ${dirPath}`)
  } else {
    console.log(`✅ ${dirPath} already exists`)
  }
})

// Create .gitignore if it doesn't exist
if (!fs.existsSync('.gitignore')) {
  console.log('\n📝 Creating .gitignore...')
  const gitignoreContent = `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env.local
.env.development.local
.env.test.local
.env.production.local

# Next.js
.next/
out/

# Production build
build/
dist/

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Logs
logs
*.log

# Coverage directory used by tools like istanbul
coverage/

# nyc test coverage
.nyc_output

# Dependency directories
node_modules/

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# parcel-bundler cache (https://parceljs.org/)
.cache
.parcel-cache

# next.js build output
.next

# nuxt.js build output
.nuxt

# vuepress build output
.vuepress/dist

# Serverless directories
.serverless

# FuseBox cache
.fusebox/

# DynamoDB Local files
.dynamodb/

# TernJS port file
.tern-port

# Stores VSCode versions used for testing VSCode extensions
.vscode-test

# Uploads
public/uploads/*
!public/uploads/.gitkeep

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
`
  
  fs.writeFileSync('.gitignore', gitignoreContent)
  console.log('✅ Created .gitignore')
} else {
  console.log('✅ .gitignore already exists')
}

// Create .gitkeep files for upload directories
publicDirs.forEach(dir => {
  const gitkeepPath = path.join('public', dir, '.gitkeep')
  if (!fs.existsSync(gitkeepPath)) {
    fs.writeFileSync(gitkeepPath, '')
  }
})

console.log('\n🎉 Setup complete!')
console.log('\nNext steps:')
console.log('1. Update .env.local with your Bungie API key and MongoDB URI')
console.log('2. Start the development server: npm run dev')
console.log('3. Open http://localhost:3000 in your browser')
console.log('\nFor more information, see README.md')
