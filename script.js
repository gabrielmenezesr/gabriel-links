"use strict";

const themeKey = "gabriel-links-theme-v2";
const themeRoot = document.documentElement;

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    themeRoot.dataset.theme = savedTheme;
  }
} catch {
  // O tema padrão funciona também quando o navegador bloqueia o armazenamento.
}

document.addEventListener("DOMContentLoaded", () => {
  const themeButton = document.getElementById("theme-button");
  const themeLabel = document.getElementById("theme-label");

  function updateThemeLabel() {
    themeLabel.textContent = themeRoot.dataset.theme === "light" ? "Modo escuro" : "Modo claro";
  }

  themeButton.addEventListener("click", () => {
    const nextTheme = themeRoot.dataset.theme === "light" ? "dark" : "light";
    themeRoot.dataset.theme = nextTheme;
    updateThemeLabel();

    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // A escolha ainda funciona até a página ser fechada ou recarregada.
    }
  });
  updateThemeLabel();

  const avatar = document.getElementById("avatar-image");
  function showLoadedAvatar() {
    avatar.classList.toggle("is-loaded", avatar.naturalWidth > 0);
  }
  avatar.addEventListener("load", showLoadedAvatar);
  avatar.addEventListener("error", showLoadedAvatar);
  if (avatar.complete) showLoadedAvatar();

  const shareButton = document.getElementById("share-button");
  const shareLabel = document.getElementById("share-label");
  const copyStatus = document.getElementById("copy-status");
  const manualCopy = document.getElementById("manual-copy");
  const shareUrl = document.getElementById("share-url");
  const publicUrl = document.querySelector('link[rel="canonical"]').href;
  let feedbackTimer;

  function copyUsingSelection() {
    const field = document.createElement("textarea");
    field.value = publicUrl;
    field.readOnly = true;
    field.className = "sr-only";
    document.body.append(field);
    field.select();

    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }

  shareButton.addEventListener("click", async () => {
    let copied;
    window.clearTimeout(feedbackTimer);
    copyStatus.textContent = "";
    manualCopy.hidden = true;

    try {
      await navigator.clipboard.writeText(publicUrl);
      copied = true;
    } catch {
      copied = copyUsingSelection();
    }

    if (copied) {
      shareLabel.textContent = "Link copiado!";
      copyStatus.textContent = "Link copiado!";
      shareButton.focus();
      feedbackTimer = window.setTimeout(() => {
        shareLabel.textContent = "Copiar link";
        copyStatus.textContent = "";
      }, 2400);
      return;
    }

    shareLabel.textContent = "Copiar link";
    copyStatus.textContent = "Copie manualmente o endereço selecionado.";
    shareUrl.value = publicUrl;
    manualCopy.hidden = false;
    shareUrl.focus();
    shareUrl.select();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("toolbar").hidden = false;
});
