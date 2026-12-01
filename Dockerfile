# The site is built beforehand (npm run build, see .github/workflows/build.yml),
# so R2 credentials never enter the image or its build context.
FROM nginx/nginx-unprivileged:1.31.10-alpine3.24-slim

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist /usr/share/nginx/html

EXPOSE 8080
