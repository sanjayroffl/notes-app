export const authService = {
  login: async (email, password) => {
    // Mock API delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (email && password) {
      const user = { id: 'usr_123', email, name: email.split('@')[0] };
      localStorage.setItem('app-user', JSON.stringify(user));
      return user;
    }
    throw new Error('Invalid credentials');
  },

  register: async (name, email, password) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (email && password) {
      const user = { id: 'usr_' + Date.now(), email, name: name || email.split('@')[0] };
      localStorage.setItem('app-user', JSON.stringify(user));
      return user;
    }
    throw new Error('Please provide email and password');
  },

  logout: async () => {
    localStorage.removeItem('app-user');
  },

  getCurrentUser: () => {
    try {
      const user = localStorage.getItem('app-user');
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  }
};
