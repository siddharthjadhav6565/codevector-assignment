// src/utils/validation.js
const { z } = require("zod");

const productQuerySchema = z.object({
  category: z.string().optional(),
  limit: z.coerce.number().min(1).max(100).default(50),
  snapshot_time: z.string().datetime().optional(),
  cursor_updated_at: z.string().datetime().optional(),
  cursor_id: z.string().optional()
});

module.exports = {
  productQuerySchema
};