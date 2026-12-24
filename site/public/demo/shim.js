/*
 * Stands in for the parts of Chrome that the extension uses, so its unchanged code can run on the
 * example page. Settings are kept in memory and are gone on reload.
 */
{
  const settings = { isPaused: true };
  const settingsListeners = [];
  const messageListeners = [];

  const save = (change) => {
    Object.assign(settings, change);
    for (const listener of settingsListeners) listener({}, "local");
    return Promise.resolve();
  };

  const extensionApi = {
    storage: {
      local: {
        get: async (defaults) => ({ ...defaults, ...settings }),
        set: save,
      },
      onChanged: {
        addListener: (listener) => settingsListeners.push(listener),
      },
    },
    runtime: {
      onMessage: { addListener: (listener) => messageListeners.push(listener) },
      sendMessage: async () => {},
      getURL: (path) => path,
    },
  };
  // Inside the product page the frame is as tall as the shop. Opened alone, the shop scrolls.
  if (parent !== window) document.documentElement.style.overflow = "hidden";

  window.chrome = Object.assign(window.chrome ?? {}, extensionApi);

  const report = () => {
    if (parent === window) return;
    let status;
    for (const listener of messageListeners) {
      listener("unfooled:status", {}, (reply) => (status = reply));
    }
    const reports = status?.reports;
    parent.postMessage(
      {
        unfooledDemo: "report",
        height: Math.ceil(document.body.getBoundingClientRect().height),
        prices: reports?.honestPrice?.count ?? 0,
        tricks: reports?.tricks?.count ?? 0,
        kinds: reports?.tricks?.kinds ?? {},
      },
      "*",
    );
  };

  let timer;
  const reportSoon = () => {
    clearTimeout(timer);
    timer = setTimeout(report, 60);
  };
  addEventListener("DOMContentLoaded", () => {
    new ResizeObserver(reportSoon).observe(document.body);
    new MutationObserver(reportSoon).observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
    });
  });

  // The page around the frame asks for a first report, and sends settings when a switch moves.
  addEventListener("message", ({ source, data }) => {
    if (source !== parent) return;
    if (data?.unfooledDemo === "save") save(data.change);
    if (data?.unfooledDemo) reportSoon();
  });

  // Wheel events stop at the edge of a frame. Handing them to the page keeps its smooth scrolling
  // going while the pointer is over the shop.
  let isSmooth = false;
  addEventListener("message", ({ source, data }) => {
    if (source === parent && data?.unfooledDemo === "hello")
      isSmooth = data.isSmooth;
  });
  addEventListener(
    "wheel",
    (event) => {
      if (!isSmooth || event.ctrlKey) return; // Ctrl and the wheel zooms
      event.preventDefault();
      const { deltaX, deltaY, deltaMode } = event;
      parent.postMessage(
        { unfooledDemo: "wheel", deltaX, deltaY, deltaMode },
        "*",
      );
    },
    { passive: false },
  );
}
