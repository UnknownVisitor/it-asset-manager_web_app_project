import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Włączamy walidację globalnie
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // Włączamy CORS (żeby Frontend mógł się łączyć w przyszłości)
  app.enableCors();

  await app.listen(3000);
}
bootstrap();
