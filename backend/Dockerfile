# backend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# Kopiujemy pliki zależności
COPY package*.json ./

# Instalujemy zależności
RUN npm install

# Kopiujemy resztę kodu
COPY . .

# Budujemy aplikację
RUN npm run build

# Uruchamiamy (tryb produkcyjny)
CMD ["npm", "run", "start:prod"]