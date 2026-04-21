FROM node:22-alpine AS build
ARG CONFIGURATION=production
WORKDIR /app
COPY ./test-frontend/package*.json ./test-frontend/
RUN cd test-frontend && npm ci
COPY ./libs ./libs
COPY ./test-frontend ./test-frontend
RUN cd test-frontend && npx ng build -c $c

FROM nginx:alpine
RUN rm /etc/nginx/conf.d/default.conf && rm /etc/nginx/nginx.conf
COPY ./test-frontend/nginx/nginx.conf /etc/nginx/nginx.conf
COPY ./test-frontend/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/test-frontend/dist/test-frontend/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
