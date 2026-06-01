import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 30000,
});

export async function predictDisease(imageFile) {
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
  if (!allowedTypes.includes(imageFile.type)) {
    throw new Error('Invalid file type. Please upload a PNG, JPG, or JPEG image.');
  }

  const maxSizeBytes = 16 * 1024 * 1024;
  if (imageFile.size > maxSizeBytes) {
    throw new Error('File is too large. Maximum allowed size is 16MB.');
  }

  const formData = new FormData();
  formData.append('file', imageFile);

  try {
    const response = await apiClient.post('/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    // The backend now returns a "status" field in every response:
    //   "success"        → confident prediction
    //   "low_confidence" → prediction below 70% threshold
    return response.data;

  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      // 422 = image validation failed (not a plant leaf, blurry, etc.)
      if (status === 422 && data?.status === 'invalid_image') {
        // Throw a special error that carries validation details
        const validationError = new Error(data.reason || 'Invalid image detected.');
        validationError.type = 'invalid_image';
        validationError.reason = data.reason;
        validationError.checks = data.checks || {};
        throw validationError;
      }

      // Other server errors (500, 400, etc.)
      const serverMessage = data?.message || 'Server returned an error.';
      throw new Error(`Server Error: ${serverMessage}`);

    } else if (error.request) {
      throw new Error(
        'Cannot connect to the server. Make sure the Flask backend is running on port 5000.'
      );
    } else {
      throw new Error(`Request failed: ${error.message}`);
    }
  }
}
