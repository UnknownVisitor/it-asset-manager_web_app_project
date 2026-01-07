import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
import { Asset } from './entities/asset.entity';

@Injectable()
export class AssetsService {
  constructor(
    @InjectRepository(Asset)
    private assetRepository: Repository<Asset>,
  ) {}

  // Tworzenie
  create(createAssetDto: CreateAssetDto) {
    const asset = this.assetRepository.create(createAssetDto);
    return this.assetRepository.save(asset);
  }

  // Pobieranie z paginacją (wymóg na 4.0)
  async findAll(limit: number = 20, offset: number = 0) {
    const [items, total] = await this.assetRepository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' }, // Najnowsze na górze
    });

    return {
      data: items,
      meta: { total, limit, offset },
    };
  }

  // Pobieranie jednego
  async findOne(id: string) {
    const asset = await this.assetRepository.findOneBy({ id });
    if (!asset) throw new NotFoundException(`Asset with ID ${id} not found`);
    return asset;
  }

  // Aktualizacja
  async update(id: string, updateAssetDto: UpdateAssetDto) {
    const asset = await this.findOne(id); // Sprawdzamy czy istnieje
    const updated = this.assetRepository.merge(asset, updateAssetDto);
    return this.assetRepository.save(updated);
  }

  // Usuwanie
  async remove(id: string) {
    const result = await this.assetRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Asset with ID ${id} not found`);
    return { message: 'Deleted successfully' };
  }
}
