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
  @Type(() => Number) // Zamienia string na liczbę
  value: number;

  @IsDateString() // format ISO (np. 2023-12-01)
  purchaseDate: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
