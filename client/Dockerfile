#build stage

FROM node:22-alpine As build

WORKDIR /app

COPY  package*.json ./

RUN npm install

COPY . .

RUN npm run build

#production stage

FROM node:22-alpine 

WORKDIR /app

RUN npm i -g serve

COPY  --from=build /app/dist ./dist

EXPOSE 4000

CMD [ "serve","-s","dist","-l","4000" ]