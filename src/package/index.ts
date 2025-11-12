import type { App } from 'vue'
import MdEditor from './components/MdEditor.vue'
import MdPreview from './components/MdPreview.vue'

MdEditor.install = (app: App) => {
  app.component('MdEditor', MdEditor)
}
MdPreview.install = (app: App) => {
  app.component('MdPreview', MdPreview)
}

export {
  MdEditor,
  MdPreview
}
