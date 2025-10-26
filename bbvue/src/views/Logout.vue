<template>
  <div class="page">
    <h1>🚪 Выход из системы</h1>
    <div class="logout-content">
      <p>Выполняется выход из системы...</p>
      <div class="loading-spinner"></div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '../stores/auth'

export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Logout',
  setup() {
    const authStore = useAuthStore()
    return { authStore }
  },
  async mounted() {
    // Выполняем выход
    await this.authStore.logout()
    
    // Редиректим на главную страницу
    this.$router.push('/')
  }
}
</script>

<style scoped>
.logout-content {
  text-align: center;
  padding: 2rem;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #2e8b57;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 20px auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>