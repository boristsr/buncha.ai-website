FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html style.css site.js /usr/share/nginx/html/
COPY zh/ /usr/share/nginx/html/zh/
COPY assets/ /usr/share/nginx/html/assets/
EXPOSE 80