const catchAsyncError = fn => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      throw error;
    }
  };
};

export default catchAsyncError;
