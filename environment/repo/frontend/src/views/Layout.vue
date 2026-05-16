<template>
  <el-container class="h-screen bg-gray-50">
    <el-aside width="240px" class="bg-indigo-900 shadow-xl transition-all duration-300">
      <div class="h-16 flex items-center justify-center border-b border-white/10">
        <h1 class="text-white text-xl font-bold tracking-wider">星际网咖</h1>
      </div>
      
      <el-menu
        :default-active="route.path"
        class="border-none bg-transparent mt-4"
        text-color="#a5b4fc"
        active-text-color="#ffffff"
        router
      >
        <el-menu-item index="/">
          <el-icon><DataBoard /></el-icon>
          <template #title>Dashboard</template>
        </el-menu-item>
        <el-menu-item index="/stores">
          <el-icon><Shop /></el-icon>
          <template #title>Stores</template>
        </el-menu-item>
        <el-menu-item index="/devices">
          <el-icon><Monitor /></el-icon>
          <template #title>Devices</template>
        </el-menu-item>
      </el-menu>
    </el-aside>
    
    <el-container>
      <el-header class="bg-white shadow-sm flex items-center justify-between px-6 h-16">
        <div class="flex items-center gap-4">
          <h2 class="text-xl font-semibold text-gray-800">{{ currentRouteName }}</h2>
        </div>
        <div class="flex items-center gap-4">
          <el-dropdown trigger="click">
            <span class="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-indigo-600 transition-colors">
              <el-avatar :size="32" class="bg-indigo-100 text-indigo-600 font-bold">
                {{ userStore.user?.username.charAt(0).toUpperCase() }}
              </el-avatar>
              <span class="font-medium">{{ userStore.user?.username }}</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">Logout</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <el-main class="p-6 bg-gray-50/50 h-[calc(100vh-64px)] overflow-y-auto">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DataBoard, Shop, Monitor, ArrowDown } from '@element-plus/icons-vue'
import { useUserStore } from '../store/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const currentRouteName = computed(() => route.name)

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
:deep(.el-menu-item.is-active) {
  background-color: rgba(255, 255, 255, 0.1);
  border-right: 3px solid #6366f1;
}
:deep(.el-menu-item:hover) {
  background-color: rgba(255, 255, 255, 0.05);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
