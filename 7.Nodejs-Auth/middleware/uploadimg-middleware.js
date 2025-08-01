const multer = require("multer");
const path = require("path");

// Set up multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");   // syntax of this line cb(error, acceptFile); is error=null then accept file
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname));
    }
});

// File filter function
const checkFileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {  //Multipurpose Internet Mail Extensions eg:
        //File Type	MIME Type ---image/jpeg,image/png ,application/pdf, video/mp4 ,text/html , application/json
        cb(null, true);
    } else {
        cb(new Error("Not an image, please upload images only!"));
    }
};

// Multer middleware export
module.exports = multer({
    storage: storage,
    fileFilter: checkFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});
