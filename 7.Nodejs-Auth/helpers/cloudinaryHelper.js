const cloudinary = require("../config/cloudinary"); 

const uploadedToCloudinary = async (filepath) => {
  try {
    const result = await cloudinary.uploader.upload(filepath); 
    return {
      url: result.secure_url,
      public_Id: result.public_id,
    };
  } catch (error) {
    console.error("Error While uploading to Cloudinary:", error);
    throw new Error("Error While uploading to Cloudinary");
  }
};

module.exports = { uploadedToCloudinary };
