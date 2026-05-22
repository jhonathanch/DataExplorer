FROM node:18-alpine
WORKDIR /app
RUN npm install prom-client
COPY server.js .
EXPOSE 3000
CMD ["node", "server.js"]