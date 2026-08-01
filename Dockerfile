# Use a lightweight Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy files
COPY index.html .
COPY server.js .

# Expose port
EXPOSE 8080

# Start server
CMD ["node", "server.js"]