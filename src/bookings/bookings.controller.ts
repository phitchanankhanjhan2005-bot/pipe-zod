
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';

import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

import {
  bookingSchema,
  updateBookingSchema,
  bookingsQuerySchema,
  type BookingsQueryDto,
} from './schema/booking.schema.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(bookingsQuerySchema))
    query: BookingsQueryDto,
  ) {
    return this.bookingsService.findAll(
      query.page,
      query.limit,
      query.room,
      query.date,
    );
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.bookingsService.search(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(bookingSchema))
    dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateBookingSchema))
    dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.remove(id);
  }
}
