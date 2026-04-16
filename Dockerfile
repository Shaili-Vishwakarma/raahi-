# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first (for layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps --omit=dev

# Copy rest of the application
COPY . .

# Expose port 3000 (Beanstalk maps port 80 → this port)
EXPOSE 3000

# Start the app
CMD ["node", "app.js"]
