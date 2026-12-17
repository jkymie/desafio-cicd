import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { LembretesService } from './lembretes.service';

describe('LembretesService', () => {
  let service: LembretesService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [LembretesService],
    }).compile();

    service = moduleRef.get(LembretesService);
  });

  it('começa sem lembretes', () => {
    expect(service.findAll()).toEqual([]);
  });

  it('cria um lembrete com id e o lista', () => {
    const criado = service.create({ titulo: 'Dentista', data: '2026-01-10' });

    expect(criado).toEqual({
      id: expect.any(String) as string,
      titulo: 'Dentista',
      data: '2026-01-10',
    });
    expect(service.findAll()).toEqual([criado]);
  });

  it('gera ids diferentes para cada lembrete', () => {
    const a = service.create({ titulo: 'A', data: '2026-01-10' });
    const b = service.create({ titulo: 'B', data: '2026-01-11' });

    expect(a.id).not.toBe(b.id);
    expect(service.findAll()).toHaveLength(2);
  });

  it('remove um lembrete existente', () => {
    const criado = service.create({ titulo: 'Dentista', data: '2026-01-10' });

    service.remove(criado.id);

    expect(service.findAll()).toEqual([]);
  });

  it('lança NotFoundException ao remover id inexistente', () => {
    expect(() => service.remove('nao-existe')).toThrow(NotFoundException);
  });
});
