import { reactive } from 'vue'
import { ragApi } from '../api/ragApi'

const state = reactive({
  messages: [],
  isLoading: false,
  error: null
})

let messageIdCounter = 0

export function useChatStore() {
  const addMessage = (role, content, sources = []) => {
    const message = {
      id: ++messageIdCounter,
      role,
      content,
      sources,
      timestamp: Date.now()
    }
    state.messages.push(message)
    return message
  }

  const updateLastMessage = (content) => {
    const lastMessage = state.messages[state.messages.length - 1]
    if (lastMessage && lastMessage.role === 'assistant') {
      lastMessage.content += content
    }
  }

  const setLastMessageSources = (sources) => {
    const lastMessage = state.messages[state.messages.length - 1]
    if (lastMessage && lastMessage.role === 'assistant') {
      lastMessage.sources = sources
    }
  }

  const sendMessage = async (query) => {
    if (!query.trim() || state.isLoading) {
      return
    }

    state.error = null

    // Add user message
    addMessage('user', query)

    // Add placeholder for assistant message
    addMessage('assistant', '')

    state.isLoading = true

    try {
      // Call the API
      const response = await ragApi.query(query)

      // Update the assistant message with the response
      const lastMessage = state.messages[state.messages.length - 1]
      if (lastMessage && lastMessage.role === 'assistant') {
        lastMessage.content = response.answer || response.content || ''
        lastMessage.sources = response.sources || []
      }
    } catch (error) {
      console.error('Error sending message:', error)
      state.error = error.message

      // Update the assistant message with error
      const lastMessage = state.messages[state.messages.length - 1]
      if (lastMessage && lastMessage.role === 'assistant') {
        lastMessage.content = `Sorry, an error occurred: ${error.message}`
      }
    } finally {
      state.isLoading = false
    }
  }

  const clearMessages = () => {
    state.messages = []
    state.error = null
  }

  const removeMessage = (id) => {
    const index = state.messages.findIndex(m => m.id === id)
    if (index !== -1) {
      state.messages.splice(index, 1)
    }
  }

  const setMessages = (messages) => {
    state.messages = messages
  }

  return {
    state,
    messages: state.messages,
    isLoading: state.isLoading,
    error: state.error,
    sendMessage,
    addMessage,
    clearMessages,
    removeMessage,
    setMessages
  }
}
