FROM ruby:3.4

WORKDIR /app

RUN apt update
RUN apt --assume-yes install nodejs

