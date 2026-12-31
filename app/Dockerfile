FROM public.ecr.aws/docker/library/node:24-slim
WORKDIR /app
COPY package.json index.test.js ./
RUN npm install --no-audit --no-fund
CMD ["npm","test"]
