<template>
  <div class="space-y-6">
    <!-- Stats Row -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <el-skeleton :loading="loading" animated v-for="i in 4" :key="i">
        <template #template>
          <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-32"></div>
        </template>
        <template #default>
          <div v-if="i === 1" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div class="absolute -right-6 -top-6 w-24 h-24 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out"></div>
            <div class="relative z-10 flex justify-between items-start">
              <div>
                <p class="text-sm font-medium text-gray-500 mb-1">Total Stores</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.stores }}</h3>
              </div>
              <div class="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <el-icon :size="24"><Shop /></el-icon>
              </div>
            </div>
          </div>

          <div v-if="i === 2" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div class="absolute -right-6 -top-6 w-24 h-24 bg-green-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out"></div>
            <div class="relative z-10 flex justify-between items-start">
              <div>
                <p class="text-sm font-medium text-gray-500 mb-1">Total Devices</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.devices }}</h3>
              </div>
              <div class="p-3 bg-green-100 text-green-600 rounded-xl">
                <el-icon :size="24"><Monitor /></el-icon>
              </div>
            </div>
          </div>

          <div v-if="i === 3" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div class="absolute -right-6 -top-6 w-24 h-24 bg-amber-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out"></div>
            <div class="relative z-10 flex justify-between items-start">
              <div>
                <p class="text-sm font-medium text-gray-500 mb-1">Devices In Use</p>
                <h3 class="text-3xl font-bold text-gray-900">{{ stats.inUse }}</h3>
              </div>
              <div class="p-3 bg-amber-100 text-amber-600 rounded-xl">
                <el-icon :size="24"><DataLine /></el-icon>
              </div>
            </div>
          </div>

          <div v-if="i === 4" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div class="absolute -right-6 -top-6 w-24 h-24 bg-indigo-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out"></div>
            <div class="relative z-10 flex justify-between items-start">
              <div>
                <p class="text-sm font-medium text-gray-500 mb-1">Est. Revenue</p>
                <h3 class="text-3xl font-bold text-gray-900">¥{{ stats.revenue }}</h3>
              </div>
              <div class="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                <el-icon :size="24"><Wallet /></el-icon>
              </div>
            </div>
          </div>
        </template>
      </el-skeleton>
    </div>

    <!-- Quick Actions -->
    <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Quick Links</h3>
      <div class="flex gap-4">
        <el-button @click="$router.push('/stores')" class="!h-12 !px-6 !rounded-xl">Manage Stores</el-button>
        <el-button type="primary" @click="$router.push('/devices')" class="!h-12 !px-6 !rounded-xl !bg-indigo-600 !border-indigo-600 hover:!bg-indigo-700">Manage Devices</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Shop, Monitor, DataLine, Wallet } from '@element-plus/icons-vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'

const loading = ref(true)
const stats = ref({
  stores: 0,
  devices: 0,
  inUse: 0,
  revenue: 0
})

const fetchStats = async () => {
  try {
    const { data } = await axios.get('/api/dashboard')
    if (data.success) {
      stats.value = data.data
    }
  } catch (error) {
    ElMessage.error('Failed to load dashboard data')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchStats()
})
</script>
