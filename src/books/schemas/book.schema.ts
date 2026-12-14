import { z } from 'zod';
export const BookCategorySchema = z.enum([
  'hardware',
  'system',
  'programming',
  'database',
  'network',
  'security',
  'ai',
]);
export const CreateBookSchema = z.object({
  title: z.string().trim().min(1, 'à¸•à¹‰à¸­à¸‡à¸£à¸°à¸šà¸¸à¸Šà¸·à¹ˆà¸­à¸«à¸™à¸±à¸‡à¸ªà¸·à¸­').max(150),
  author: z.string().trim().min(1, 'à¸•à¹‰à¸­à¸‡à¸£à¸°à¸šà¸¸à¸Šà¸·à¹ˆà¸­à¸œà¸¹à¹‰à¹à¸•à¹ˆà¸‡').max(100),
  category: BookCategorySchema,
  price: z
    .number()
    .int('à¸£à¸²à¸„à¸²à¸•à¹‰à¸­à¸‡à¹€à¸›à¹‡à¸™à¸ˆà¸³à¸™à¸§à¸™à¹€à¸•à¹‡à¸¡')
    .min(0, 'à¸£à¸²à¸„à¸²à¸•à¹‰à¸­à¸‡à¹„à¸¡à¹ˆà¸•à¸´à¸”à¸¥à¸š')
    .max(10000),
  year: z.number().int().min(2500).max(2600),
  isbn: z.string().trim().min(1),
  stock: z.number().int().min(0),
});
export const UpdateBookSchema = CreateBookSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'à¸•à¹‰à¸­à¸‡à¸£à¸°à¸šà¸¸à¸‚à¹‰à¸­à¸¡à¸¹à¸¥à¸—à¸µà¹ˆà¸•à¹‰à¸­à¸‡à¸à¸²à¸£à¹à¸à¹‰à¹„à¸‚à¸­à¸¢à¹ˆà¸²à¸‡à¸™à¹‰à¸­à¸¢ 1 à¹€à¸‚à¸•à¸‚à¹‰à¸­à¸¡à¸¹à¸¥',
  });
export const QueryBooksSchema = z.object({
  category: BookCategorySchema.optional(),
  page: z.coerce
    .number()
    .int('page à¸•à¹‰à¸­à¸‡à¹€à¸›à¹‡à¸™à¸ˆà¸³à¸™à¸§à¸™à¹€à¸•à¹‡à¸¡')
    .min(1, 'page à¸•à¹‰à¸­à¸‡à¹€à¸›à¹‡à¸™à¸ˆà¸³à¸™à¸§à¸™à¹€à¸•à¹‡à¸¡à¸•à¸±à¹‰à¸‡à¹à¸•à¹ˆ 1 à¸‚à¸¶à¹‰à¸™à¹„à¸›')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit à¸•à¹‰à¸­à¸‡à¹€à¸›à¹‡à¸™à¸ˆà¸³à¸™à¸§à¸™à¹€à¸•à¹‡à¸¡')
    .min(1, 'limit à¸•à¹‰à¸­à¸‡à¹€à¸›à¹‡à¸™à¸ˆà¸³à¸™à¸§à¸™à¹€à¸•à¹‡à¸¡à¸•à¸±à¹‰à¸‡à¹à¸•à¹ˆ 1 à¸‚à¸¶à¹‰à¸™à¹„à¸›')
    .max(50, 'limit à¸•à¹‰à¸­à¸‡à¹€à¸›à¹‡à¸™à¸ˆà¸³à¸™à¸§à¸™à¹€à¸•à¹‡à¸¡à¸£à¸°à¸«à¸§à¹ˆà¸²à¸‡ 1 à¸–à¸¶à¸‡ 50')
    .default(10),
});
export const SearchBooksSchema = z.object({
  q: z
    .string({ error: 'à¸•à¹‰à¸­à¸‡à¸£à¸°à¸šà¸¸à¸„à¸³à¸„à¹‰à¸™ q à¹ƒà¸™ Query String' })
    .trim()
    .min(1, 'à¸•à¹‰à¸­à¸‡à¸£à¸°à¸šà¸¸à¸„à¸³à¸„à¹‰à¸™ q à¹ƒà¸™ Query String'),
});
export type CreateBookDto = z.infer<typeof CreateBookSchema>;
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>;
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>;
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>;

