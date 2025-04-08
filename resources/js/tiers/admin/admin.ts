/**
 * admin.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, July 10, 2023 at 11:49 AM GMT+3
 *
 */ 

import "@scss/tiers/admin/admin.scss";
import "@/native";

// import { loadWorker } from '@/lib/worker';

// const {send, listen} = loadWorker(new URL("@/workers/test.worker.ts", import.meta.url));

// listen((data) => {
//   console.log('Data : ', data)
// })

// send("Hello Worker");

(() => {
  function main() {
    // TODO...
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      (await import("@/modules/theme"))?.initTheme?.();
      main();
    }
  });
})();
