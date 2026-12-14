
import { z } from 'zod';

const menuBaseSchema = z.object({
  name: z.string().trim().min(1).max(120),
  shop: z.string().trim().min(1).max(60),
  category: z.enum(['rice', 'noodle', 'drink', 'dessert']),
  price: z.number().int().min(10).max(500),
  spicyLevel: z.number().int().min(0).max(5),
});

export const menuSchema = menuBaseSchema.refine(
  (data) =>
    !['drink', 'dessert'].includes(data.category) ||
    data.spicyLevel === 0,
  {
    message: 'เครื่องดื่มและของหวานต้องมี spicyLevel เท่ากับ 0',
    path: ['spicyLevel'],
  },
);

export const updateMenuSchema = menuBaseSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'กรุณาระบุข้อมูลที่ต้องการแก้ไข',
  });

export const menusQuerySchema = z.object({
  category: z.enum(['rice', 'noodle', 'drink', 'dessert']).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type MenusQueryDto = z.infer<typeof menusQuerySchema>;
