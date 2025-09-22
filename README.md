
# INSTALL MULTER
* npm install multer
* npm install --save-dev @types/multer

# STEPS TO IMPLEMENT MULTER MIDDLWARE
1. Ensure upload directory exists
2. Multer storage configuration
3. File filter to allow only specific file types
4. EXPORT MULTER MIDDLEWARE

# Controller
1.  Uses req.files to handle multiple file uploads
2. Extracts files by correct field names
3.  Matches Prisma schema fields exactly
4.  Returns proper file URLs in response
5.  Handles cases when files are not uploaded (empty strings)