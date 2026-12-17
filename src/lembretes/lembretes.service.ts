import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateLembreteDto } from './dto/create-lembrete.dto';
import type { Lembrete } from './lembrete.entity';

@Injectable()
export class LembretesService {
  // Dados em memória: somem quando a aplicação reinicia.
  private readonly lembretes = new Map<string, Lembrete>();

  findAll(): Lembrete[] {
    return [...this.lembretes.values()];
  }

  create(dto: CreateLembreteDto): Lembrete {
    const lembrete: Lembrete = {
      id: randomUUID(),
      titulo: dto.titulo,
      data: dto.data,
    };
    this.lembretes.set(lembrete.id, lembrete);
    return lembrete;
  }

  remove(id: string): void {
    if (!this.lembretes.delete(id)) {
      throw new NotFoundException(`Lembrete ${id} não encontrado`);
    }
  }
}
