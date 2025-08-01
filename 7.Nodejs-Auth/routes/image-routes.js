const express=require("express")
const router=express.Router()
const authMiddleware = require("../middleware/auth-middleware")
const adminMiddleware= require("../middleware/admin-middleware")
const uploadImgMiddleware = require("../middleware/uploadimg-middleware")
const { uploadImageController,fetchImagesController, deleteImageController} = require("../controllers/image-controller")

//to upload the image
router.post('/upload',authMiddleware,adminMiddleware,uploadImgMiddleware.single('image'),uploadImageController)

//to get all the images and fetch the images
router.get("/get",authMiddleware,fetchImagesController)

// delete the image
router.delete("/:id",authMiddleware,adminMiddleware,deleteImageController)

module.exports=router