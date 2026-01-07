import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';

@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Post()
  create(@Body() createAssetDto: CreateAssetDto) {
    // Tu była zmiana - teraz wywołujemy serwis!
    return this.assetsService.create(createAssetDto);
  }

  @Get()
  findAll(@Query('limit') limit?: string, @Query('offset') offset?: string) {
    // Jeśli limit istnieje ? zamień na liczbę : w przeciwnym razie użyj 20
    const limitNum = limit ? +limit : 20;
    // Jeśli offset istnieje ? zamień na liczbę : w przeciwnym razie użyj 0
    const offsetNum = offset ? +offset : 0;

    return this.assetsService.findAll(limitNum, offsetNum);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assetsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAssetDto: UpdateAssetDto) {
    return this.assetsService.update(id, updateAssetDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assetsService.remove(id);
  }
}
