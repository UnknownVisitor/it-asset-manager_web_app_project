# frontend/Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Odsłaniamy port Vite
EXPOSE 5173

# WAŻNE: --host jest konieczny, żeby kontener był widoczny z zewnątrz
CMD ["npm", "run", "dev", "--", "--host"]