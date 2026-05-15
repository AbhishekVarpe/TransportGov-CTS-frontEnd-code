import React from 'react';

/**
 * Reset Password Request DTO
 * Used for password reset requests
 * 
 * @param {string} phone - User phone number
 * @param {string} newPassword - New password (min 6 characters)
 */
export const ResetPasswordRequestDto = {
  phone: '',
  newPassword: ''
};

export default ResetPasswordRequestDto;
