<script setup lang="ts">
import { computed } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import { useI18n } from 'vue-i18n';
import zhCN from 'ant-design-vue/es/locale/zh_CN';
import enUS from 'ant-design-vue/es/locale/en_US';
import ruRU from 'ant-design-vue/es/locale/ru_RU';
import koKR from 'ant-design-vue/es/locale/ko_KR';

const { locale } = useI18n();

const antLocale = computed(() => {
  const localeMap: Record<string, typeof zhCN> = {
    zh: zhCN,
    en: enUS,
    ru: ruRU,
    ko: koKR,
  };
  return localeMap[locale.value] || zhCN;
});
</script>

<template>
  <a-config-provider :locale="antLocale">
    <a-layout class="app-layout">
      <AppHeader />
      <a-layout-content class="app-content">
        <RouterView />
      </a-layout-content>
      <AppFooter />
    </a-layout>
  </a-config-provider>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-layout {
  min-height: 100vh;
}

.app-content {
  background: #fff;
}
</style>
