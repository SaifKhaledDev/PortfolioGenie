const cloudinary = require('../config/cloudinary');
const AppError = require('../utils/AppError');

const uploadImageBuffer = (buffer, folder = 'portfoliogenie/avatars') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ width: 512, height: 512, crop: 'limit', quality: 'auto' }],
      },
      (error, result) => {
        if (error) {
          return reject(
            new AppError('Failed to upload image to Cloudinary', 502, 'CLOUDINARY_ERROR')
          );
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    stream.end(buffer);
  });
};

module.exports = { uploadImageBuffer };
