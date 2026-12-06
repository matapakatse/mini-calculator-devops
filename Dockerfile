FROM nginx:1.27-alpine

COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY calculator.js /usr/share/nginx/html/calculator.js

EXPOSE 80
