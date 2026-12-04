(() => {
  const landing = document.getElementById("landing");
  const journey = document.getElementById("journey");
  const coverPage = document.getElementById("coverPage");
  const coverScreen = document.querySelector(".cover-screen");
  const poster = document.querySelector(".poster");
  const startBtn = document.getElementById("startBtn");
  const ratioChoices = Array.from(document.querySelectorAll(".ratio-choice"));
  const ratioNext = document.getElementById("ratioNext");
  const coverCanvas = document.getElementById("coverCanvas");
  const coverPlaceholder = document.getElementById("coverPlaceholder");
  const coverImage = document.getElementById("coverImage");
  const cropConfirmBtn = document.getElementById("cropConfirmBtn");
  const coverDragHint = document.getElementById("coverDragHint");
  const textLayerHost = document.getElementById("textLayerHost");
  const uploadBtn = document.getElementById("uploadBtn");
  const imageInput = document.getElementById("imageInput");
  const addTextBtn = document.getElementById("addTextBtn");
  const randomBtn = document.getElementById("randomBtn");
  const textPanel = document.getElementById("textPanel");
  const fontFamilySelect = document.getElementById("fontFamilySelect");
  const fontSizeInput = document.getElementById("fontSizeInput");
  const textColorBatches = document.getElementById("textColorBatches");
  const textShadeInput = document.getElementById("textShadeInput");
  const bgColorBatches = document.getElementById("bgColorBatches");
  const bgShadeInput = document.getElementById("bgShadeInput");
  const bgOpacityInput = document.getElementById("bgOpacityInput");
  const boldBtn = document.getElementById("boldBtn");
  const italicBtn = document.getElementById("italicBtn");
  const underlineBtn = document.getElementById("underlineBtn");
  const backToRatioBtn = document.getElementById("backToRatioBtn");
  const enterCalendarBtn = document.getElementById("enterCalendarBtn");
  const ratioProgressFill = document.getElementById("ratioProgressFill");
  const coverProgressFill = document.getElementById("coverProgressFill");

  const colorBatches = [
    { id: 1, name: "雾灰暖棕", dot: "#8d7463", colors: ["#2b2b2b", "#4a4039", "#6f6258", "#8d7463", "#a8907c", "#c0a994", "#d4c1ae", "#e5d6c6", "#f2e8dc", "#fff8f2"] },
    { id: 2, name: "豆沙粉", dot: "#c99f93", colors: ["#7a5249", "#966860", "#b07f74", "#c99f93", "#d9aaa3", "#e2b8af", "#e8c4ba", "#f0d3cb", "#f6e2db", "#fbf0eb"] },
    { id: 3, name: "暖杏橘", dot: "#e8b7a2", colors: ["#9a5f45", "#b57558", "#c98a6d", "#d99a7d", "#e8b7a2", "#efc4b0", "#f3d0bf", "#f7dccf", "#fae8df", "#fdf3ee"] },
    { id: 4, name: "烟灰紫", dot: "#9584a4", colors: ["#5c5168", "#70647c", "#847590", "#9584a4", "#a696b4", "#b4a6bd", "#c2b5c9", "#cfc5d5", "#dcd5e0", "#ebe7ee"] },
    { id: 5, name: "鼠尾草绿", dot: "#9aaa92", colors: ["#4f5c52", "#667568", "#7f8f88", "#8f9f90", "#9aaa92", "#aab89f", "#b7c4ad", "#c7d1bf", "#d7dfd1", "#e8ece4"] },
    { id: 6, name: "雾蓝灰", dot: "#9db4bd", colors: ["#4d6068", "#647880", "#788f9a", "#8ba2ab", "#9db4bd", "#adc1c8", "#bdced3", "#cddae0", "#dde7eb", "#eef3f5"] },
    { id: 7, name: "燕麦米白", dot: "#d8c7b8", colors: ["#7a6b5c", "#948372", "#ad9a88", "#c0ad9b", "#d0bead", "#d8c7b8", "#e2d4c7", "#ebe0d5", "#f3ebe3", "#faf5f0"] },
    { id: 8, name: "浅驼奶茶", dot: "#c4a77d", colors: ["#7a6648", "#947c58", "#ad946a", "#c0a678", "#cbb58a", "#d6c48f", "#e0d0a5", "#e9dcb8", "#f1e7cb", "#f8f1de"] },
    { id: 9, name: "莫兰迪红", dot: "#c27d78", colors: ["#7a4542", "#955855", "#b06c68", "#c27d78", "#d08f8a", "#dba19c", "#e5b3ae", "#edc5c1", "#f4d7d4", "#fae9e7"] },
    { id: 10, name: "青瓷灰绿", dot: "#8fa8a0", colors: ["#455853", "#5c716a", "#738a82", "#8fa8a0", "#a0b6af", "#b1c4be", "#c2d2cd", "#d3dfdb", "#e3ebe8", "#f1f5f3"] },
  ];
  const fontFamilies = {
    yuanti: '"Yuanti SC", "PingFang SC", sans-serif',
    heiti: '"PingFang SC", "Hiragino Sans GB", sans-serif',
    songti: '"Songti SC", "Noto Serif SC", serif',
    hand: '"ZCOOL KuaiLe", "Klee One", "Noto Serif SC", sans-serif',
    brush: '"Ma Shan Zheng", "Zhi Mang Xing", "Kaiti SC", cursive',
    klee: '"Klee One", "Noto Serif SC", serif',
    enSerif: '"Lora", "Noto Serif SC", serif',
    enElegant: '"Playfair Display", "Noto Serif SC", serif',
    enRound: '"Quicksand", "PingFang SC", sans-serif',
    enHand: '"Caveat", "Klee One", cursive',
  };
  const randomFallbacks = [
    "linear-gradient(132deg, rgba(255,248,242,.64) 0 22%, transparent 22% 100%), linear-gradient(28deg, transparent 0 48%, rgba(255,255,255,.34) 48% 59%, transparent 59% 100%), repeating-linear-gradient(90deg, rgba(255,255,255,.16) 0 1px, transparent 1px 7px), linear-gradient(160deg, #f2d6c8 0%, #c9d9d9 54%, #f8eadf 100%)",
    "linear-gradient(145deg, rgba(255,250,243,.48) 0 30%, transparent 30% 100%), linear-gradient(205deg, transparent 0 42%, rgba(143,126,151,.18) 42% 60%, transparent 60% 100%), repeating-linear-gradient(0deg, rgba(94,74,61,.045) 0 1px, transparent 1px 8px), linear-gradient(165deg, #f7e3d7 0%, #d7b7a9 48%, #879b8b 100%)",
    "linear-gradient(118deg, rgba(255,255,255,.42) 0 18%, transparent 18% 100%), linear-gradient(36deg, transparent 0 50%, rgba(232,123,92,.18) 50% 67%, transparent 67% 100%), repeating-linear-gradient(90deg, rgba(255,255,255,.12) 0 1px, transparent 1px 6px), linear-gradient(155deg, #efe1d4 0%, #aabfc6 46%, #e8b49f 100%)",
    "linear-gradient(150deg, rgba(255,246,223,.54) 0 26%, transparent 26% 100%), linear-gradient(32deg, transparent 0 46%, rgba(111,128,102,.2) 46% 64%, transparent 64% 100%), repeating-linear-gradient(0deg, rgba(255,255,255,.14) 0 1px, transparent 1px 6px), linear-gradient(165deg, #f8d9c9 0%, #d9c3b8 50%, #9584a4 100%)",
  ];
  const curatedCoverPhotos = [
    "./assets/covers/cover-01.jpg",
    "./assets/covers/cover-02.jpg",
    "./assets/covers/cover-03.jpg",
    "./assets/covers/cover-04.jpg",
    "./assets/covers/cover-05.jpg",
    "./assets/covers/cover-06.jpg",
    "./assets/covers/cover-07.jpg",
    "./assets/covers/cover-08.jpg",
  ];

  let entering = false;
  let selectedRatio = null;
  let selectedText = null;
  let textId = 0;
  let coverReady = false;
  let cropMode = false;
  let randomSeed = Date.now();
  let activeTextBatchId = 1;
  let activeBgBatchId = 3;
  let activeTextShade = 0;
  let activeBgShade = 4;
  let coverEditMode = "onboard";
  let coverEditDone = null;
  let coverBackgroundCss = "";
  let restoreCoverConfirmed = false;

  function enterJourney() {
    if (entering) return;
    entering = true;
    startBtn.classList.add("is-spinning");
    poster.classList.add("is-entering");

    window.setTimeout(() => {
      landing.classList.add("is-leaving");
      journey.classList.add("is-active");
      journey.setAttribute("aria-hidden", "false");
      landing.setAttribute("aria-hidden", "true");
    }, 760);
  }

  function selectRatio(choice) {
    selectedRatio = choice.dataset.ratio;
    journey.classList.add("has-selection");
    ratioProgressFill.style.setProperty("--progress", "33%");
    ratioNext.disabled = false;
    ratioNext.classList.add("is-active");

    ratioChoices.forEach((item) => {
      const isSelected = item === choice;
      item.classList.toggle("is-selected", isSelected);
      item.classList.toggle("is-dimmed", !isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
  }

  function showCoverEditor() {
    if (!selectedRatio) return;
    coverCanvas.classList.toggle("ratio-square", selectedRatio === "1:1");
    coverCanvas.classList.toggle("ratio-portrait", selectedRatio === "3:4");
    coverProgressFill.style.setProperty("--progress", "66%");
    enterCalendarBtn.textContent = "进入日历";
    journey.classList.remove("is-active");
    journey.setAttribute("aria-hidden", "true");
    coverPage.classList.add("is-active");
    coverPage.setAttribute("aria-hidden", "false");
    if (!coverImage.hidden) startCoverCrop();
  }

  function backToRatio() {
    if (coverEditMode === "edit") {
      coverPage.classList.remove("is-active");
      coverPage.setAttribute("aria-hidden", "true");
      const done = coverEditDone;
      coverEditDone = null;
      coverEditMode = "onboard";
      resetCoverChrome();
      const appShellEl = document.getElementById("appShell");
      if (appShellEl) {
        appShellEl.classList.add("is-active");
        appShellEl.setAttribute("aria-hidden", "false");
      }
      if (done) done(null);
      return;
    }
    coverProgressFill.style.setProperty("--progress", "33%");
    coverPage.classList.remove("is-active");
    coverPage.setAttribute("aria-hidden", "true");
    journey.classList.add("is-active");
    journey.setAttribute("aria-hidden", "false");
  }

  function setCoverReady(isReady) {
    coverReady = isReady;
    enterCalendarBtn.disabled = !coverReady;
    enterCalendarBtn.classList.toggle("is-active", coverReady);
  }

  function finishCoverCrop() {
    cropMode = false;
    coverCanvas.classList.remove("is-cropping", "is-dragging-cover");
    cropConfirmBtn.hidden = false;
    cropConfirmBtn.classList.add("is-confirmed");
    cropConfirmBtn.setAttribute("aria-label", "已确认封面");
    coverDragHint.hidden = true;
    setCoverReady(true);
  }

  function startCoverCrop() {
    cropMode = true;
    coverCanvas.classList.add("is-cropping");
    cropConfirmBtn.hidden = false;
    cropConfirmBtn.classList.remove("is-confirmed");
    cropConfirmBtn.setAttribute("aria-label", "确认封面");
    coverDragHint.hidden = false;
    setCoverReady(false);
  }

  function setCoverPhoto(src) {
    restoreCoverConfirmed = false;
    coverBackgroundCss = "";
    coverCanvas.style.backgroundImage = "";
    coverImage.hidden = false;
    coverImage.style.opacity = "0";
    coverImage.style.setProperty("--cover-x", "50%");
    coverImage.style.setProperty("--cover-y", "50%");
    coverPlaceholder.textContent = "图片加载中...";
    coverPlaceholder.classList.remove("is-hidden");
    cropConfirmBtn.hidden = true;
    cropConfirmBtn.classList.remove("is-confirmed");
    coverDragHint.hidden = true;
    coverCanvas.classList.remove("is-cropping", "is-dragging-cover");
    setCoverReady(false);
    coverImage.src = src;
  }

  function setCoverBackground(value) {
    restoreCoverConfirmed = false;
    cropMode = false;
    coverBackgroundCss = value || "";
    coverImage.style.opacity = "0";
    coverImage.hidden = true;
    coverImage.removeAttribute("src");
    coverCanvas.style.backgroundImage = value;
    coverPlaceholder.classList.add("is-hidden");
    cropConfirmBtn.hidden = true;
    cropConfirmBtn.classList.remove("is-confirmed");
    coverDragHint.hidden = true;
    coverCanvas.classList.remove("is-cropping", "is-dragging-cover");
    setCoverReady(true);
  }

  function serializeCoverTexts() {
    return Array.from(textLayerHost.querySelectorAll(".cover-text")).map((el) => ({
      text: el.dataset.text || "",
      fontFamily: el.dataset.fontFamily || "yuanti",
      fontSize: Number(el.dataset.fontSize || 24),
      color: el.dataset.color || "#2b2b2b",
      bgColor: el.dataset.bgColor || "#e8b7a2",
      bgOpacity: Number(el.dataset.bgOpacity || 0),
      bold: el.dataset.bold === "true",
      italic: el.dataset.italic === "true",
      underline: el.dataset.underline === "true",
      x: parseFloat(el.style.getPropertyValue("--x")) || 50,
      y: parseFloat(el.style.getPropertyValue("--y")) || 50,
      width: parseFloat(el.style.getPropertyValue("--text-width")) || 72,
    }));
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      if (!src) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function makeCoverThumb() {
    const width = 360;
    const height = selectedRatio === "1:1" ? 360 : Math.round((360 * 4) / 3);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f7f1ea";
    ctx.fillRect(0, 0, width, height);

    if (coverBackgroundCss) {
      const gradientMatch = coverBackgroundCss.match(/linear-gradient\([^)]+\)/g);
      if (gradientMatch && gradientMatch.length) {
        const last = gradientMatch[gradientMatch.length - 1];
        const colors = Array.from(last.matchAll(/#([0-9a-fA-F]{3,8})/g)).map((m) => m[0]);
        if (colors.length >= 2) {
          const gradient = ctx.createLinearGradient(0, 0, width * 0.2, height);
          colors.forEach((color, index) => {
            gradient.addColorStop(index / Math.max(colors.length - 1, 1), color);
          });
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, width, height);
        }
      }
    }

    if (!coverImage.hidden && coverImage.getAttribute("src")) {
      const img = await loadImage(coverImage.currentSrc || coverImage.src);
      if (img) {
        const scale = Math.max(width / img.width, height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const pos = getCoverPosition();
        const x = (pos.x / 100) * (width - w);
        const y = (pos.y / 100) * (height - h);
        ctx.drawImage(img, x, y, w, h);
      }
    }

    serializeCoverTexts().forEach((text) => {
      const fontSize = Math.max(10, Math.round(text.fontSize * (width / Math.max(coverCanvas.clientWidth || 280, 1))));
      ctx.save();
      ctx.translate((text.x / 100) * width, (text.y / 100) * height);
      ctx.font = `${text.italic ? "italic " : ""}${text.bold ? 700 : 400} ${fontSize}px ${fontFamilies[text.fontFamily] || fontFamilies.yuanti}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (text.bgOpacity > 0) {
        const [r, g, b] = hexToRgb(text.bgColor);
        const metrics = ctx.measureText(text.text || "");
        const padX = fontSize * 0.28;
        const padY = fontSize * 0.22;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${text.bgOpacity / 100})`;
        ctx.fillRect(-metrics.width / 2 - padX, -fontSize / 2 - padY, metrics.width + padX * 2, fontSize + padY * 2);
      }
      ctx.fillStyle = text.color;
      ctx.fillText(text.text || "", 0, 0);
      ctx.restore();
    });

    return canvas.toDataURL("image/jpeg", 0.86);
  }

  async function captureCoverState() {
    const imageSrc = !coverImage.hidden ? (coverImage.getAttribute("src") || null) : null;
    const thumbDataUrl = await makeCoverThumb();
    return {
      id: "main",
      ratio: selectedRatio || "3:4",
      imageDataUrl: imageSrc,
      backgroundCss: coverBackgroundCss || "",
      coverPos: getCoverPosition(),
      texts: serializeCoverTexts(),
      thumbDataUrl,
      updatedAt: Date.now(),
    };
  }

  function applyCoverState(cover, ratioValue) {
    selectedRatio = ratioValue || cover?.ratio || selectedRatio || "3:4";
    coverCanvas.classList.toggle("ratio-square", selectedRatio === "1:1");
    coverCanvas.classList.toggle("ratio-portrait", selectedRatio === "3:4");
    textLayerHost.replaceChildren();
    selectedText = null;
    setTextPanelVisible(false);
    coverBackgroundCss = cover?.backgroundCss || "";

    if (cover?.imageDataUrl) {
      restoreCoverConfirmed = true;
      coverCanvas.style.backgroundImage = "";
      coverImage.hidden = false;
      coverImage.style.opacity = "1";
      coverImage.style.setProperty("--cover-x", `${cover.coverPos?.x ?? 50}%`);
      coverImage.style.setProperty("--cover-y", `${cover.coverPos?.y ?? 50}%`);
      coverPlaceholder.classList.add("is-hidden");
      coverImage.src = cover.imageDataUrl;
      if (coverImage.complete) {
        restoreCoverConfirmed = false;
        finishCoverCrop();
      }
    } else if (cover?.backgroundCss) {
      setCoverBackground(cover.backgroundCss);
    } else {
      coverImage.hidden = true;
      coverImage.removeAttribute("src");
      coverCanvas.style.backgroundImage = "";
      coverPlaceholder.classList.remove("is-hidden");
      coverPlaceholder.textContent = "上传图片，或随机生成一个封面";
      setCoverReady(false);
    }

    (cover?.texts || []).forEach((text) => createTextLayer(text, { silent: true }));
    selectedText = null;
    setTextPanelVisible(false);
  }

  function resetCoverChrome() {
    enterCalendarBtn.textContent = "进入日历";
    backToRatioBtn.textContent = "上一步";
    document.querySelector(".cover-title").textContent = "制作你的日历封面";
  }

  function openCoverEditor(options = {}) {
    coverEditMode = options.mode || "onboard";
    coverEditDone = typeof options.onDone === "function" ? options.onDone : null;
    selectedRatio = options.ratio || options.cover?.ratio || selectedRatio || "3:4";
    applyCoverState(options.cover || null, selectedRatio);

    document.getElementById("landing")?.setAttribute("aria-hidden", "true");
    document.getElementById("landing")?.classList.add("is-leaving");
    journey.classList.remove("is-active");
    journey.setAttribute("aria-hidden", "true");
    const appShellEl = document.getElementById("appShell");
    if (coverEditMode === "edit" && appShellEl) {
      appShellEl.classList.remove("is-active");
      appShellEl.setAttribute("aria-hidden", "true");
    }
    coverPage.classList.add("is-active");
    coverPage.setAttribute("aria-hidden", "false");
    coverProgressFill.style.setProperty("--progress", coverEditMode === "edit" ? "100%" : "66%");

    if (coverEditMode === "edit") {
      enterCalendarBtn.textContent = "完成";
      backToRatioBtn.textContent = "返回";
      document.querySelector(".cover-title").textContent = "修改日历封面";
      setCoverReady(Boolean(options.cover?.imageDataUrl || options.cover?.backgroundCss));
    } else {
      resetCoverChrome();
    }
  }

  async function finishCoverEditor() {
    if (!coverReady) return;
    const cover = await captureCoverState();
    await YuStorage.putCover(cover);
    YuStorage.writeMeta({ onboarded: true, ratio: selectedRatio || cover.ratio || "3:4" });
    coverPage.classList.remove("is-active");
    coverPage.setAttribute("aria-hidden", "true");
    journey.classList.remove("is-active");
    journey.setAttribute("aria-hidden", "true");
    landing.classList.add("is-leaving");
    landing.setAttribute("aria-hidden", "true");

    if (coverEditMode === "edit") {
      const done = coverEditDone;
      coverEditDone = null;
      coverEditMode = "onboard";
      resetCoverChrome();
      const appShellEl = document.getElementById("appShell");
      if (appShellEl) {
        appShellEl.classList.add("is-active");
        appShellEl.setAttribute("aria-hidden", "false");
      }
      if (done) await done(cover);
      return;
    }

    if (window.YuApp && typeof window.YuApp.enter === "function") {
      await window.YuApp.enter({ ratio: selectedRatio || "3:4" });
    }
  }

  function setUploadMode() {
    uploadBtn.disabled = false;
    uploadBtn.textContent = "重新上传";
  }

  function getCoverPosition() {
    return {
      x: parseFloat(coverImage.style.getPropertyValue("--cover-x")) || 50,
      y: parseFloat(coverImage.style.getPropertyValue("--cover-y")) || 50,
    };
  }

  function startCoverDrag(event) {
    if (!cropMode || coverImage.hidden) return;
    if (event.target.closest(".cover-text, .crop-confirm")) return;
    event.preventDefault();
    const rect = coverCanvas.getBoundingClientRect();
    const startClientX = event.clientX;
    const startClientY = event.clientY;
    const startPosition = getCoverPosition();
    coverCanvas.classList.add("is-dragging-cover");
    coverCanvas.setPointerCapture(event.pointerId);

    function move(moveEvent) {
      const deltaX = ((moveEvent.clientX - startClientX) / rect.width) * 100;
      const deltaY = ((moveEvent.clientY - startClientY) / rect.height) * 100;
      const nextX = Math.min(Math.max(startPosition.x - deltaX, 0), 100);
      const nextY = Math.min(Math.max(startPosition.y - deltaY, 0), 100);
      coverImage.style.setProperty("--cover-x", `${nextX}%`);
      coverImage.style.setProperty("--cover-y", `${nextY}%`);
    }

    function up() {
      coverCanvas.classList.remove("is-dragging-cover");
      coverCanvas.removeEventListener("pointermove", move);
      coverCanvas.removeEventListener("pointerup", up);
      coverCanvas.removeEventListener("pointercancel", up);
    }

    coverCanvas.addEventListener("pointermove", move);
    coverCanvas.addEventListener("pointerup", up);
    coverCanvas.addEventListener("pointercancel", up);
  }

  function getRandomUnsplashUrl() {
    const photo = curatedCoverPhotos[Math.floor(Math.random() * curatedCoverPhotos.length)];
    randomSeed += 1;
    return `${photo}?v=${randomSeed}`;
  }

  function getBatchById(batchId) {
    return colorBatches.find((batch) => batch.id === batchId) || colorBatches[0];
  }

  function findColorPosition(color) {
    const normalized = String(color || "").toLowerCase();
    for (const batch of colorBatches) {
      const shade = batch.colors.findIndex((item) => item.toLowerCase() === normalized);
      if (shade >= 0) return { batchId: batch.id, shade };
    }
    return { batchId: colorBatches[0].id, shade: 0 };
  }

  function colorFromBatchShade(batchId, shade) {
    const batch = getBatchById(batchId);
    const index = Math.min(Math.max(Number(shade) || 0, 0), batch.colors.length - 1);
    return batch.colors[index];
  }

  function shadeGradient(batchId) {
    return `linear-gradient(90deg, ${getBatchById(batchId).colors.join(", ")})`;
  }

  function renderBatchTabs(container, activeBatchId, onSelect) {
    container.replaceChildren();
    colorBatches.forEach((batch) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "color-batch" + (batch.id === activeBatchId ? " is-active" : "");
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", batch.id === activeBatchId ? "true" : "false");
      button.setAttribute("aria-label", batch.name);
      button.dataset.batchId = String(batch.id);
      button.style.setProperty("--batch-dot", batch.dot);
      button.addEventListener("click", () => onSelect(batch.id));
      container.appendChild(button);
    });
  }

  function syncShadeSlider(input, batchId, shade) {
    input.max = String(getBatchById(batchId).colors.length - 1);
    input.value = String(shade);
    input.style.setProperty("--shade-track", shadeGradient(batchId));
    input.style.setProperty("--shade-thumb", colorFromBatchShade(batchId, shade));
  }

  function renderTextColorPicker() {
    renderBatchTabs(textColorBatches, activeTextBatchId, (batchId) => {
      activeTextBatchId = batchId;
      const color = colorFromBatchShade(activeTextBatchId, activeTextShade);
      if (selectedText) {
        selectedText.dataset.color = color;
        applyTextStyle(selectedText);
      }
      renderTextColorPicker();
    });
    syncShadeSlider(textShadeInput, activeTextBatchId, activeTextShade);
  }

  function renderBgColorPicker() {
    renderBatchTabs(bgColorBatches, activeBgBatchId, (batchId) => {
      activeBgBatchId = batchId;
      const color = colorFromBatchShade(activeBgBatchId, activeBgShade);
      if (selectedText) {
        selectedText.dataset.bgColor = color;
        applyTextStyle(selectedText);
      }
      renderBgColorPicker();
    });
    syncShadeSlider(bgShadeInput, activeBgBatchId, activeBgShade);
  }

  function textStateFromElement(element) {
    return {
      text: element.dataset.text || "写给来年的一句话",
      fontFamily: element.dataset.fontFamily || "yuanti",
      fontSize: Number(element.dataset.fontSize || 24),
      color: element.dataset.color || "#2b2b2b",
      bgColor: element.dataset.bgColor || "#e8b7a2",
      bgOpacity: Number(element.dataset.bgOpacity || 0),
      bold: element.dataset.bold === "true",
      italic: element.dataset.italic === "true",
      underline: element.dataset.underline === "true",
    };
  }

  function hexToRgb(hex) {
    const value = hex.replace("#", "");
    const bigint = parseInt(value, 16);
    return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
  }

  function applyTextStyle(element) {
    const state = textStateFromElement(element);
    const [r, g, b] = hexToRgb(state.bgColor);
    const content = element.querySelector(".text-content");
    element.style.setProperty("--font-family", fontFamilies[state.fontFamily] || fontFamilies.yuanti);
    element.style.setProperty("--font-size", `${state.fontSize}px`);
    element.style.setProperty("--text-color", state.color);
    element.style.setProperty("--text-bg", `rgba(${r}, ${g}, ${b}, ${state.bgOpacity / 100})`);
    element.style.setProperty("--font-weight", state.bold ? 700 : 400);
    element.style.setProperty("--font-style", state.italic ? "italic" : "normal");
    element.style.setProperty("--text-decoration", state.underline ? "underline" : "none");
    if (content.textContent !== state.text) content.textContent = state.text;
  }

  function setTextPanelVisible(isVisible) {
    textPanel.hidden = !isVisible;
    coverScreen.classList.toggle("has-text-panel", isVisible);
  }

  function syncPanel(element) {
    const state = textStateFromElement(element);
    fontFamilySelect.value = state.fontFamily;
    fontSizeInput.value = state.fontSize;
    bgOpacityInput.value = state.bgOpacity;
    boldBtn.classList.toggle("is-active", state.bold);
    italicBtn.classList.toggle("is-active", state.italic);
    underlineBtn.classList.toggle("is-active", state.underline);

    const textPos = findColorPosition(state.color);
    const bgPos = findColorPosition(state.bgColor);
    activeTextBatchId = textPos.batchId;
    activeTextShade = textPos.shade;
    activeBgBatchId = bgPos.batchId;
    activeBgShade = bgPos.shade;
    renderTextColorPicker();
    renderBgColorPicker();
    setTextPanelVisible(true);
  }

  function selectText(element) {
    if (selectedText) selectedText.classList.remove("is-selected");
    selectedText = element;
    selectedText.classList.add("is-selected");
    syncPanel(selectedText);
  }

  function clearTextSelection() {
    if (!selectedText) return;
    selectedText.classList.remove("is-selected");
    selectedText = null;
    if (textLayerHost.contains(document.activeElement)) document.activeElement.blur();
  }

  function createTextLayer(options = {}, { silent = false } = {}) {
    const element = document.createElement("div");
    element.className = "cover-text";
    element.dataset.id = String(++textId);
    element.dataset.text = options.text || "写给来年的一句话";
    element.dataset.fontFamily = options.fontFamily || "yuanti";
    element.dataset.fontSize = String(options.fontSize || 24);
    element.dataset.color = options.color || "#2b2b2b";
    element.dataset.bgColor = options.bgColor || "#e8b7a2";
    element.dataset.bgOpacity = String(options.bgOpacity || 0);
    element.dataset.bold = String(Boolean(options.bold));
    element.dataset.italic = String(Boolean(options.italic));
    element.dataset.underline = String(Boolean(options.underline));
    element.style.setProperty("--x", `${options.x || 50}%`);
    element.style.setProperty("--y", `${options.y || 50}%`);
    element.style.setProperty("--text-width", `${options.width || 72}%`);

    const content = document.createElement("span");
    content.className = "text-content";
    content.contentEditable = "true";
    content.spellcheck = false;
    content.setAttribute("role", "textbox");
    content.setAttribute("aria-label", "封面文字");
    element.appendChild(content);

    const tools = document.createElement("span");
    tools.className = "layer-tools";
    tools.innerHTML = '<button type="button" class="layer-tool" data-action="duplicate">+1</button><button type="button" class="layer-tool" data-action="delete">x</button>';
    element.appendChild(tools);

    const widthHandle = document.createElement("span");
    widthHandle.className = "layer-handle layer-handle--width";
    widthHandle.setAttribute("aria-hidden", "true");
    element.appendChild(widthHandle);

    const scaleHandle = document.createElement("span");
    scaleHandle.className = "layer-handle layer-handle--scale";
    scaleHandle.setAttribute("aria-hidden", "true");
    element.appendChild(scaleHandle);

    tools.addEventListener("click", (event) => {
      const action = event.target.dataset.action;
      if (!action) return;
      event.stopPropagation();
      if (action === "delete") deleteTextLayer(element);
      if (action === "duplicate") duplicateTextLayer(element);
    });

    widthHandle.addEventListener("pointerdown", (event) => startWidthResize(event, element));
    scaleHandle.addEventListener("pointerdown", (event) => startScaleResize(event, element));
    content.addEventListener("input", () => {
      element.dataset.text = content.textContent || "";
    });
    content.addEventListener("focus", () => selectText(element));
    element.addEventListener("pointerdown", (event) => startTextDrag(event, element));
    element.addEventListener("click", () => selectText(element));

    textLayerHost.appendChild(element);
    applyTextStyle(element);
    if (!silent) {
      selectText(element);
      content.focus();
    }
    return element;
  }

  function deleteTextLayer(element) {
    element.remove();
    if (selectedText === element) {
      selectedText = null;
      setTextPanelVisible(textLayerHost.children.length > 0);
    }
  }

  function duplicateTextLayer(element) {
    const state = textStateFromElement(element);
    const x = parseFloat(element.style.getPropertyValue("--x")) || 50;
    const y = parseFloat(element.style.getPropertyValue("--y")) || 50;
    const width = parseFloat(element.style.getPropertyValue("--text-width")) || 72;
    createTextLayer({ ...state, width, x: Math.min(x + 8, 88), y: Math.min(y + 8, 88) });
  }

  function startTextDrag(event, element) {
    if (event.target.closest(".layer-tool, .layer-handle")) return;
    const editableTarget = event.target.closest(".text-content");
    if (editableTarget && document.activeElement === editableTarget) {
      selectText(element);
      return;
    }
    selectText(element);
    const rect = coverCanvas.getBoundingClientRect();
    element.setPointerCapture(event.pointerId);

    function move(moveEvent) {
      const x = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      const y = ((moveEvent.clientY - rect.top) / rect.height) * 100;
      element.style.setProperty("--x", `${Math.min(Math.max(x, 8), 92)}%`);
      element.style.setProperty("--y", `${Math.min(Math.max(y, 8), 92)}%`);
    }

    function up() {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    }

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
  }

  function startWidthResize(event, element) {
    event.preventDefault();
    event.stopPropagation();
    selectText(element);
    const canvasRect = coverCanvas.getBoundingClientRect();
    const startX = event.clientX;
    const startWidth = element.getBoundingClientRect().width;
    element.setPointerCapture(event.pointerId);

    function move(moveEvent) {
      const nextWidth = startWidth + moveEvent.clientX - startX;
      const nextPercent = (nextWidth / canvasRect.width) * 100;
      element.style.setProperty("--text-width", `${Math.min(Math.max(nextPercent, 22), 92)}%`);
    }

    function up() {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    }

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
  }

  function startScaleResize(event, element) {
    event.preventDefault();
    event.stopPropagation();
    selectText(element);
    const canvasRect = coverCanvas.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = parseFloat(element.style.getPropertyValue("--text-width")) || 72;
    const startSize = Number(element.dataset.fontSize || 24);
    element.setPointerCapture(event.pointerId);

    function move(moveEvent) {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      const nextSize = Math.min(Math.max(startSize + (deltaX + deltaY) / 6, 14), 64);
      const nextWidth = Math.min(Math.max(startWidth + (deltaX / canvasRect.width) * 100, 22), 92);
      element.dataset.fontSize = String(Math.round(nextSize));
      element.style.setProperty("--text-width", `${nextWidth}%`);
      applyTextStyle(element);
      syncPanel(element);
    }

    function up() {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    }

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
  }

  startBtn.addEventListener("click", enterJourney);
  ratioNext.addEventListener("click", showCoverEditor);
  ratioChoices.forEach((choice) => choice.addEventListener("click", () => selectRatio(choice)));
  backToRatioBtn.addEventListener("click", backToRatio);
  cropConfirmBtn.addEventListener("click", () => {
    if (cropConfirmBtn.classList.contains("is-confirmed")) return;
    finishCoverCrop();
  });
  coverImage.addEventListener("load", () => {
    if (!coverImage.getAttribute("src")) return;
    coverImage.hidden = false;
    coverImage.style.opacity = "1";
    coverPlaceholder.classList.add("is-hidden");
    if (restoreCoverConfirmed) {
      restoreCoverConfirmed = false;
      finishCoverCrop();
      return;
    }
    startCoverCrop();
  });
  coverImage.addEventListener("error", () => {
    if (!coverImage.getAttribute("src")) return;
    const bg = randomFallbacks[Math.floor(Math.random() * randomFallbacks.length)];
    setCoverBackground(bg);
    randomBtn.textContent = "重新随机图片";
  });
  coverCanvas.addEventListener("pointerdown", (event) => {
    if (cropMode) {
      startCoverDrag(event);
      return;
    }
    if (event.target === coverCanvas || event.target === coverImage || event.target === textLayerHost || event.target === coverPlaceholder) {
      clearTextSelection();
    }
  });

  uploadBtn.addEventListener("click", () => imageInput.click());
  imageInput.addEventListener("change", () => {
    const file = imageInput.files && imageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      setCoverPhoto(String(reader.result));
      setUploadMode();
      randomBtn.textContent = "随机生成图片";
      uploadBtn.disabled = false;
    });
    reader.readAsDataURL(file);
  });

  addTextBtn.addEventListener("click", () => createTextLayer());

  randomBtn.addEventListener("click", () => {
    setCoverPhoto(getRandomUnsplashUrl());
    randomBtn.textContent = "重新随机图片";
    uploadBtn.disabled = false;
    if (uploadBtn.textContent === "图片已锁定") uploadBtn.textContent = "上传图片";
  });

  fontFamilySelect.addEventListener("change", () => {
    if (!selectedText) return;
    selectedText.dataset.fontFamily = fontFamilySelect.value;
    applyTextStyle(selectedText);
  });

  fontSizeInput.addEventListener("input", () => {
    if (!selectedText) return;
    selectedText.dataset.fontSize = fontSizeInput.value;
    applyTextStyle(selectedText);
  });

  bgOpacityInput.addEventListener("input", () => {
    if (!selectedText) return;
    selectedText.dataset.bgOpacity = bgOpacityInput.value;
    applyTextStyle(selectedText);
  });

  boldBtn.addEventListener("click", () => {
    if (!selectedText) return;
    selectedText.dataset.bold = String(selectedText.dataset.bold !== "true");
    applyTextStyle(selectedText);
    syncPanel(selectedText);
  });

  italicBtn.addEventListener("click", () => {
    if (!selectedText) return;
    selectedText.dataset.italic = String(selectedText.dataset.italic !== "true");
    applyTextStyle(selectedText);
    syncPanel(selectedText);
  });

  underlineBtn.addEventListener("click", () => {
    if (!selectedText) return;
    selectedText.dataset.underline = String(selectedText.dataset.underline !== "true");
    applyTextStyle(selectedText);
    syncPanel(selectedText);
  });

  textShadeInput.addEventListener("input", () => {
    activeTextShade = Number(textShadeInput.value);
    const color = colorFromBatchShade(activeTextBatchId, activeTextShade);
    textShadeInput.style.setProperty("--shade-thumb", color);
    if (!selectedText) return;
    selectedText.dataset.color = color;
    applyTextStyle(selectedText);
  });

  bgShadeInput.addEventListener("input", () => {
    activeBgShade = Number(bgShadeInput.value);
    const color = colorFromBatchShade(activeBgBatchId, activeBgShade);
    bgShadeInput.style.setProperty("--shade-thumb", color);
    if (!selectedText) return;
    selectedText.dataset.bgColor = color;
    applyTextStyle(selectedText);
  });

  renderTextColorPicker();
  renderBgColorPicker();

  enterCalendarBtn.addEventListener("click", async () => {
    coverProgressFill.style.setProperty("--progress", "100%");
    await finishCoverEditor();
  });

  window.YuCover = {
    openEditor: openCoverEditor,
    capture: captureCoverState,
  };
})();
