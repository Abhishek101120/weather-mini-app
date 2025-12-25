export const getBackgroundGradient = (temp) => {
  if (!temp && temp !== 0) return 'from-blue-400 to-purple-400';

  
  return temp > 20 
    ? 'from-orange-400 via-red-300 to-yellow-100'  
    : 'from-blue-400 via-cyan-400 to-blue-200';    
};