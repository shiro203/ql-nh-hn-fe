<template>
  <div class="building-form">
    <h3>{{ isEdit ? 'Cập nhật tòa nhà' : 'Thêm tòa nhà mới' }}</h3>
    <form @submit.prevent="submitForm" class="p-fluid">

      <div class="field">
        <label for="name">Tên tòa nhà</label>
        <InputText id="name" v-model="form.name" required />
      </div>

      <div class="field">
        <label for="address">Địa chỉ</label>
        <InputText id="address" v-model="form.address" required />
      </div>

      <div class="field">
        <label for="representative">Người đại diện</label>
        <InputText id="representative" v-model="form.representative" />
      </div>

      <div class="field">
        <label for="phone">Điện thoại</label>
        <InputText id="phone" v-model="form.phone" />
      </div>

      <div class="field">
        <label for="cccd">CCCD</label>
        <InputText id="cccd" v-model="form.cccd" />
      </div>

      <div class="field">
        <label for="cccdIssuedDate">Ngày cấp</label>
        <Calendar id="cccdIssuedDate" v-model="form.cccdIssuedDate" dateFormat="yy-mm-dd" showIcon />
      </div>

      <div class="field">
        <label for="longitude">Kinh độ</label>
        <InputNumber id="longitude" v-model="form.longitude" inputId="longitude" mode="decimal" :step="0.000001" />
      </div>

      <div class="field">
        <label for="latitude">Vĩ độ</label>
        <InputNumber id="latitude" v-model="form.latitude" inputId="latitude" mode="decimal" :step="0.000001" />
      </div>

      <div class="p-mt-3">
        <Button type="submit" :label="isEdit ? 'Cập nhật' : 'Thêm'" icon="pi pi-check" class="p-button-primary" />
        <Button type="button" label="Hủy" icon="pi pi-times" class="p-button-secondary p-ml-2" @click="cancel" />
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, watch, defineEmits, defineProps } from 'vue'
import InputText from 'primevue/inputtext'
import Calendar from 'primevue/calendar'
import InputNumber from 'primevue/inputnumber'
import Button from 'primevue/button'

interface Building {
  id?: number |null
  name: string
  address: string
  representative?: string
  phone?: string
  cccd?: string
  cccdIssuedDate?: Date | null 
  longitude?: number
  latitude?: number
}

const props = defineProps<{
  modelValue?: Building | null
}>()

const emit = defineEmits(['update:modelValue', 'submit', 'cancel'])

const form = reactive<Building>({
  id: undefined,
  name: '',
  address: '',
  representative: '',
  phone: '',
  cccd: '',
  cccdIssuedDate: null,
  longitude: undefined,
  latitude: undefined
})

const isEdit = computed(() => !!form.id)

watch(() => props.modelValue, (val) => {
  if (val) {
    Object.assign(form, val)
  } else {
    resetForm()
  }
}, { immediate: true })

function submitForm() {
  emit('submit', { ...form })
}

function resetForm() {
  form.id = undefined
  form.name = ''
  form.address = ''
  form.representative = ''
  form.phone = ''
  form.cccd = ''
  form.cccdIssuedDate = null
  form.longitude = undefined
  form.latitude = undefined
}

function cancel() {
  emit('cancel')
}
</script>

<style scoped>
.building-form {
  max-width: 600px;
  margin: 2rem auto;
}
.field {
  margin-bottom: 1.25rem;
}
</style>
