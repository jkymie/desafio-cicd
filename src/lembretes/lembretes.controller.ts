import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { CreateLembreteDto } from './dto/create-lembrete.dto';
import type { Lembrete } from './lembrete.entity';
import { LembretesService } from './lembretes.service';

@Controller('lembretes')
export class LembretesController {
  constructor(private readonly lembretesService: LembretesService) {}

  @Get()
  findAll(): Lembrete[] {
    return this.lembretesService.findAll();
  }

  @Post()
  create(@Body() dto: CreateLembreteDto): Lembrete {
    return this.lembretesService.create(dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    this.lembretesService.remove(id);
  }
}
