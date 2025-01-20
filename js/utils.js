export function getTypeIcon(type) {
  const icons = {
    'Classic': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 48c88.4 0 160 71.6 160 160s-71.6 160-160 160S96 296.4 96 208 167.6 48 256 48z"/>
    </svg>`,
    
    'Pepe': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 48c-88.4 0-160 71.6-160 160 0 88.4 71.6 160 160 160s160-71.6 160-160c0-88.4-71.6-160-160-160zm0 280c-66.3 0-120-53.7-120-120s53.7-120 120-120 120 53.7 120 120-53.7 120-120 120z"/>
    </svg>`,
    
    'Bright': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 48c-88.4 0-160 71.6-160 160 0 88.4 71.6 160 160 160s160-71.6 160-160c0-88.4-71.6-160-160-160zm0 240c-44.2 0-80-35.8-80-80s35.8-80 80-80 80 35.8 80 80-35.8 80-80 80z"/>
    </svg>`,

    'Detective': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 48c-88.4 0-160 71.6-160 160 0 88.4 71.6 160 160 160s160-71.6 160-160c0-88.4-71.6-160-160-160zm0 240c-44.2 0-80-35.8-80-80s35.8-80 80-80 80 35.8 80 80-35.8 80-80 80z"/>
    </svg>`,

    'Rockstar': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 48c-88.4 0-160 71.6-160 160 0 88.4 71.6 160 160 160s160-71.6 160-160c0-88.4-71.6-160-160-160z"/>
    </svg>`,

    'Jam': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M384 128H128c-17.7 0-32 14.3-32 32v192c0 17.7 14.3 32 32 32h256c17.7 0 32-14.3 32-32V160c0-17.7-14.3-32-32-32z"/>
    </svg>`,

    'Pat': `<svg viewBox="0 0 512 512">
      <path fill="currentColor" d="M256 48c-88.4 0-160 71.6-160 160 0 88.4 71.6 160 160 160s160-71.6 160-160c0-88.4-71.6-160-160-160z"/>
    </svg>`,

    // Add more bean type icons...
  };
  
  return icons[type] || `<svg viewBox="0 0 512 512"><path fill="currentColor" d="M256 96c-88.4 0-160 71.6-160 160s71.6 160 160 160 160-71.6 160-160S344.4 96 256 96z"/></svg>`;
}

export function getTypeColor(type) {
  const colors = {
    'Classic': '#9B2915',
    'Pepe': '#4CAF50', 
    'Bright': '#FFC107',
    'Detective': '#607D8B',
    'Rockstar': '#9C27B0',
    'Jam': '#E91E63',
    'Pat': '#2196F3',
    'Slide': '#00BCD4',
    'SithCool': '#F44336',
    'Brother': '#795548',
    'Stonks': '#FF9800',
    'Seven': '#CDDC39',
    'Boomer': '#9E9E9E',
    'Stalk': '#8BC34A',
    'Lurk': '#3F51B5',
    'Strong': '#FF5722',
    'Rich': '#FFD700',
    'Heart': '#E91E63',
    'OilPrince': '#212121',
  };
  
  return colors[type.replace(/aredbeAn|aredbe/i, '')] || '#9B2915'; // Default to classic bean red
}

export function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'error' : 'success'}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Remove after animation
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}