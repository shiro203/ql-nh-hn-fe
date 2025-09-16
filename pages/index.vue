<template>
  <div class="container py-4">
    <h2 class="mb-3">Quản lý tòa nhà — Hà Nội</h2>


    <div class="flex gap-2 mb-3">
      <Button 
        label="Thêm tòa nhà" 
        icon="pi pi-plus" 
        @click="openAdd" 
      />
      <NuxtLink to="/map">
        <Button 
          label="Xem bản đồ" 
          icon="pi pi-map" 
          class="p-button-secondary" 
        />
      </NuxtLink>
    </div>


    <div class="mb-3">
      <InputText 
        v-model="searchQuery" 
        placeholder="Tìm kiếm theo tên, địa chỉ, người đại diện..." 
        class="w-full"
      />
    </div>


    <DataTable :value="filteredBuildings" responsiveLayout="scroll">
      <Column field="name" header="Tên" />
      <Column field="address" header="Địa chỉ" />
      <Column field="representative" header="Người đại diện" />
      <Column field="phone" header="Điện thoại" />
      <Column field="cccd" header="CCCD" />
      <Column field="cccdIssuedDate" header="Ngày cấp" />
      <Column field="lon" header="Kinh độ" />
      <Column field="lat" header="Vĩ độ" />

      <Column header="Hành động">
        <template #body="slotProps">
          <Button 
            icon="pi pi-pencil" 
            class="p-button-rounded p-button-text" 
            @click="openEdit(slotProps.data)" 
          />
          <Button 
            icon="pi pi-trash" 
            class="p-button-rounded p-button-text p-button-danger" 
            @click="onDelete(slotProps.data.id)" 
          />
        </template>
      </Column>
    </DataTable>

    <Dialog v-model:visible="dialogVisible" modal header="Thông tin tòa nhà" :style="{ width: '400px' }">
      <div class="p-fluid">
        <div class="field" v-for="field in fields" :key="field.key">
          <label>{{ field.label }}</label>
          <InputText
            v-model="(form as any)[field.key]"
            :type="field.type || 'text'"
            :class="{'p-invalid': errors[field.key]}"
          />
          <small v-if="errors[field.key]" class="p-error">{{ errors[field.key] }}</small>
        </div>
      </div>
      <template #footer>
        <Button label="Hủy" icon="pi pi-times" class="p-button-text" @click="dialogVisible=false" />
        <Button label="Lưu" icon="pi pi-check" @click="onSubmit" />
      </template>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import Swal from 'sweetalert2'
import InputText  from 'primevue/inputtext'
import type { Building } from '~/types/building'

const buildings = ref<Building[]>([])
const dialogVisible = ref(false)
const editingId = ref<string | null>(null)
const errors = ref<Record<string, string>>({})
const searchQuery = ref('')  // Biến lưu trữ giá trị tìm kiếm

const form = ref<Omit<Building, 'id'>>({
  name: '',
  address: '',
  representative: '',
  phone: '',
  cccd: '',
  cccdIssuedDate: '',
  lon: 0,
  lat: 0
})

const fields = [
  { key: 'name', label: 'Tên tòa nhà' },
  { key: 'address', label: 'Địa chỉ' },
  { key: 'representative', label: 'Người đại diện' },
  { key: 'phone', label: 'Điện thoại' },
  { key: 'cccd', label: 'CCCD' },
  { key: 'cccdIssuedDate', label: 'Ngày cấp', type: 'date' },
  { key: 'lon', label: 'Kinh độ', type: 'number' },
  { key: 'lat', label: 'Vĩ độ', type: 'number' }
]

function validateForm() {
  errors.value = {}

  if (!form.value.name) errors.value.name = 'Vui lòng nhập tên tòa nhà'
  if (!form.value.address) errors.value.address = 'Vui lòng nhập địa chỉ'
  if (!form.value.representative) errors.value.representative = 'Vui lòng nhập người đại diện'
  if (!form.value.phone) errors.value.phone = 'Vui lòng nhập số điện thoại'
  if (!form.value.cccd) errors.value.cccd = 'Vui lòng nhập CCCD'
  if (!form.value.cccdIssuedDate) errors.value.cccdIssuedDate = 'Vui lòng nhập ngày cấp'

  const phoneRegex = /^[0-9]{10,11}$/ 
  if (form.value.phone && !phoneRegex.test(form.value.phone)) {
    errors.value.phone = 'Số điện thoại không hợp lệ'
  }

  const cccdRegex = /^[0-9]{12}$/ 
  if (form.value.cccd && !cccdRegex.test(form.value.cccd)) {
    errors.value.cccd = 'CCCD không hợp lệ (12 chữ số)'
  }

  if (form.value.cccdIssuedDate && isNaN(Date.parse(form.value.cccdIssuedDate))) {
    errors.value.cccdIssuedDate = 'Ngày cấp không hợp lệ'
  }

  if (form.value.lon === null || isNaN(Number(form.value.lon)) || form.value.lon < -180 || form.value.lon > 180) {
    errors.value.lon = 'Kinh độ không hợp lệ (phải trong phạm vi -180 đến 180)'
  }
  if (form.value.lat === null || isNaN(Number(form.value.lat)) || form.value.lat < -90 || form.value.lat > 90) {
    errors.value.lat = 'Vĩ độ không hợp lệ (phải trong phạm vi -90 đến 90)'
  }

  return Object.keys(errors.value).length === 0
}

function resetForm() {
  form.value = {
    name: '',
    address: '',
    representative: '',
    phone: '',
    cccd: '',
    cccdIssuedDate: '',
    lon: 0,
    lat: 0
  }
}

function openAdd() {
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(item: Building) {
  editingId.value as any 
  const { id, ...rest } = item
  form.value = { ...rest }
  dialogVisible.value = true
}

async function onSubmit() {
  if (!validateForm()) {
    await Swal.fire('Lỗi', 'Vui lòng điền đầy đủ thông tin hợp lệ', 'error')
    return
  }

  const method = editingId.value ? 'PUT' : 'POST'
  const url = editingId.value ? `/api/buildings/${editingId.value}` : '/api/buildings'

  try {
    const payload = { 
      ...form.value, 
      lon: Number(form.value.lon), 
      lat: Number(form.value.lat) 
    }

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error('API error')

    await Swal.fire('Thành công', 'Đã lưu tòa nhà', 'success')
    dialogVisible.value = false
    await loadData()
  } catch (err) {
    console.error(err)
    await Swal.fire('Lỗi', 'Không thể lưu dữ liệu', 'error')
  }
}

async function onDelete(id: string) {
  const result = await Swal.fire({
    title: 'Xác nhận',
    text: 'Bạn có chắc muốn xóa?',
    icon: 'warning',
    showCancelButton: true
  })

  if (!result.isConfirmed) return

  try {
    const res = await fetch(`/api/buildings/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('API error')

    await Swal.fire('Đã xóa', 'Xóa thành công', 'success')
    await loadData()
  } catch (err) {
    console.error(err)
    await Swal.fire('Lỗi', 'Không thể xóa', 'error')
  }
}

async function loadData() {
  try {
    const res = await fetch('/api/buildings')
    const data = await res.json()
    buildings.value = Array.isArray(data) ? data : (data.data || [])
  } catch (err) {
    console.error(err)
    buildings.value = []
  }
}

// Lọc danh sách tòa nhà theo từ khóa tìm kiếm
const filteredBuildings = computed(() => {
  return buildings.value.filter(building => {
    const search = searchQuery.value.toLowerCase()
    return (
      building.name.toLowerCase().includes(search) ||
      building.address.toLowerCase().includes(search) ||
      building.representative.toLowerCase().includes(search)
    )
  })
})

onMounted(loadData)
</script>

