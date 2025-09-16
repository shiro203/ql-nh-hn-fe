<template>
  <div>
    <!-- Search Bar -->
    <div class="p-inputgroup mb-3">
      <InputText 
        v-model="q" 
        @input="onSearch" 
        placeholder="Tìm theo tên, địa chỉ, người đại diện, CCCD" 
      />
      <Button 
        icon="pi pi-times" 
        label="Xóa" 
        severity="secondary" 
        @click="clearSearch"
      />
    </div>

    <!-- Table -->
    <DataTable 
      :value="paged" 
      responsiveLayout="scroll"
      class="p-datatable-sm"
    >
      <template #empty>
        <div class="text-center">Không có dữ liệu</div>
      </template>

      <Column field="name" header="Tên tòa nhà" />
      <Column field="address" header="Địa chỉ" />
      <Column field="representative" header="Người đại diện" />
      <Column field="phone" header="Điện thoại" />
      <Column field="cccd" header="CCCD" />
      <Column header="Ngày cấp">
        <template #body="slotProps">
          {{ formatDate(slotProps.data.cccdIssuedDate) }}
        </template>
      </Column>
      <Column field="lon" header="Kinh độ" />
      <Column field="lat" header="Vĩ độ" />
      <Column header="Hành động" style="width:160px">
        <template #body="slotProps">
          <Button 
            icon="pi pi-pencil" 
            class="p-button-sm p-button-info me-2" 
            @click="$emit('edit', slotProps.data.id)" 
          />
          <Button 
            icon="pi pi-trash" 
            class="p-button-sm p-button-danger" 
            @click="confirmDelete(slotProps.data.id)" 
          />
        </template>
      </Column>
    </DataTable>

    <!-- Pagination -->
    <Paginator 
      v-if="totalPages > 1"
      :rows="pageSize"
      :totalRecords="filtered.length"
      :first="(page - 1) * pageSize"
      @page="onPageChange"
      :rowsPerPageOptions="[8, 10, 20]"
      template="PrevPageLink PageLinks NextPageLink"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Swal from 'sweetalert2'

// PrimeVue Components
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Paginator from 'primevue/paginator'

// Kiểu dữ liệu Building (giả định bạn đã định nghĩa sẵn trong types/building.ts)
import type { Building } from '~/types/building'

// Props từ component cha
const props = defineProps<{
  buildings: Building[]
  searchQuery?: string
  pageSize?: number
}>()

const emit = defineEmits(['edit', 'delete', 'search'])

// Tìm kiếm
const q = ref(props.searchQuery ?? '')
watch(() => props.searchQuery, (val) => {
  q.value = val ?? ''
})

// Lọc dữ liệu
const filtered = computed(() => {
  const search = q.value.toLowerCase().trim()
  if (!search) return props.buildings

  return props.buildings.filter((b: Building) =>
    b.name?.toLowerCase().includes(search) ||
    b.address?.toLowerCase().includes(search) ||
    b.representative?.toLowerCase().includes(search) ||
    b.cccd?.toLowerCase().includes(search)
  )
})

// Phân trang
const page = ref(1)
const pageSize = props.pageSize ?? 8

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))

const paged = computed(() => {
  const start = (page.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

function onPageChange(event: any) {
  page.value = Math.floor(event.first / pageSize) + 1
}

function onSearch() {
  emit('search', q.value)
  page.value = 1
}

function clearSearch() {
  q.value = ''
  emit('search', '')
  page.value = 1
}

// Format ngày
function formatDate(date?: string) {
  if (!date) return ''
  try {
    return new Date(date).toLocaleDateString('vi-VN') // hoặc en-US tùy nhu cầu
  } catch {
    return date
  }
}

// Xác nhận xóa
function confirmDelete(id: string) {
  Swal.fire({
    title: 'Xác nhận',
    text: 'Bạn có chắc muốn xóa tòa nhà này?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Xóa',
    cancelButtonText: 'Hủy'
  }).then(result => {
    if (result.isConfirmed) {
      emit('delete', id)
    }
  })
}
</script>

<style scoped>
.text-center {
  text-align: center;
}
</style>
