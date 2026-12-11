const { z } = require('zod');

const exportZipSchema = z.object({
  query: z.object({}).optional(),
});

module.exports = { exportZipSchema };
