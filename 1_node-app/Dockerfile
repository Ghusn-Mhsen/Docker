# base Stage
FROM node:22 As base

# Development Stage 
FROM base As development
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm","run","start-dev" ]

# Production Stage
FROM base As production

WORKDIR /app
COPY package.json .
RUN npm install  --only=production
COPY . .
EXPOSE 4000
CMD ["npm","start" ]