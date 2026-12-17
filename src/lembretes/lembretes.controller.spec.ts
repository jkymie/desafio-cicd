import { Test } from '@nestjs/testing';
import { LembretesController } from './lembretes.controller';
import { LembretesService } from './lembretes.service';

describe('LembretesController', () => {
  let controller: LembretesController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [LembretesController],
      providers: [LembretesService],
    }).compile();

    controller = moduleRef.get(LembretesController);
  });

  it('cria, lista e remove lembretes pelo service', () => {
    const criado = controller.create({ titulo: 'Reunião', data: '2026-02-01' });
    expect(controller.findAll()).toEqual([criado]);

    controller.remove(criado.id);
    expect(controller.findAll()).toEqual([]);
  });
});
