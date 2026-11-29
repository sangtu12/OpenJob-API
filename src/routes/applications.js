import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { applicationPayloadSchema, applicationStatusPayloadSchema } from '../validators/index.js';
import * as applications from '../services/applicationsService.js';
import { AuthorizationError } from '../utils/errors.js';
import { success } from '../utils/helpers.js';

const router = Router();

// Semua endpoint /applications bersifat protected
router.use(auth);

router.post('/', validate(applicationPayloadSchema), async (req, res) => {
  const { user_id: userId, job_id: jobId, status } = req.validated.body;
  if (userId && userId !== req.auth.id) {
    throw new AuthorizationError('Anda tidak berhak melamar atas nama user lain');
  }
  const id = await applications.addApplication({ userId: req.auth.id, jobId, status });
  success(res, { statusCode: 201, message: 'Lamaran berhasil dikirim', data: { id } });
});

router.get('/', async (req, res) => {
  success(res, { data: { applications: await applications.getApplications() } });
});

router.get('/user/:userId', async (req, res) => {
  success(res, { data: { applications: await applications.getApplicationsByUserId(req.params.userId) } });
});

router.get('/job/:jobId', async (req, res) => {
  success(res, { data: { applications: await applications.getApplicationsByJobId(req.params.jobId) } });
});

router.get('/:id', async (req, res) => {
  success(res, { data: await applications.getApplicationById(req.params.id) });
});

router.put('/:id', validate(applicationStatusPayloadSchema), async (req, res) => {
  await applications.updateApplicationStatus(req.params.id, req.validated.body.status);
  success(res, { message: 'Status lamaran berhasil diperbarui' });
});

router.delete('/:id', async (req, res) => {
  await applications.deleteApplication(req.params.id);
  success(res, { message: 'Lamaran berhasil dihapus' });
});

export default router;
