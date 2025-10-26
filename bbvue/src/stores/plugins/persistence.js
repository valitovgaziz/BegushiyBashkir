// stores/plugins/persistence.js
export const authPersistPlugin = ({ store }) => {
  // Восстанавливаем состояние при инициализации
  if (store.$id === 'auth') {
    store.initializeAuth()
  }
}