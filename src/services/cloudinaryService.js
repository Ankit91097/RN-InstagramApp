import catchAsyncError from '../helper/catchAsyncError';
import { CLOUDINARY_URL, UPLOAD_PRESET } from '../constants/string';

export const uploadImageToCloundinary = catchAsyncError(async image => {
  if (!image?.path) {
    console.log('Image Path is missing');
    return;
  }

  const formData = new FormData();
  formData.append('file', {
    uri: image?.path,
    type: image.mime || 'image/jpeg',
    name: image.filename || `upload_${Date.now()}.jpg`,
  });

  formData.append('upload_preset', UPLOAD_PRESET);

  const response = await fetch(CLOUDINARY_URL, {
    method: 'POST',
    body: formData,
  });

  const result = await response.json();

  if (!response.ok) {
    console.log('error', result.error?.message);
  }

  return {
    secure_url: result.secure_url,
    public_id: result.public_id,
    format: result.format,
    bytes: result.bytes,
  };
});
