import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { companyPayloadSchema } from '../validators/index.js';
import * as companies from '../services/companiesService.js';
import { success } from '../utils/helpers.js';

const router = Router();

router.get('/', async (req, res) => {
  success(res, { data: { companies: await companies.getCompanies() } });
});

router.get('/:id', async (req, res) => {
  success(res, { data: await companies.getCompanyById(req.params.id) });
});

router.post('/', auth, validate(companyPayloadSchema), async (req, res) => {
  const id = await companies.addCompany(req.validated.body);
  success(res, { statusCode: 201, message: 'Company berhasil ditambahkan', data: { id } });
});

router.put('/:id', auth, validate(companyPayloadSchema), async (req, res) => {
  await companies.updateCompany(req.params.id, req.validated.body);
  success(res, { message: 'Company berhasil diperbarui' });
});

router.delete('/:id', auth, async (req, res) => {
  await companies.deleteCompany(req.params.id);
  success(res, { message: 'Company berhasil dihapus' });
});

export default router;
