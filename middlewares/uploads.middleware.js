import multer from 'multer';
import Path from 'path';


const storage = multer.diskStorage({
  destination: function (req, file, cb)  {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb)  {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + '-' + Path.extreme(file.originalname));
  }
});

