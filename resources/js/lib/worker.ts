import { onUnmounted } from "vue";

export const loadWorker = (url: URL) => {
  const worker = new Worker(url, {type: 'module'});

  const send = (data: any) => worker.postMessage(data);

  const listen = (cb: (data: any) => void) => {
    worker.addEventListener("message", (e: MessageEvent) => {
      cb(e.data);
    });
  };

  onUnmounted(() => {
    worker.terminate();
  });

  return { send, listen };
};
