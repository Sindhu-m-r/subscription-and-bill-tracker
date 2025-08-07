export const calculateEndDate = (startDate: string, months: number): string => {
  const start = new Date(startDate);
  
  // Check if the date is valid
  if (isNaN(start.getTime())) {
    return '';
  }
  
  const end = new Date(start);
  end.setMonth(end.getMonth() + months);
  return end.toISOString().split('T')[0];
};

export const calculateRemainingTime = (endDate: string): string => {
  const end = new Date(endDate);
  
  // Check if the date is valid
  if (isNaN(end.getTime())) {
    return 'N/A';
  }
  
  const now = new Date();
  const diffTime = end.getTime() - now.getTime();
  
  if (diffTime <= 0) {
    return 'Expired';
  }
  
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 30) {
    return `${diffDays} day${diffDays === 1 ? '' : 's'} left`;
  } else {
    const diffMonths = Math.floor(diffDays / 30);
    const remainingDays = diffDays % 30;
    
    if (remainingDays === 0) {
      return `${diffMonths} month${diffMonths === 1 ? '' : 's'} left`;
    } else {
      return `${diffMonths} month${diffMonths === 1 ? '' : 's'}, ${remainingDays} day${remainingDays === 1 ? '' : 's'} left`;
    }
  }
};

export const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  
  // Check if the date is valid
  if (isNaN(date.getTime())) {
    return 'N/A';
  }
  
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};