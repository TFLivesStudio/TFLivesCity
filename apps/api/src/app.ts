import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import type { LogLevel } from '@nestjs/common';
import { AppModule } from './app.module.js';

export async function createApp(logger: LogLevel[] | false = ['error', 'warn', 'log']) {
  return NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), { logger });
}
