<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-lg font-semibold text-gray-800">Device Management</h3>
      <el-button type="primary" @click="dialogVisible = true" class="!bg-indigo-600 !border-indigo-600">
        <el-icon class="mr-2"><Plus /></el-icon> Add Device
      </el-button>
    </div>

    <el-table :data="devices" v-loading="loading" class="w-full" style="border-radius: 8px; overflow: hidden;">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="Device Name" min-width="150" />
      <el-table-column prop="type" label="Type" width="120" />
      <el-table-column prop="store.name" label="Store" min-width="150" />
      <el-table-column prop="status" label="Status" width="150">
        <template #default="{ row }">
          <el-select v-model="row.status" @change="updateStatus(row.id, row.status)" size="small">
            <el-option label="Idle" value="IDLE" />
            <el-option label="In Use" value="IN_USE" />
            <el-option label="Maintenance" value="MAINTENANCE" />
          </el-select>
        </template>
      </el-table-column>
    </el-table>

    <!-- Add Device Dialog -->
    <el-dialog v-model="dialogVisible" title="Add New Device" width="500px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="Name" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="Type" prop="type">
          <el-select v-model="form.type" class="w-full">
            <el-option label="PC" value="PC" />
            <el-option label="Console" value="CONSOLE" />
          </el-select>
        </el-form-item>
        <el-form-item label="Status" prop="status">
          <el-select v-model="form.status" class="w-full">
            <el-option label="Idle" value="IDLE" />
            <el-option label="In Use" value="IN_USE" />
            <el-option label="Maintenance" value="MAINTENANCE" />
          </el-select>
        </el-form-item>
        <el-form-item label="Store" prop="storeId">
          <el-select v-model="form.storeId" class="w-full">
            <el-option v-for="s in stores" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">Confirm</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'

const loading = ref(false)
const devices = ref([])
const stores = ref<{id: number, name: string}[]>([])
const dialogVisible = ref(false)
const submitting = ref(false)
const formRef = ref()

const form = reactive({
  name: '',
  type: 'PC',
  status: 'IDLE',
  storeId: undefined
})

const rules = {
  name: [{ required: true, message: 'Please input device name', trigger: 'blur' }],
  storeId: [{ required: true, message: 'Please select a store', trigger: 'change' }]
}

const fetchData = async () => {
  loading.value = true
  try {
    const [devicesRes, storesRes] = await Promise.all([
      axios.get('/api/devices'),
      axios.get('/api/stores')
    ])
    if (devicesRes.data.success) devices.value = devicesRes.data.data
    if (storesRes.data.success) stores.value = storesRes.data.data
  } catch (error) {
    ElMessage.error('Failed to load data')
  } finally {
    loading.value = false
  }
}

const updateStatus = async (id: number, status: string) => {
  try {
    const { data } = await axios.put(`/api/devices/${id}`, { status })
    if (data.success) {
      ElMessage.success('Status updated')
      // Update local dashboard stats implicitly by refreshing or next time
    }
  } catch (e) {
    ElMessage.error('Failed to update status')
  }
}

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      submitting.value = true
      try {
        const { data } = await axios.post('/api/devices', form)
        if (data.success) {
          ElMessage.success('Device added successfully')
          dialogVisible.value = false
          formRef.value.resetFields()
          fetchData()
        }
      } catch (error) {
        ElMessage.error('Failed to add device')
      } finally {
        submitting.value = false
      }
    }
  })
}

onMounted(() => {
  fetchData()
})
</script>
