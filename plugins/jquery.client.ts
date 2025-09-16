// plugins/jquery.client.ts
import jQuery from 'jquery'
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin(() => {
  if (process.client) {
    if (!window.$) {
      window.$ = jQuery
      window.jQuery = jQuery
    }
  }
})
