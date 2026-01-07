import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAssetDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number) // Zamienia string na liczbę (przydatne przy formularzach)
  value: number;

  @IsDateString() // Sprawdza czy data jest w formacie ISO (np. 2023-12-01)
  purchaseDate: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
