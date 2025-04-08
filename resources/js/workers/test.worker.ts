import { slugify } from "@/lib/helper/strings";
const name: string = "Worker CND";

self.postMessage("Hello Dashboard...");

self.onmessage = (e: any) => {
  console.log("Message received from main script");
  const workerResult = `Result: ${e.data} :: ${slugify(name)}`;
  console.log("Posting message back to main script");
  postMessage(workerResult);
};

// function x(n) {
//   console.log(`Print #${n}`);
//   if (n < 1000) {
//     setTimeout(() => {
//       x(++n);
//     }, 1000);
//   }
// }

// x(1);
