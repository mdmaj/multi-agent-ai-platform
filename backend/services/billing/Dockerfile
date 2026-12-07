FROM node:22-alpine


WORKDIR /app

COPY package*.json ./
RUN npm install

COPY ./services/billing/package*.json ./services/billing/
RUN cd services/billing && \
    npm install --no-audit --no-fund --fetch-retries=5 --fetch-timeout=300000

COPY services/billing ./services/billing
COPY shared ./shared

WORKDIR /app/services/billing

EXPOSE 8004

CMD [ "npm", "start" ]