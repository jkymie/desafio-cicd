import { INestApplication, ValidationPipe } from '@nestjs/common';

/**
 * Configuração compartilhada entre o main.ts e os testes e2e,
 * para que os testes rodem com exatamente as mesmas regras da produção.
 */
export function setupApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos que não estão no DTO
      forbidNonWhitelisted: true, // campo desconhecido devolve 400
      transform: true,
    }),
  );
}
