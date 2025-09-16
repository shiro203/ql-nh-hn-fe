import jQuery from "jquery";
import "datatables.net";
import "datatables.net-dt/css/dataTables.dataTables.css";
import { defineNuxtPlugin } from "#app";

export default defineNuxtPlugin(() => {
  if (process.client) {
    (window as any).$ = jQuery;
    (window as any).jQuery = jQuery;
  }

  return {
    provide: {
      jQuery 
    }
  };
});
