const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

interface ApiResponse<T> {
  data?: T;
  message?: string;
  errors?: Array<{ msg: string; param: string }>;
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return { data };
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Properties
  async getProperties(params?: Record<string, any>) {
    const queryString = params ? new URLSearchParams(params).toString() : '';
    return this.request(`/properties${queryString ? `?${queryString}` : ''}`);
  }

  async getProperty(id: string) {
    return this.request(`/properties/${id}`);
  }

  async getSimilarProperties(id: string) {
    return this.request(`/properties/${id}/similar`);
  }

  async createProperty(propertyData: FormData) {
    return this.request('/properties', {
      method: 'POST',
      body: propertyData,
      headers: {}, // Let browser set content-type for FormData
    });
  }

  async updateProperty(id: string, propertyData: FormData) {
    return this.request(`/properties/${id}`, {
      method: 'PUT',
      body: propertyData,
      headers: {}, // Let browser set content-type for FormData
    });
  }

  async deleteProperty(id: string) {
    return this.request(`/properties/${id}`, {
      method: 'DELETE',
    });
  }

  // Contact
  async submitContactForm(contactData: any) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  async subscribeNewsletter(email: string) {
    return this.request('/contact/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async getContactInquiries(params?: Record<string, any>) {
    const queryString = params ? new URLSearchParams(params).toString() : '';
    return this.request(`/contact${queryString ? `?${queryString}` : ''}`);
  }

  async updateInquiryStatus(id: string, status: string) {
    return this.request(`/contact/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Authentication
  async register(userData: any) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: any) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  async updateProfile(profileData: any) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async changePassword(passwordData: any) {
    return this.request('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(passwordData),
    });
  }

  // User favorites
  async getFavorites() {
    return this.request('/users/favorites');
  }

  async addToFavorites(propertyId: string) {
    return this.request(`/users/favorites/${propertyId}`, {
      method: 'POST',
    });
  }

  async removeFromFavorites(propertyId: string) {
    return this.request(`/users/favorites/${propertyId}`, {
      method: 'DELETE',
    });
  }

  async getUserInquiries() {
    return this.request('/users/inquiries');
  }

  async getUserDashboard() {
    return this.request('/users/dashboard');
  }
}

export const apiService = new ApiService();
export default apiService;