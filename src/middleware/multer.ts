import multer, { FileFilterCallback } from 'multer';
import path from 'path';
import { Request } from 'express';
import fs from 'fs';

// Ensure upload directory exists
const UPLOAD_FOLDER = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOAD_FOLDER)) {
    fs.mkdirSync(UPLOAD_FOLDER);
}
// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
    cb(null, UPLOAD_FOLDER);
  },

  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = file.fieldname + '-' + Date.now() + ext;
    cb(null, name);
  },

})

// File filter to allow only specific file types
const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  if (file.fieldname === 'profilePic') {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images allowed for profile picture!'));
    }
  } else if (file.fieldname === 'document') {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF documents allowed!'));
    }
  } else {
    cb(new Error('Unknown field!'));
  }
};

// EXPORT MULTER MIDDLEWARE
export const upload = multer({ storage, fileFilter });

