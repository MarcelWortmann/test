FROM node:22-alpine AS build
WORKDIR /app
COPY ./test-rest-api/package*.json ./test-rest-api/
RUN cd test-rest-api && npm ci
COPY ./libs ./libs
COPY ./test-rest-api ./test-rest-api
RUN cd test-rest-api && npx prisma generate && npm run build

FROM node:22-alpine AS production
RUN apk add --no-cache dumb-init openssl
WORKDIR /app
COPY --from=build /app/test-rest-api/dist ./dist
COPY --from=build /app/test-rest-api/generated ./generated
COPY --from=build /app/test-rest-api/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
EXPOSE 80
CMD ["dumb-init", "node", "dist/src/main.js"]
