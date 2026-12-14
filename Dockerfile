FROM node:26.15.0-bookworm-slim

WORKDIR /app
ENV BROWSER=none
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--strictPort"]
