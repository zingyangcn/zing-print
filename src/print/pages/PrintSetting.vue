<template>
  <div style="margin:50px 0;padding:0 30px;width:100vw;margin-left:calc(50% - 50vw);box-sizing:border-box">
    <a-card :bordered="false" style="width:100%;margin-bottom:16px">
      <div style="margin-bottom:12px;font-size:18px;font-weight:600">打印设置</div>
      <a-space direction="vertical" style="width:100%">
        <a-space>
          <a-select
            v-model:value="selectedPrinter"
            :options="printerOptions"
            style="min-width:420px"
            placeholder="请选择打印机"
            :loading="loadingPrinters"
            allow-clear
            show-search
            option-filter-prop="label"
            :filter-option="filterPrinter"
          />
          <a-button :loading="loadingPrinters" @click="onRefreshPrinters">刷新列表</a-button>
          <a-button type="primary" :loading="savingPrinter" @click="onSavePrinter">保存</a-button>
        </a-space>
        <a-alert type="info" show-icon message="若未启动 QZ Tray，请先启动后再点击刷新列表/保存。" />
        <a-alert v-if="savedPrinterName" type="success" show-icon :message="`已保存默认打印机：${savedPrinterName}`" />
        <a-alert :type="qzConnected ? 'success' : 'error'" show-icon :message="qzConnected ? '🟢 打印服务已连接' : '🔴 打印服务未连接'" />
      </a-space>
    </a-card>

    <a-card :bordered="false" title="打印模板1设置" style="width:100%">
      <a-space direction="vertical" style="width:100%">
        <a-space>
          <div style="width:110px">字体大小</div>
          <a-input-number v-model:value="model.fontSize" :min="8" :max="28" :precision="0" style="width:240px" />
          <a-button @click="onPreview">预览</a-button>
          <a-button :loading="testingPrint" @click="onTestPrint">打印测试</a-button>
          <a-button type="primary" :loading="savingTemplate1" @click="onSaveTemplate1">保存</a-button>
        </a-space>

        <a-space>
          <div style="width:110px">标签尺寸</div>
          <a-input-number v-model:value="labelWidthMm" :min="10" :max="200" :precision="1" :step="0.1" style="width:115px" />
          <span>×</span>
          <a-input-number v-model:value="labelHeightMm" :min="10" :max="200" :precision="1" :step="0.1" style="width:115px" />
          <span>mm</span>
          <a-switch v-model:checked="model.keepLabelRatio" checked-children="等比例" un-checked-children="自由" />
        </a-space>

        <a-space>
          <div style="width:110px">字体上下间距</div>
          <a-input-number v-model:value="model.lineGapMm" :min="0" :max="3" :precision="1" :step="0.1" style="width:240px" />
          <span>mm</span>
        </a-space>

        <a-space>
          <div style="width:110px">条形码尺寸</div>
          <a-input-number v-model:value="model.barcodeWidth" :min="10" :max="60" :precision="0" style="width:115px" />
          <span>×</span>
          <a-input-number v-model:value="model.barcodeHeight" :min="6" :max="20" :precision="0" style="width:115px" />
          <span>mm</span>
        </a-space>

        <a-space>
          <div style="width:110px">二维码尺寸</div>
          <a-input-number v-model:value="model.qrcodeWidth" :min="10" :max="30" :precision="0" style="width:115px" />
          <span>×</span>
          <a-input-number v-model:value="model.qrcodeHeight" :min="10" :max="30" :precision="0" style="width:115px" />
          <span>mm</span>
        </a-space>
      </a-space>

      <div style="position:fixed;left:-9999px;top:-9999px">
        <LabelPrinter
          ref="labelPrinterRef"
          :template="1"
          text1="产品"
          value1="苹果"
          text2="批次"
          value2="A001"
          text3="日期"
          value3="2024-01-01"
          text4="规格"
          value4="500g"
          text5="产地"
          value5="山东"
          qrcode="123456789"
          barcode="123456789"
          :font-size="model.fontSize"
          :lineGapMm="model.lineGapMm"
          :barcode-width="model.barcodeWidth"
          :barcode-height="model.barcodeHeight"
          :qrcode-width="model.qrcodeWidth"
          :qrcode-height="model.qrcodeHeight"
          :label-width-mm="model.labelWidthMm"
          :label-height-mm="model.labelHeightMm"
        />
      </div>

      <a-modal v-model:open="previewOpen" title="标签预览" :footer="null" width="520px">
        <div style="display:flex;justify-content:center;padding:16px">
          <div style="display:flex;flex-direction:column;gap:12px;align-items:center">
            <div v-if="previewItems.length === 0" style="color:rgba(0,0,0,0.45)">暂无预览</div>
            <div
              v-else
              v-for="(it, idx) in previewItems"
              :key="idx"
              style="border:1px dashed #d9d9d9;padding:8px;background:#fff"
            >
              <LabelPrinter
                :template="1"
                :text1="it.text1"
                :value1="it.value1"
                :text2="it.text2"
                :value2="it.value2"
                :text3="it.text3"
                :value3="it.value3"
                :text4="it.text4"
                :value4="it.value4"
                :text5="it.text5"
                :value5="it.value5"
                :qrcode="it.qrcode"
                :barcode="it.barcode"
                :font-size="model.fontSize"
                :lineGapMm="model.lineGapMm"
                :barcode-width="model.barcodeWidth"
                :barcode-height="model.barcodeHeight"
                :qrcode-width="model.qrcodeWidth"
                :qrcode-height="model.qrcodeHeight"
                :label-width-mm="model.labelWidthMm"
                :label-height-mm="model.labelHeightMm"
              />
            </div>
          </div>
        </div>
      </a-modal>
    </a-card>

    <a-modal
      v-model:open="qzModalOpen"
      title="未检测到打印服务"
      :footer="null"
      :closable="false"
      :maskClosable="false"
      width="480px"
    >
      <div style="text-align:center;padding:24px 0">
        <ExclamationCircleFilled style="font-size:48px;color:#faad14;margin-bottom:16px" />
        <div style="font-size:16px;font-weight:500;margin-bottom:8px">无法连接 QZ Tray 打印服务</div>
        <div style="color:#666;margin-bottom:24px">请确保 QZ Tray 已安装并启动，或者下载安装。</div>
        <a-space size="middle">
          <a-button type="primary" size="large" @click="tryLaunchQZ">我已安装，尝试启动</a-button>
          <a-button size="large" @click="downloadQZ">未安装，去下载</a-button>
        </a-space>
        <div style="margin-top:16px">
          <a-button type="link" @click="onRefreshPrinters">已启动，点此重试</a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { ExclamationCircleFilled } from '@ant-design/icons-vue'
import { getConfig, saveConfig } from '../utils/printConfig'
import { connectQZ, printHTML, detectDriver, listPrinters } from '../utils/qz'
import LabelPrinter from '../components/LabelPrinter.vue'
import QRCode from 'qrcode'
import JsBarcode from 'jsbarcode'

const model = ref(getConfig())
const previewOpen = ref(false)
const previewItems = ref([
  { text1: '产品', value1: '苹果', text2: '批次', value2: 'A001', text3: '日期', value3: '2024-01-01', text4: '规格', value4: '500g', text5: '产地', value5: '山东', qrcode: '123456789', barcode: '123456789' }
])

const selectedPrinter = ref<string | undefined>(localStorage.getItem('default-printer') || undefined)
const printerOptions = ref<{ label: string; value: string }[]>([])
const loadingPrinters = ref(false)
const savingPrinter = ref(false)
const qzConnected = ref(false)
const qzModalOpen = ref(false)
const testingPrint = ref(false)
const savingTemplate1 = ref(false)
const labelPrinterRef = ref()

const BASE_RATIO = 40 / 60
const round1 = (n: number) => Math.round(n * 10) / 10

const labelWidthMm = computed({
  get: () => model.value.labelWidthMm,
  set: (v) => {
    const next = typeof v === 'number' && Number.isFinite(v) ? v : 60
    model.value.labelWidthMm = next
    if (model.value.keepLabelRatio) {
      model.value.labelHeightMm = round1(next * BASE_RATIO)
    }
  }
})

const labelHeightMm = computed({
  get: () => model.value.labelHeightMm,
  set: (v) => {
    const next = typeof v === 'number' && Number.isFinite(v) ? v : 40
    model.value.labelHeightMm = next
    if (model.value.keepLabelRatio) {
      model.value.labelWidthMm = round1(next / BASE_RATIO)
    }
  }
})

watch(
  () => model.value.keepLabelRatio,
  (on) => {
    if (on) {
      model.value.labelHeightMm = round1(model.value.labelWidthMm * BASE_RATIO)
    }
  }
)

function filterPrinter(input: string, option: any) {
  return (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
}

async function onRefreshPrinters() {
  loadingPrinters.value = true
  try {
    await connectQZ()
    qzConnected.value = true
    const list = await listPrinters()
    printerOptions.value = list.map((n) => ({ label: n, value: n }))
  } catch {
    qzConnected.value = false
    qzModalOpen.value = true
  } finally {
    loadingPrinters.value = false
  }
}

function onSavePrinter() {
  savingPrinter.value = true
  try {
    if (selectedPrinter.value) {
      localStorage.setItem('default-printer', selectedPrinter.value)
    } else {
      localStorage.removeItem('default-printer')
    }
  } finally {
    savingPrinter.value = false
  }
}

const savedPrinterName = computed(() => localStorage.getItem('default-printer') || '')

function onPreview() {
  previewOpen.value = true
}

function onSaveTemplate1() {
  savingTemplate1.value = true
  try {
    saveConfig(model.value)
  } finally {
    savingTemplate1.value = false
  }
}

function mmToPx(mm: number) {
  return Math.round((mm / 25.4) * 96)
}

async function buildHtml() {
  const cfg = model.value
  const qr = await QRCode.toDataURL('123456789', { margin: 0, width: mmToPx(cfg.qrcodeWidth) })
  const canvas = document.createElement('canvas')
  JsBarcode(canvas, '123456789', { width: 2, height: mmToPx(cfg.barcodeHeight), displayValue: false, margin: 0 })
  const bar = canvas.toDataURL('image/png')
  const style = `
    <style>
    .label { width:${cfg.labelWidthMm}mm; height:${cfg.labelHeightMm}mm; box-sizing:border-box; padding:4mm; border:1px solid #000; font-size:${cfg.fontSize}px; background:#fff; display:flex; flex-direction:column; }
    .grid { display:grid; grid-template-columns:1fr ${cfg.qrcodeWidth}mm; gap:${cfg.lineGapMm}mm; }
    .row { display:flex; gap:2mm; }
    .barcode { display:flex; align-items:center; justify-content:center; margin-top:auto; }
    </style>
  `
  const html = `
    <div class="label">
      <div class="grid">
        <div>
          <div class="row"><span>产品:</span><span>苹果</span></div>
          <div class="row"><span>批次:</span><span>A001</span></div>
          <div class="row"><span>日期:</span><span>2024-01-01</span></div>
          <div class="row"><span>规格:</span><span>500g</span></div>
          <div class="row"><span>产地:</span><span>山东</span></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:center;">
          <img src="${qr}" style="width:${cfg.qrcodeWidth}mm;height:${cfg.qrcodeHeight}mm" />
        </div>
      </div>
      <div class="barcode">
        <img src="${bar}" style="width:${cfg.barcodeWidth}mm;height:${cfg.barcodeHeight}mm" />
      </div>
    </div>
  `
  return style + html
}

async function onTestPrint() {
  testingPrint.value = true
  try {
    await connectQZ()
    const html = await buildHtml()
    const def = localStorage.getItem('default-printer') || undefined
    await printHTML(html, def)
  } catch {
    qzModalOpen.value = true
  } finally {
    testingPrint.value = false
  }
}

function tryLaunchQZ() {
  onRefreshPrinters()
}

function downloadQZ() {
  window.open('https://qz.io/download/', '_blank')
}

onMounted(() => {
  onRefreshPrinters()
})
</script>
