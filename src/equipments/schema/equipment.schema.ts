
import { z } from 'zod';

const equipmentBaseSchema = z.object({
  name: z.string().trim().min(1).max(120),
  type: z.enum(['camera', 'laptop', 'sensor', 'projector']),
  status: z.enum(['available', 'borrowed', 'repair']),
  pricePerDay: z.number().int().min(0).max(5000),
  year: z.number().int().min(2550).max(2569),
});

export const equipmentSchema = equipmentBaseSchema.refine(
  (data) => data.status !== 'repair' || data.pricePerDay === 0,
  {
    message: 'อุปกรณ์ที่อยู่ระหว่างซ่อมต้องมีราคา 0 บาท',
    path: ['pricePerDay'],
  },
);

export const updateEquipmentSchema = equipmentBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไข',
  });

export const equipmentsQuerySchema = z.object({
  category: z.enum(['camera', 'laptop', 'sensor', 'projector']).optional(),
  status: z.enum(['available', 'borrowed', 'repair']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type EquipmentsQueryDto = z.infer<typeof equipmentsQuerySchema>;
