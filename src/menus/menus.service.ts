
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { Menu, menus } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { menuSchema } from './schema/menu.schema.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(category?: string, maxPrice?: number, page = 1, limit = 10) {
    let result = [...this.items];

    if (category) {
      result = result.filter((item) => item.category === category);
    }

    if (maxPrice !== undefined) {
      result = result.filter((item) => item.price <= maxPrice);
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

    return this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.shop.toLowerCase().includes(q),
    );
  }

  findOne(id: number) {
    const menu = this.items.find((item) => item.id === id);

    if (!menu) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    return menu;
  }

  create(dto: CreateMenuDto) {
    const result = menuSchema.safeParse(dto);

    if (!result.success) {
      throw new BadRequestException(result.error.issues);
    }

    const menu: Menu = {
      id: this.nextId++,
      ...result.data,
    };

    this.items.push(menu);
    return menu;
  }

  update(id: number, dto: UpdateMenuDto) {
    const menu = this.findOne(id);
    const updated = { ...menu, ...dto };

    const result = menuSchema.safeParse(updated);

    if (!result.success) {
      throw new BadRequestException(result.error.issues);
    }

    Object.assign(menu, result.data);
    return menu;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    this.items.splice(index, 1);
  }
}
