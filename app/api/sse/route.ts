export async function GET(request: Request) {
  const encoder = new TextEncoder();
  let intervalId: ReturnType<typeof setInterval> | undefined;

  const stream = new ReadableStream({
    start(controller) {
      let tick = 0;

      const sendEvent = () => {
        tick += 1;
        const payload = {
          tick,
          timestamp: new Date().toISOString(),
          cpu: Number((22 + Math.random() * 48).toFixed(1)),
          memoryMb: Math.round(410 + Math.random() * 90),
          rps: Math.round(900 + Math.random() * 600),
        };
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };

      sendEvent();
      intervalId = setInterval(() => {
        if (request.signal.aborted) {
          if (intervalId) clearInterval(intervalId);
          controller.close();
          return;
        }
        sendEvent();
      }, 1200);

      request.signal.addEventListener("abort", () => {
        if (intervalId) clearInterval(intervalId);
        try {
          controller.close();
        } catch {
          // Stream may already be closed
        }
      });
    },
    cancel() {
      if (intervalId) clearInterval(intervalId);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
