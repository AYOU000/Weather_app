FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# The --host flag binds Vite to 0.0.0.0 so you can view it in your browser
CMD ["npm", "run", "dev", "--", "--host"]
