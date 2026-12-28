/* Runs synchronously before paint to restore saved template without flash */
document.documentElement.classList.add("js");
try {
  const s = JSON.parse(localStorage.getItem("gk_template_v1") || "null");
  const r = document.documentElement;
  if (s && s.tpl) r.dataset.template = s.tpl;
  else if (!r.dataset.template) r.dataset.template = "bento";
} catch {}
