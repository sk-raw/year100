FROM node:24-alpine
WORKDIR /app
COPY index.html ./
COPY _server/ ./_server/
USER node
EXPOSE 8090
CMD ["node","_server/server.mjs"]
