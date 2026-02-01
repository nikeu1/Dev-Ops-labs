# Use a lightweight Node.js base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy application files
COPY package.json server.js ./

# Install dependencies
RUN npm install

# Create a non-root user named 'appuser'
RUN addgroup -g 1001 -S appgroup && \
    adduser -S appuser -u 1001 -G appgroup

# Set ownership of app files to the non-root user
RUN chown -R appuser:appgroup /app

# Switch to the non-root user
USER appuser

# Expose port 3000
EXPOSE 3000

# Run the application
CMD ["npm", "start"]
