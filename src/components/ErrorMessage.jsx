import React from 'react';

const ErrorMessage = ({ message }) => {
    
    
    return(
  <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-100 text-center backdrop-blur-md">
    {message}
  </div>
)};

export default ErrorMessage;