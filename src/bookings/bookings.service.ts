
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { bookings, Booking } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { bookingSchema } from './schema/booking.schema.js';

@Injectable()
export class BookingsService {
  findAll(page = 1, limit = 10, room?: string, date?: string) {
    let result = [...bookings];

    if (room) {
      result = result.filter((item) => item.room === room);
    }

    if (date) {
      result = result.filter((item) => item.date === date);
    }

    const total = result.length;
    const totalPages = Math.ceil(total / limit);
    const data = result.slice((page - 1) * limit, page * limit);

    return {
      data,
      meta: { page, limit, total, totalPages },
    };
  }

  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุคำค้น q');
    }

    const result = bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(q.toLowerCase()),
    );

    return { data: result, total: result.length };
  }

  findOne(id: number) {
    const booking = bookings.find((item) => item.id === id);

    if (!booking) {
      throw new NotFoundException('ไม่พบข้อมูลการจอง');
    }

    return booking;
  }

  create(dto: CreateBookingDto) {
    const result = bookingSchema.safeParse(dto);

    if (!result.success) {
      throw new BadRequestException(result.error.issues);
    }

    const newBooking: Booking = {
      id: Math.max(0, ...bookings.map((item) => item.id)) + 1,
      ...result.data,
    };

    bookings.push(newBooking);
    return newBooking;
  }

  update(id: number, dto: UpdateBookingDto) {
    const booking = this.findOne(id);
    const updated = { ...booking, ...dto };

    const result = bookingSchema.safeParse(updated);

    if (!result.success) {
      throw new BadRequestException(result.error.issues);
    }

    Object.assign(booking, result.data);
    return booking;
  }

  remove(id: number) {
    const index = bookings.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException('ไม่พบข้อมูลการจอง');
    }

    const deleted = bookings.splice(index, 1);

    return {
      message: 'ลบข้อมูลการจองสำเร็จ',
      data: deleted[0],
    };
  }
}
