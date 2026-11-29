import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { jobPayloadSchema, jobSearchQuerySchema } from '../validators/index.js';
import * as jobs from '../services/jobsService.js';
import * as bookmarks from '../services/bookmarksService.js';
import { success } from '../utils/helpers.js';

const router = Router();

router.get('/', validate(jobSearchQuerySchema, 'query'), async (req, res) => {
  success(res, { data: { jobs: await jobs.getJobs(req.validated.query) } });
});

// Rute statis/spesifik harus berada sebelum '/:id'
router.get('/company/:companyId', async (req, res) => {
  success(res, { data: { jobs: await jobs.getJobsByCompanyId(req.params.companyId) } });
});

router.get('/category/:categoryId', async (req, res) => {
  success(res, { data: { jobs: await jobs.getJobsByCategoryId(req.params.categoryId) } });
});

router.get('/:id', async (req, res) => {
  success(res, { data: await jobs.getJobById(req.params.id) });
});

router.post('/', auth, validate(jobPayloadSchema), async (req, res) => {
  const id = await jobs.addJob(req.validated.body);
  success(res, { statusCode: 201, message: 'Job berhasil ditambahkan', data: { id } });
});

router.put('/:id', auth, validate(jobPayloadSchema), async (req, res) => {
  await jobs.updateJob(req.params.id, req.validated.body);
  success(res, { message: 'Job berhasil diperbarui' });
});

router.delete('/:id', auth, async (req, res) => {
  await jobs.deleteJob(req.params.id);
  success(res, { message: 'Job berhasil dihapus' });
});

// Bookmarks (pattern /jobs/:jobId/bookmark)
router.post('/:jobId/bookmark', auth, async (req, res) => {
  const id = await bookmarks.addBookmark(req.auth.id, req.params.jobId);
  success(res, { statusCode: 201, message: 'Bookmark berhasil ditambahkan', data: { id } });
});

router.get('/:jobId/bookmark/:id', auth, async (req, res) => {
  const { jobId, id } = req.params;
  success(res, { data: await bookmarks.getBookmarkById(req.auth.id, jobId, id) });
});

router.delete('/:jobId/bookmark', auth, async (req, res) => {
  await bookmarks.deleteBookmark(req.auth.id, req.params.jobId);
  success(res, { message: 'Bookmark berhasil dihapus' });
});

export default router;
