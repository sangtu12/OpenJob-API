import { Router } from 'express';
import auth from '../middlewares/auth.js';
import * as bookmarks from '../services/bookmarksService.js';
import { success } from '../utils/helpers.js';

const router = Router();

router.get('/', auth, async (req, res) => {
  success(res, { data: { bookmarks: await bookmarks.getBookmarksByUserId(req.auth.id) } });
});

export default router;
