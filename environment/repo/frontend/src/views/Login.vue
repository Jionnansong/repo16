<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black relative overflow-hidden">
    <!-- Animated background elements -->
    <div class="absolute w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
    <div class="absolute w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-20 left-20"></div>
    <div class="absolute w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-20 right-20"></div>

    <div class="w-full max-w-md p-8 relative z-10">
      <div class="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-white tracking-wider">星际网咖</h1>
          <p class="text-indigo-200 mt-2 text-sm uppercase tracking-widest">Management System</p>
        </div>

        <el-form :model="form" :rules="rules" ref="formRef" class="space-y-6">
          <el-form-item prop="username">
            <el-input 
              v-model="form.username" 
              placeholder="Username" 
              size="large"
              :prefix-icon="User"
              class="w-full"
            />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input 
              v-model="form.password" 
              type="password" 
              placeholder="Password" 
              size="large"
              :prefix-icon="Lock"
              show-password
              @keyup.enter="handleLogin"
            />
          </el-form-item>

          <el-button 
            type="primary" 
            class="w-full h-12 text-lg font-medium tracking-wider bg-indigo-600 hover:bg-indigo-700 border-none rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30"
            :loading="loading"
            @click="handleLogin"
          >
            SIGN IN
          </el-button>
        </el-form>
      </div>
      
      <div class="text-center mt-6 text-white/50 text-sm">
        Default admin account: admin / 123456
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import axios from 'axios'
import { useUserStore } from '../store/user'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref()
const loading = ref(false)

const form = reactive({
  username: 'admin',
  password: '123456'
})

const rules = {
  username: [{ required: true, message: 'Please input username', trigger: 'blur' }],
  password: [{ required: true, message: 'Please input password', trigger: 'blur' }]
}

const handleLogin = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true
      try {
        const { data } = await axios.post('/api/login', form)
        if (data.success) {
          userStore.setUser(data.user)
          ElMessage.success('Login successful')
          router.push('/')
        } else {
          ElMessage.error(data.message || 'Login failed')
        }
      } catch (error: any) {
        ElMessage.error(error.response?.data?.message || 'Network error')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
/* Overriding Element Plus input styles to match the dark theme */
:deep(.el-input__wrapper) {
  background-color: rgba(255, 255, 255, 0.05);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
}
:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.5) inset;
}
:deep(.el-input__inner) {
  color: white;
}
:deep(.el-input__inner::placeholder) {
  color: rgba(255, 255, 255, 0.4);
}
</style>
