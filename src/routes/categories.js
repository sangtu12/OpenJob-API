import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { categoryPayloadSchema } from '../validators/index.js';
import * as categories from '../services/categoriesService.js';
import { success } from '../utils/helpers.js';

const router = Router();

router.get('/', async (req, res) => {
  success(res, { data: { categories: await categories.getCategories() } });
});

router.get('/:id', async (req, res) => {
  success(res, { data: await categories.getCategoryById(req.params.id) });
});

router.post('/', auth, validate(categoryPayloadSchema), async (req, res) => {
  const id = await categories.addCategory(req.validated.body);
  success(res, { statusCode: 201, message: 'Category berhasil ditambahkan', data: { id } });
});

router.put('/:id', auth, validate(categoryPayloadSchema), async (req, res) => {
  await categories.updateCategory(req.params.id, req.validated.body);
  success(res, { message: 'Category berhasil diperbarui' });
});

router.delete('/:id', auth, async (req, res) => {
  await categories.deleteCategory(req.params.id);
  success(res, { message: 'Category berhasil dihapus' });
});

export default router;
