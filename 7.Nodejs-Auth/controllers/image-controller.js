const Image = require("../models/image"); 
const { uploadedToCloudinary } = require("../helpers/cloudinaryHelper");
const fs= require("fs")
const cloudinary=require("../config/cloudinary")
// Upload Image
const uploadImageController = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File is required. Please upload an image.",
      });
    }

    const { url, public_Id } = await uploadedToCloudinary(req.file.path);
    //store the image url,publicid,and user id too

    const newImage = new Image({
      url,
      public_Id:public_Id,
      uploadedBy: req.userInfo.userId,
    });

    //save the image
    await newImage.save();

    //delete the file from localstorage
    // fs.unlinkSync(req.file.path)

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully!",
      image: newImage,
    });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};


// Fetch All Images
const fetchImagesController = async (req, res) => {
  try {
    const page=parseInt(req.query.page) || 1
    const limit=parseInt(req.query.limit) || 5
    const skip=(page-1)*limit
    const sortBy=req.query.sortBy || 'createdAt';
    const sortOrder=req.query.sortOrder === 'asc'?1:-1
    const totalImages=await Image.countDocuments();
    const totalPages=Math.ceil(totalImages/limit)

    const sortObj={};
    sortObj[sortBy]=sortOrder
    const images = await Image.find({}).sort(sortObj).skip(skip).limit(limit);

   if(images){
    
    res.status(200).json({
      success: true,
      currentPage:page,
      totalPages:totalPages,
      totalImages:totalImages,
      data: images,

    });
   }
  } catch (error) {
    console.error("Fetch Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch images. Please try again later.",
      error: error.message,
    });
  }
};


//delete the image by its uploaded by user  only

const deleteImageController= async(req,res)=>{
  try{
    const getCurrentIdOfImageToBeDeleted=req.params.id;
    const userId=req.userInfo.userId;
    const image=await Image.findById(getCurrentIdOfImageToBeDeleted)
    if(!image){
      return res.status(404).json({
        success:false,
        message:"Image not Found"
      })
    }

    //check id the this image is uploded by the current user who is trying to delet this image

    if(image.uploadedBy.toString()!==userId){
      return res.status(403).json({
        success:false,
        message:"you are not authorized to delete this image beacuse you haven't upload the this image"
      })
    }

  //delete this image first from your cloudinary storage

  await cloudinary.uploader.destroy(image.public_Id);


  //delete this image from mongodb database
  await Image.findByIdAndDelete(getCurrentIdOfImageToBeDeleted)

  res.status(200).json({
  success:true,
  message:"Image deleted successfully"
})

  }
  catch(e){
console.log(e)
res.status(500).json({
  success:false,
  message:"Something went ! Please try again"
})
  }
}
module.exports = {
  uploadImageController,
  fetchImagesController,
  deleteImageController
};
