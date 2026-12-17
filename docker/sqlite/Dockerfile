# syntax=docker/dockerfile:1

FROM python:3.12-alpine

RUN apk add --no-cache sqlite curl \
    && pip install --no-cache-dir sqlite-web \
    && mkdir -p /data \
    && chown -R 33:33 /data

USER 33:33
WORKDIR /data

EXPOSE 8080

CMD ["sqlite_web", "--host", "0.0.0.0", "--port", "8080", "--no-browser", "/data/database.sqlite"]
