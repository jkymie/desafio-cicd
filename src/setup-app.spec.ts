import { INestApplication, ValidationPipe } from '@nestjs/common';
import { setupApp } from './setup-app';

describe('setupApp', () => {
  it('registra um ValidationPipe global', () => {
    const useGlobalPipes = jest.fn();
    const app = { useGlobalPipes } as unknown as INestApplication;

    setupApp(app);

    expect(useGlobalPipes).toHaveBeenCalledWith(expect.any(ValidationPipe));
  });
});
