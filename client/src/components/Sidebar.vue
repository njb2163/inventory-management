<template>
  <aside class="sidebar">
    <div class="sidebar-brand">
      <h1>{{ t('nav.companyName') }}</h1>
      <span class="subtitle">{{ t('nav.subtitle') }}</span>
    </div>

    <nav class="nav-links">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        :class="{ active: $route.path === item.path }"
      >
        {{ item.label }}
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <LanguageSwitcher />
      <ProfileMenu
        @show-profile-details="$emit('show-profile-details')"
        @show-tasks="$emit('show-tasks')"
      />
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ProfileMenu from './ProfileMenu.vue'

defineEmits(['show-profile-details', 'show-tasks'])

const { t } = useI18n()

// Mirrors the routes registered in main.js
const navItems = computed(() => [
  { path: '/', label: t('nav.overview') },
  { path: '/inventory', label: t('nav.inventory') },
  { path: '/orders', label: t('nav.orders') },
  { path: '/spending', label: t('nav.finance') },
  { path: '/demand', label: t('nav.demandForecast') },
  { path: '/reports', label: 'Reports' }
])
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 240px;
  background: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  z-index: 100;
}

.sidebar-brand {
  padding: 24px 16px;
  border-bottom: 1px solid #e2e8f0;
}

.sidebar-brand h1 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.025em;
  line-height: 1.3;
}

.sidebar-brand .subtitle {
  display: block;
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 400;
  margin-top: 4px;
}

.nav-links {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 12px;
  overflow-y: auto;
}

.nav-links a {
  padding: 10px 12px;
  color: #64748b;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.938rem;
  border-radius: 8px;
  transition: all 0.2s ease;
  position: relative;
}

.nav-links a:hover {
  color: #0f172a;
  background: #f1f5f9;
}

.nav-links a.active {
  color: #2563eb;
  background: #eff6ff;
}

.nav-links a.active::before {
  content: '';
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: -12px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: #2563eb;
}

.sidebar-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 12px;
  border-top: 1px solid #e2e8f0;
}

.sidebar-footer :deep(.language-switcher),
.sidebar-footer :deep(.profile-menu) {
  width: 100%;
}

.sidebar-footer :deep(.language-button),
.sidebar-footer :deep(.profile-button) {
  width: 100%;
}

/* Dropdowns are anchored bottom-left instead of the original top-right
   since these controls now live at the bottom of a narrow fixed sidebar */
.sidebar-footer :deep(.dropdown-menu) {
  top: auto;
  right: auto;
  bottom: calc(100% + 8px);
  left: 0;
}
</style>
