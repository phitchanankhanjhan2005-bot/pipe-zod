
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { equipmentSchema } from './schema/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(category?: string, status?: string, page = 1, limit = 10) {
    let result = [...this.items];

    if (category) {
      result = result.filter((item) => item.type === category);
    }

    if (status) {
      result = result.filter((item) => item.status === status);
    }

    const total = result.length;
    const start = (page - 1) * limit;

    return {
      data: result.slice(start, start + limit),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  search(keyword: string) {
    const q = keyword.toLowerCase();

    return this.items.filter((item) => item.name.toLowerCase().includes(q));
  }

  findOne(id: number) {
    const equipment = this.items.find((item) => item.id === id);

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return equipment;
  }

  create(dto: CreateEquipmentDto) {
    const result = equipmentSchema.safeParse(dto);

    if (!result.success) {
      throw new BadRequestException(result.error.issues);
    }

    const equipment: Equipment = {
      id: this.nextId++,
      ...result.data,
    };

    this.items.push(equipment);

    return equipment;
  }

  update(id: number, dto: UpdateEquipmentDto) {
    const equipment = this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('กรุณาส่งข้อมูลที่ต้องการแก้ไข');
    }

    const updated = { ...equipment, ...dto };
    const result = equipmentSchema.safeParse(updated);

    if (!result.success) {
      throw new BadRequestException(result.error.issues);
    }

    Object.assign(equipment, result.data);

    return equipment;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    this.items.splice(index, 1);
  }
}
