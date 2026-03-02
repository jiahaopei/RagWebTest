<script setup>
import { ref, onMounted, nextTick } from 'vue'
import MessageList from './components/MessageList.vue'
import MessageInput from './components/MessageInput.vue'
import { useChatStore } from './stores/chat'

const chatStore = useChatStore()
const messagesContainer = ref(null)

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const handleSendMessage = async (message) => {
  await chatStore.sendMessage(message)
  scrollToBottom()
}

onMounted(() => {
  scrollToBottom()
})
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>RAG Chat</h1>
      <p class="subtitle">Chat with your knowledge base</p>
    </header>

    <main class="chat-container" ref="messagesContainer">
      <MessageList :messages="chatStore.messages" />
    </main>

    <footer class="input-container">
      <MessageInput
        :disabled="chatStore.isLoading"
        @send="handleSendMessage"
      />
    </footer>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: #f5f5f5;
}

.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 900px;
  margin: 0 auto;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.app-header {
  padding: 20px 30px;
  border-bottom: 1px solid #e0e0e0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.app-header h1 {
  font-size: 24px;
  font-weight: 600;
}

.subtitle {
  font-size: 14px;
  opacity: 0.9;
  margin-top: 5px;
}

.chat-container {
  flex: 1;
  overflow-y: auto;
  padding: 20px 30px;
  background: #fafafa;
}

.input-container {
  padding: 20px 30px;
  border-top: 1px solid #e0e0e0;
  background: white;
}

@media (max-width: 768px) {
  .app {
    max-width: 100%;
  }

  .app-header {
    padding: 15px 20px;
  }

  .chat-container {
    padding: 15px 20px;
  }

  .input-container {
    padding: 15px 20px;
  }
}
</style>
