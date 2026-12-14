
import { z } from 'zod';

const bookingBaseSchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']),
  bookedBy: z.string().trim().min(1).max(80),
  date: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องเป็นรูปแบบ YYYY-MM-DD')
    .refine((value) => {
      const parsed = new Date(`${value}T00:00:00.000Z`);
      return (
        !Number.isNaN(parsed.getTime()) &&
        parsed.toISOString().slice(0, 10) === value
      );
    }, 'date ต้องเป็นวันที่จริง'),
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

export const bookingSchema = bookingBaseSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  {
    message: 'เวลาเริ่มต้นรวมจำนวนชั่วโมงต้องไม่เกิน 20:00',
    path: ['hours'],
  },
);

export const updateBookingSchema = bookingBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไข',
  });

export const bookingsQuerySchema = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']).optional(),
  date: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((value) => {
      const parsed = new Date(`${value}T00:00:00.000Z`);
      return (
        !Number.isNaN(parsed.getTime()) &&
        parsed.toISOString().slice(0, 10) === value
      );
    })
    .optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type BookingsQueryDto = z.infer<typeof bookingsQuerySchema>;
