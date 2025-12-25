// Mock data service for contact form submissions
// This will be replaced with actual API calls later

export const submitContactForm = async (formData) => {
  // Simulate API call delay
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Contact form submission (MOCK):', formData);
      // Store in localStorage for demo purposes
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      submissions.push({
        ...formData,
        timestamp: new Date().toISOString(),
        id: Date.now()
      });
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
      resolve({ success: true });
    }, 1000);
  });
};

export const getContactSubmissions = () => {
  return JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
};