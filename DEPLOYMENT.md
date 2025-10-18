# Deployment Guide

This guide will help you deploy Transmog Temple to various platforms.

## Prerequisites

- Node.js 18 or higher
- MongoDB database (MongoDB Atlas recommended for production)
- Bungie API key
- Domain name (optional but recommended)

## Environment Variables

Create a `.env.production` file with the following variables:

```env
# Bungie API Configuration
BUNGIE_API_KEY=your_production_bungie_api_key
BUNGIE_CLIENT_ID=your_bungie_client_id
BUNGIE_CLIENT_SECRET=your_bungie_client_secret

# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/transmog-temple

# NextAuth Configuration
NEXTAUTH_SECRET=your_production_nextauth_secret
NEXTAUTH_URL=https://yourdomain.com

# File Upload Configuration
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=5242880

# Redis Configuration (optional)
REDIS_URL=redis://your-redis-url:6379
```

## Vercel Deployment (Recommended)

1. **Connect your repository to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js

2. **Configure environment variables**
   - In your Vercel dashboard, go to Settings > Environment Variables
   - Add all the variables from your `.env.production` file

3. **Deploy**
   - Vercel will automatically deploy on every push to main
   - Your app will be available at `https://your-project.vercel.app`

## Netlify Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `.next` folder
   - Or connect your GitHub repository

3. **Configure environment variables**
   - In Netlify dashboard, go to Site settings > Environment variables
   - Add all required variables

## Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app

   COPY package*.json ./
   RUN npm ci --only=production

   COPY . .
   RUN npm run build

   EXPOSE 3000

   CMD ["npm", "start"]
   ```

2. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - MONGODB_URI=mongodb://mongo:27017/transmog-temple
         - BUNGIE_API_KEY=your_api_key
         - NEXTAUTH_SECRET=your_secret
         - NEXTAUTH_URL=http://localhost:3000
       depends_on:
         - mongo
     
     mongo:
       image: mongo:latest
       ports:
         - "27017:27017"
       volumes:
         - mongo_data:/data/db

   volumes:
     mongo_data:
   ```

3. **Deploy**
   ```bash
   docker-compose up -d
   ```

## AWS Deployment

### Using AWS Amplify

1. **Connect repository**
   - Go to AWS Amplify console
   - Connect your GitHub repository
   - Select the main branch

2. **Configure build settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
         - .next/cache/**/*
   ```

3. **Set environment variables**
   - Add all required environment variables in Amplify console

### Using EC2

1. **Launch EC2 instance**
   - Choose Ubuntu 20.04 LTS
   - Configure security groups (ports 22, 80, 443, 3000)

2. **Install dependencies**
   ```bash
   sudo apt update
   sudo apt install nodejs npm nginx
   ```

3. **Deploy application**
   ```bash
   git clone your-repository
   cd transmog-temple
   npm install
   npm run build
   ```

4. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Start application**
   ```bash
   npm start
   ```

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create cluster**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com)
   - Create a new cluster
   - Choose your preferred region

2. **Configure access**
   - Create database user
   - Whitelist your IP addresses
   - Get connection string

3. **Update environment variables**
   - Use the connection string in `MONGODB_URI`

### Self-hosted MongoDB

1. **Install MongoDB**
   ```bash
   # Ubuntu/Debian
   sudo apt install mongodb

   # macOS
   brew install mongodb-community
   ```

2. **Start MongoDB**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

## SSL/HTTPS Setup

### Using Let's Encrypt (Nginx)

1. **Install Certbot**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   ```

2. **Obtain certificate**
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

3. **Auto-renewal**
   ```bash
   sudo crontab -e
   # Add: 0 12 * * * /usr/bin/certbot renew --quiet
   ```

## Performance Optimization

### CDN Setup

1. **Cloudflare**
   - Add your domain to Cloudflare
   - Enable caching and minification
   - Configure page rules for API routes

2. **AWS CloudFront**
   - Create CloudFront distribution
   - Point to your application origin
   - Configure caching behaviors

### Image Optimization

1. **Next.js Image Optimization**
   - Already configured in `next.config.js`
   - Images are automatically optimized

2. **External Image Storage**
   - Consider using AWS S3 or Cloudinary
   - Update image URLs in your components

## Monitoring

### Application Monitoring

1. **Vercel Analytics**
   - Built-in analytics for Vercel deployments
   - Monitor performance and usage

2. **Sentry**
   - Error tracking and performance monitoring
   - Add to your application

### Database Monitoring

1. **MongoDB Atlas Monitoring**
   - Built-in monitoring for Atlas clusters
   - Performance insights and alerts

2. **MongoDB Compass**
   - GUI for database management
   - Query optimization and analysis

## Security Checklist

- [ ] Environment variables are secure
- [ ] HTTPS is enabled
- [ ] Database access is restricted
- [ ] API rate limiting is configured
- [ ] Input validation is implemented
- [ ] CORS is properly configured
- [ ] Security headers are set
- [ ] Regular security updates

## Troubleshooting

### Common Issues

1. **Build failures**
   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **Database connection issues**
   - Verify MongoDB URI format
   - Check network connectivity
   - Verify database credentials

3. **API errors**
   - Check Bungie API key validity
   - Verify API rate limits
   - Check CORS configuration

### Logs

1. **Application logs**
   - Check deployment platform logs
   - Monitor error rates and performance

2. **Database logs**
   - Monitor query performance
   - Check for connection issues

## Support

For deployment issues:
- Check the [README.md](README.md) for setup instructions
- Review the [troubleshooting section](#troubleshooting)
- Open an issue on GitHub
- Contact support at support@transmogtemple.com
