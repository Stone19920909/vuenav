import Vue from 'vue'
import VueI18n from 'vue-i18n'
import zh from './langs/zh'
import en from './langs/en'

Vue.use(VueI18n)

const messages = {
  zh,
  en
}

const i18n = new VueI18n({
  locale: localStorage.getItem('language') || 'zh',
  messages,
  silentTranslationWarn: true
})

export default i18n
