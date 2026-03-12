<template>
  <component
    :is="current"
    v-bind="{
      text1, value1,
      text2, value2,
      text3, value3,
      text4, value4,
      text5, value5,
      barcode, qrcode,
      fontSize,
      lineGapMm,
      barcodeWidth,
      barcodeHeight,
      qrcodeWidth,
      qrcodeHeight,
      labelWidthMm,
      labelHeightMm
    }"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Template1 from './Template1.vue'
import Template2 from './Template2.vue'
import Template3 from './Template3.vue'

const props = defineProps<{
  template: number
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

const current = computed(() => {
  if (props.template === 2) return Template2
  if (props.template === 3) return Template3
  return Template1
})
</script>
