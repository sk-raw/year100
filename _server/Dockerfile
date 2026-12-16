FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node index.html ./
COPY --chown=node:node _server/server.mjs _server/consent.js _server/viewer.html ./_server/
USER node
EXPOSE 8090
CMD ["node","_server/server.mjs"]
