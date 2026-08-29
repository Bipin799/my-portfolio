export const authApi = {
  login: async (credentials: Record<string, string>) => {
    // Mocking an API call with hardcoded logic
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.email === 'bipin79it@gmail.com' && credentials.password === 'bipin123') {
          resolve({ data: { token: 'mock-jwt-token' } });
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 1000);
    });
  },
  logout: async () => {
    return Promise.resolve();
  },
};
