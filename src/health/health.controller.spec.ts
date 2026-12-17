import { HealthController } from './health.controller';

describe('HealthController', () => {
  const controller = new HealthController();
  const shaOriginal = process.env.GIT_SHA;

  afterEach(() => {
    if (shaOriginal === undefined) delete process.env.GIT_SHA;
    else process.env.GIT_SHA = shaOriginal;
  });

  it('health devolve status ok', () => {
    // QUEBRADO DE PROPÓSITO (etapa 3): a API devolve 'ok', não 'quebrado'.
    expect(controller.health()).toEqual({ status: 'quebrado' });
  });

  it('version devolve o GIT_SHA do ambiente', () => {
    process.env.GIT_SHA = 'abc1234';
    expect(controller.version()).toEqual({ sha: 'abc1234' });
  });

  it('version devolve "unknown" quando GIT_SHA não está definido', () => {
    delete process.env.GIT_SHA;
    expect(controller.version()).toEqual({ sha: 'unknown' });
  });
});
