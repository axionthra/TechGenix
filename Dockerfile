# Serves the current static HTML site with Nginx on port 80.
# Replace with a Next.js Dockerfile (port 3000) when that build is ready.
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY index.html solutions.html about.html credits.html /usr/share/nginx/html/
COPY logo-mark.png share.jpg share-about.jpg /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80
