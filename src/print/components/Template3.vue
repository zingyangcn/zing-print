<template>
  <div style="width:60mm;height:40mm;display:flex;align-items:center;justify-content:center;border:1px solid #000;">
    <div>模板3</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  text1: string
  value1: string
  text2: string
  value2: string
  text3: string
  value3: string
  text4: string
  value4: string
  text5: string
  value5: string
  barcode: string
  qrcode: string
  fontSize?: number
  lineGapMm?: number
  barcodeWidth?: number
  barcodeHeight?: number
  qrcodeWidth?: number
  qrcodeHeight?: number
  labelWidthMm?: number
  labelHeightMm?: number
}>()
</script>
