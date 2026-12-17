import {
  IsISO8601,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateLembreteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  titulo!: string;

  // Matches garante o formato AAAA-MM-DD;
  // IsISO8601 strict garante que a data existe (rejeita 2025-02-30).
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'data deve estar no formato AAAA-MM-DD',
  })
  @IsISO8601({ strict: true })
  data!: string;
}
