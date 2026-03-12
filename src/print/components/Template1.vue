<template>
  <div class="label-root" :style="rootStyle">
    <div class="grid" :style="{ rowGap: lineGap, gridTemplateColumns: gridCols }">
      <div class="left">
        <div class="row"><span class="k">{{ props.text1 }}</span><span class="v">{{ props.value1 }}</span></div>
        <div class="row"><span class="k">{{ props.text2 }}</span><span class="v">{{ props.value2 }}</span></div>
        <div class="row"><span class="k">{{ props.text3 }}</span><span class="v">{{ props.value3 }}</span></div>
        <div class="row"><span class="k">{{ props.text4 }}</span><span class="v">{{ props.value4 }}</span></div>
        <div class="row"><span class="k">{{ props.text5 }}</span><span class="v">{{ props.value5 }}</span></div>
      </div>
      <div class="right">
        <img v-if="qrDataUrl" :src="qrDataUrl" :style="qrStyle" />
      </div>
    </div>
    <div class="barcode">
      <img v-if="barDataUrl" :src="barDataUrl" :style="barStyle" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watchEffect, ref } from 'vue'
import QRCode from 'qrcode'
import JsBarcode from 'jsbarcode'

const props = defineProps<{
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

const mmToPx = (mm: number) => Math.round((mm / 25.4) * 96)

const qrDataUrl = ref<string>('')
const barDataUrl = ref<string>('')

watchEffect(async () => {
  if (props.qrcode) {
    const w = mmToPx(props.qrcodeWidth ?? 30)
    qrDataUrl.value = await QRCode.toDataURL(props.qrcode, { margin: 0, width: w })
  } else {
    qrDataUrl.value = ''
  }
})

watchEffect(async () => {
  if (props.barcode) {
    const canvas = document.createElement('canvas')
    JsBarcode(canvas, props.barcode, { width: 2, height: mmToPx(props.barcodeHeight ?? 12), displayValue: false, margin: 0 })
    barDataUrl.value = canvas.toDataURL('image/png')
  } else {
    barDataUrl.value = ''
  }
})

const rootStyle = computed(() => ({
  width: `${props.labelWidthMm ?? 60}mm`,
  height: `${props.labelHeightMm ?? 40}mm`,
  fontSize: `${props.fontSize ?? 12}px`,
  padding: '4mm',
  border: '1px solid #000'
}))

const lineGap = computed(() => `${props.lineGapMm ?? 1}mm`)

const gridCols = computed(() => `1fr ${props.qrcodeWidth ?? 20}mm`)

const qrStyle = computed(() => ({
  width: `${props.qrcodeWidth ?? 20}mm`,
  height: `${props.qrcodeHeight ?? 20}mm`
}))

const barStyle = computed(() => ({
  width: `${props.barcodeWidth ?? 50}mm`,
  height: `${props.barcodeHeight ?? 12}mm`
}))
</script>

<style scoped>
.label-root {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 3mm;
  background: #fff;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 2mm;
}
.left {
  display: flex;
  flex-direction: column;
}
.row {
  display: flex;
  gap: 2mm;
}
.k {
  font-weight: 600;
}
.v {
  flex: 1;
}
.right {
  display: flex;
  align-items: center;
  justify-content: center;
}
.barcode {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: auto;
}
</style>
