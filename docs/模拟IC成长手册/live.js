// Recheck the local shelf when a tab becomes active. Static deployments need no polling.
(() => {
  const local = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (!local) return;
  const page = document.documentElement.dataset.page;
  if (page && page !== "index") return;
  const revision = "bfb736ea0f638112110f";
  if (window.handbookVersion) {
    const playing = document.querySelector('.narrator:not([data-state="idle"])');
    if (revision !== window.handbookVersion && !playing && !document.querySelector('dialog[open],.tasks input:checked'))
      location.reload();
    return;
  }
  window.handbookVersion = revision;
  const src = document.currentScript.src;
  let checking = false;
  function check() {
    if (checking || document.hidden) return;
    checking = true;
    const script = document.createElement("script");
    script.src = src + "?check=" + Date.now();
    script.onload = script.onerror = () => { checking = false; script.remove(); };
    document.head.append(script);
  }
  window.addEventListener("focus", check);
  document.addEventListener("visibilitychange", check);
  setInterval(check, 4000);
})();
