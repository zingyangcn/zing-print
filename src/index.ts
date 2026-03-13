import type { App } from 'vue'
import PrintLabel from './components/PrintLabel/PrintLabel.vue'
import LabelPrinter from './print/components/LabelPrinter.vue'
import Template1 from './print/components/Template1.vue'
import Template2 from './print/components/Template2.vue'
import Template3 from './print/components/Template3.vue'
import PrintSetting from './print/pages/PrintSetting.vue'

export * from './print/utils/qz'
export * from './print/utils/printConfig'

export { PrintLabel, LabelPrinter, Template1, Template2, Template3, PrintSetting }

export default {
  install(app: App) {
    app.component('PrintLabel', PrintLabel)
    app.component('LabelPrinter', LabelPrinter)
    app.component('Template1', Template1)
    app.component('Template2', Template2)
    app.component('Template3', Template3)
    app.component('PrintSetting', PrintSetting)
  }
}
