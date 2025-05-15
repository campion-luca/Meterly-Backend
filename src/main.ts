import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permetti richieste cross-origin (opzionale)
  app.enableCors();

  // Prefisso globale per le API (es: http://localhost:3000/api/...)
  app.setGlobalPrefix('api');

  // ✅ Validazione globale con class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // rimuove proprietà non definite nel DTO
      forbidNonWhitelisted: true, // lancia errore se ci sono proprietà non previste
      transform: true, // trasforma automaticamente JSON in oggetti DTO/classi
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Meterly API')
    .setDescription('Documentazione delle API attraverso Swagger')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Avvio applicazione
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();
