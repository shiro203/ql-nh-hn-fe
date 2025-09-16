<template>
  <div class="p-4">
    <h2>Bản đồ tòa nhà - Hà Nội</h2>
    <div id="map" style="height: 80vh"></div>
  </div>
</template>

<script setup lang="ts">
import L from 'leaflet'
import { onMounted } from 'vue'

onMounted(async () => {
  const map = L.map('map').setView([21.0278, 105.8342], 12)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map)

  const res = await fetch('/api/buildings')
  const data = await res.json()
  data.forEach((b: any) => {
    if (b.lat != null && b.lon != null) {
      const marker = L.marker([b.lat, b.lon]).addTo(map)
      const popup = `<b>${b.name}</b><br/>${b.address}<br/>Kinh độ: ${b.lon}<br/>Vĩ độ: ${b.lat}`
      marker.bindPopup(popup)
    }
  })
})
</script>
