import { Router } from 'express';
import { upload } from '../middleware/multer';
import { createUser } from '../controller/user.controller';

const router = Router();

router.post('/users', upload.fields([
  { name: 'profilePic', maxCount: 1 },
  { name: 'document', maxCount: 1 }
]), createUser);

export default router;