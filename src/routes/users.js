import { Router } from 'express';
import validate from '../middlewares/validate.js';
import { userPayloadSchema } from '../validators/index.js';
import * as users from '../services/usersService.js';
import { success } from '../utils/helpers.js';

const router = Router();

router.post('/', validate(userPayloadSchema), async (req, res) => {
  const id = await users.addUser(req.validated.body);
  success(res, { statusCode: 201, message: 'User berhasil didaftarkan', data: { id } });
});

router.get('/:id', async (req, res) => {
  success(res, { data: await users.getUserById(req.params.id) });
});

export default router;
