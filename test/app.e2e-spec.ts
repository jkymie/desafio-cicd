import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { setupApp } from '../src/setup-app';

describe('API de Lembretes (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    setupApp(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('GET /health', () => {
    it('devolve 200 e status ok', () => {
      return request(app.getHttpServer())
        .get('/health')
        .expect(200)
        .expect({ status: 'ok' });
    });
  });

  describe('GET /version', () => {
    it('devolve o SHA da variável GIT_SHA', () => {
      process.env.GIT_SHA = 'abc1234';
      return request(app.getHttpServer())
        .get('/version')
        .expect(200)
        .expect({ sha: 'abc1234' });
    });
  });

  describe('/lembretes', () => {
    it('GET começa com lista vazia', () => {
      return request(app.getHttpServer())
        .get('/lembretes')
        .expect(200)
        .expect([]);
    });

    it('POST cria e GET lista o lembrete criado', async () => {
      const server = app.getHttpServer();

      const criado = await request(server)
        .post('/lembretes')
        .send({ titulo: 'Pagar conta', data: '2026-03-15' })
        .expect(201);

      expect(criado.body).toMatchObject({
        titulo: 'Pagar conta',
        data: '2026-03-15',
      });

      const lista = await request(server).get('/lembretes').expect(200);
      expect(lista.body).toEqual([criado.body]);
    });

    it.each([
      ['sem título', { data: '2026-03-15' }],
      ['título vazio', { titulo: '', data: '2026-03-15' }],
      [
        'título com 101 caracteres',
        { titulo: 'a'.repeat(101), data: '2026-03-15' },
      ],
      ['sem data', { titulo: 'Teste' }],
      ['data em formato errado', { titulo: 'Teste', data: '15/03/2026' }],
      ['data inexistente', { titulo: 'Teste', data: '2026-02-30' }],
      ['campo desconhecido', { titulo: 'Teste', data: '2026-03-15', extra: 1 }],
    ])('POST devolve 400 com %s', (_caso, body) => {
      return request(app.getHttpServer())
        .post('/lembretes')
        .send(body)
        .expect(400);
    });

    it('POST aceita título com exatamente 100 caracteres', () => {
      return request(app.getHttpServer())
        .post('/lembretes')
        .send({ titulo: 'a'.repeat(100), data: '2026-03-15' })
        .expect(201);
    });

    it('DELETE remove o lembrete e devolve 204', async () => {
      const server = app.getHttpServer();
      const criado = await request(server)
        .post('/lembretes')
        .send({ titulo: 'Apagar', data: '2026-03-15' })
        .expect(201);
      const { id } = criado.body as { id: string };

      await request(server).delete(`/lembretes/${id}`).expect(204);
      await request(server).get('/lembretes').expect(200).expect([]);
    });

    it('DELETE devolve 404 para id inexistente', () => {
      return request(app.getHttpServer())
        .delete('/lembretes/nao-existe')
        .expect(404);
    });
  });
});
