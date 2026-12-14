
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

import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  equipmentSchema,
  updateEquipmentSchema,
  equipmentsQuerySchema,
  type EquipmentsQueryDto,
} from './schema/equipment.schema.js';

@Controller({
  path: 'equipments',
  version: '1',
})
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(equipmentsQuerySchema))
    query: EquipmentsQueryDto,
  ) {
    return this.equipmentsService.findAll(
      query.category,
      query.status,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุคำค้น q');
    }

    return this.equipmentsService.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(equipmentSchema))
    dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateEquipmentSchema))
    dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.equipmentsService.remove(id);
  }
}
