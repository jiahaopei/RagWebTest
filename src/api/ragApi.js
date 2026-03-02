import axios from 'axios'

// Configure axios defaults
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds timeout
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any authentication or headers here if needed
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data)
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message)
    } else {
      // Error setting up request
      console.error('Request Error:', error.message)
    }
    return Promise.reject(error)
  }
)

export const ragApi = {
  /**
   * Send a query to the RAG system
   * @param {string} query - The user's query
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} The RAG response
   */
  async query(query, options = {}) {
    try {
      const response = await api.post('/query', {
        query,
        ...options
      })
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  },

  /**
   * Stream a query response
   * @param {string} query - The user's query
   * @param {Function} onChunk - Callback for each chunk
   * @param {Object} options - Additional options
   * @returns {Promise<void>}
   */
  async stream(query, onChunk, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, ...options })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        onChunk(chunk)
      }
    } catch (error) {
      throw this.handleError(error)
    }
  },

  /**
   * Get health status of the API
   * @returns {Promise<Object>} Health status
   */
  async health() {
    try {
      const response = await api.get('/health')
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  },

  /**
   * Handle and format API errors
   * @param {Error} error - The error object
   * @returns {Error} Formatted error
   */
  handleError(error) {
    if (error.response) {
      const status = error.response.status
      const message = error.response.data?.message || error.response.data?.detail || 'An error occurred'

      switch (status) {
        case 401:
          return new Error('Unauthorized: Please check your API credentials')
        case 404:
          return new Error('API endpoint not found')
        case 429:
          return new Error('Rate limit exceeded. Please try again later')
        case 500:
          return new Error('Server error. Please try again later')
        default:
          return new Error(message)
      }
    } else if (error.request) {
      return new Error('Network error: Unable to connect to the server. Please check if is backend is running.')
    }
    return error
  }
}

export default ragApi
