# Dockerfile
# Serves the static calculator files using a minimal nginx image.
FROM nginx:alpine

# Copy static site assets into nginx's html directory
COPY index.html /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/
COPY app.js /usr/share/nginx/html/

# Expose port 80 for HTTP
EXPOSE 80

# Run nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
