import type { App } from 'vue'
import PrintLabel from './components/PrintLabel/PrintLabel.vue'

export { PrintLabel }

export default {
  install(app: App) {
    app.component('PrintLabel', PrintLabel)
  }
}
