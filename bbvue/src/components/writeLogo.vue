<template>
    <div class="mobile-logo">
        <img :src="logoUrl" alt="Little logo begushiy bashkir" class="little-logo">
        <span class="write-logo">Бегущий Башкир</span>
    </div>
</template>

<script>
export default {
    name: 'WriteLogo',
    computed: {
        logoUrl() {
            // Для правильного пути к изображению в разных окружениях
            return new URL('../assets/logo/Logo.png', import.meta.url).href;
        }
    }
}
</script>

<style scoped>
.mobile-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 15px;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 50px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(10px);
}

.little-logo {
    width: 30px;
    height: 30px;
    object-fit: contain;
    border: 2px solid white;
}

.write-logo {
    font-family: var(--logo);
    font-weight: 900;
    color: #2e8b57;
    font-size: 0.9rem;
    border: 2px solid black;
    padding: 2px 4px;
    border-radius: 4px;
}

/* Показать на мобильных устройствах */
@media (max-width: 768px) {
    .mobile-logo {
        display: flex;
    }
}
</style>