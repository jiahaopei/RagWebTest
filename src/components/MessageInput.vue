<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['send'])

const input = ref('')
const textareaRef = ref(null)

const handleSend = () => {
  const message = input.value.trim()
  if (message && !props.disabled) {
    emit('send', message)
    input.value = ''
    resizeTextarea()
  }
}

const handleKeyDown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

const resizeTextarea = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = Math.min(textareaRef.value.scrollHeight, 150) + 'px'
  }
}

const handleChange = () => {
  resizeTextarea()
}

onMounted(() => {
  resizeTextarea()
})
</script>

<template>
  <div class="message-input">
    <textarea
      ref="textareaRef"
      v-model="input"
      :disabled="disabled"
      placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
      class="input-textarea"
      @input="handleChange"
      @keydown="handleKeyDown"
      rows="1"
    ></textarea>

    <button
      class="send-button"
      :disabled="disabled || !input.trim()"
      @click="handleSend"
    >
      <span v-if="!disabled">Send</span>
      <span v-else class="loading">⏳</span>
    </button>
  </div>
</template>

<style scoped>
.message-input {
  display: flex;
  gap: 10px;
  align-items: flex-end;
}

.input-textarea {
  flex: 1;
  min-height: 44px;
  max-height: 150px;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 24px;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.5;
  resize: none;
  outline: none;
  transition: border-color 0.2s;
  overflow-y: auto;
}

.input-textarea:focus {
  border-color: #667eea;
}

.input-textarea::placeholder {
  color: #999;
}

.input.send-button {
  min-width: 80px;
  height: 44px;
  padding: 0 24px;
  border: none;
  border-radius: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.send-button:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.loading {
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
