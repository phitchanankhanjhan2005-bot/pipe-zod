
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {
  menuSchema,
  updateMenuSchema,
  menusQuerySchema,
  type MenusQueryDto,
} from './schema/menu.schema.js';

@Controller({
  path: 'menus',
  version: '1',
})
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(menusQuerySchema))
    query: MenusQueryDto,
  ) {
    return this.menusService.findAll(
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุคำค้น q');
    }

    return this.menusService.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(menuSchema))
    dto: CreateMenuDto,
  ) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateMenuSchema))
    dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.menusService.remove(id);
  }
}
