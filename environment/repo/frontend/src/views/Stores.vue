<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-lg font-semibold text-gray-800">Store Management</h3>
      <el-button type="primary" @click="dialogVisible = true" class="!bg-indigo-600 !border-indigo-600">
        <el-icon class="mr-2"><Plus /></el-icon> Add Store
      </el-button>
    </div>

    <el-table :data="stores" v-loading="loading" class="w-full" style="border-radius: 8px; overflow: hidden;">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="Store Name" min-width="150" />
      <el-table-column prop="address" label="Address" min-width="200" />
      <el-table-column prop="status" label="Status" width="120">
        <template #default="{ row }">
          <el-tag :type="row.status === 'OPEN' ? 'success' : 'danger'" effect="light" round>
            {{ row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="_count.devices" label="Devices" width="100" align="center" />
      <el-table-column label="Actions" width="120" fixed="right">
        <template #default="{ row }">
          <el-button type="danger" link @click="handleDelete(row.id)">
            Delete
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Add Store Dialog -->
    <el-dialog v-model="dialogVisible" title="Add New Store" width="500px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="Name" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="Address" prop="address">
          <el-input v-model="form.address" />
        </el-form-item>
        <el-form-item label="Status" prop="status">
          <el-select v-model="form.status" class="w-full">
            <el-option label="Open" value="OPEN" />
            <el-option label="Closed" value="CLOSED" />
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
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios'

const loading = ref(false)
const stores = ref([])
const dialogVisible = ref(false)
const submitting = ref(false)
const formRef = ref()

const form = reactive({
  name: '',
  address: '',
  status: 'OPEN'
})

const rules = {
  name: [{ required: true, message: 'Please input store name', trigger: 'blur' }],
  address: [{ required: true, message: 'Please input address', trigger: 'blur' }]
}

const fetchStores = async () => {
  loading.value = true
  try {
    const { data } = await axios.get('/api/stores')
    if (data.success) {
      stores.value = data.data
    }
  } catch (error) {
    ElMessage.error('Failed to load stores')
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid: boolean) => {
    if (valid) {
      submitting.value = true
      try {
        const { data } = await axios.post('/api/stores', form)
        if (data.success) {
          ElMessage.success('Store added successfully')
          dialogVisible.value = false
          formRef.value.resetFields()
          fetchStores()
        }
      } catch (error) {
        ElMessage.error('Failed to add store')
      } finally {
        submitting.value = false
      }
    }
  })
}

const handleDelete = async (id: number) => {
  try {
    await ElMessageBox.confirm('Are you sure to delete this store?', 'Warning', {
      type: 'warning',
      confirmButtonText: 'Yes',
      cancelButtonText: 'No'
    })
    const { data } = await axios.delete(`/api/stores/${id}`)
    if (data.success) {
      ElMessage.success('Deleted successfully')
      fetchStores()
    }
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error('Failed to delete store')
    }
  }
}

onMounted(() => {
  fetchStores()
})
</script>
