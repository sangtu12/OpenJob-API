import { Router } from 'express';
import auth from '../middlewares/auth.js';
import { getUserById } from '../services/usersService.js';
import { getApplicationsByUserId } from '../services/applicationsService.js';
import { getBookmarksByUserId } from '../services/bookmarksService.js';
import { success } from '../utils/helpers.js';

const router = Router();

router.use(auth);

router.get('/', async (req, res) => {
  success(res, { data: await getUserById(req.auth.id) });
});

router.get('/applications', async (req, res) => {
  success(res, { data: { applications: await getApplicationsByUserId(req.auth.id) } });
});

router.get('/bookmarks', async (req, res) => {
  success(res, { data: { bookmarks: await getBookmarksByUserId(req.auth.id) } });
});

export default router;
