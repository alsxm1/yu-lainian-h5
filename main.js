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
  const textColorRow = document.getElementById("textColorRow");
  const bgColorRow = document.getElementById("bgColorRow");
  const bgOpacityInput = document.getElementById("bgOpacityInput");
  const boldBtn = document.getElementById("boldBtn");
  const italicBtn = document.getElementById("italicBtn");
  const underlineBtn = document.getElementById("underlineBtn");
  const backToRatioBtn = document.getElementById("backToRatioBtn");
  const enterCalendarBtn = document.getElementById("enterCalendarBtn");
  const ratioProgressFill = document.getElementById("ratioProgressFill");
  const coverProgressFill = document.getElementById("coverProgressFill");

  const colors = [
    "#2b2b2b", "#fff8f2", "#6f6258", "#8d7463", "#b89f8d",
    "#d8c7b8", "#c99f93", "#d9aaa3", "#e8b7a2", "#e87b5c",
    "#9584a4", "#b4a6bd", "#c6bdd0", "#7f8f88", "#9aaa92",
    "#b7c4ad", "#788f9a", "#9db4bd", "#d6c48f", "#c4a77d",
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
  const curatedUnsplashPhotos = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843",
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8",
  ];

  let entering = false;
  let selectedRatio = null;
  let selectedText = null;
  let textId = 0;
  let coverReady = false;
  let cropMode = false;
  let randomSeed = Date.now();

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
    cropConfirmBtn.hidden = true;
    coverDragHint.hidden = true;
    setCoverReady(true);
  }

  function startCoverCrop() {
    cropMode = true;
    coverCanvas.classList.add("is-cropping");
    cropConfirmBtn.hidden = false;
    coverDragHint.hidden = false;
    setCoverReady(false);
  }

  function setCoverPhoto(src) {
    coverCanvas.style.backgroundImage = "";
    coverImage.hidden = true;
    coverImage.style.setProperty("--cover-x", "50%");
    coverImage.style.setProperty("--cover-y", "50%");
    coverPlaceholder.textContent = "图片加载中...";
    coverPlaceholder.classList.remove("is-hidden");
    cropConfirmBtn.hidden = true;
    coverDragHint.hidden = true;
    coverCanvas.classList.remove("is-cropping", "is-dragging-cover");
    setCoverReady(false);
    coverImage.src = src;
  }

  function setCoverBackground(value) {
    cropMode = false;
    coverImage.hidden = true;
    coverImage.removeAttribute("src");
    coverCanvas.style.backgroundImage = value;
    coverPlaceholder.classList.add("is-hidden");
    cropConfirmBtn.hidden = true;
    coverDragHint.hidden = true;
    coverCanvas.classList.remove("is-cropping", "is-dragging-cover");
    setCoverReady(true);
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
    const width = selectedRatio === "1:1" ? 1000 : 900;
    const height = selectedRatio === "1:1" ? 1000 : 1200;
    const photo = curatedUnsplashPhotos[Math.floor(Math.random() * curatedUnsplashPhotos.length)];
    randomSeed += 1;
    return `${photo}?auto=format&fit=crop&w=${width}&h=${height}&q=82&sig=${randomSeed}`;
  }

  function createSwatches(container, onSelect) {
    colors.forEach((color) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "color-swatch";
      button.style.setProperty("--swatch", color);
      button.dataset.color = color;
      button.addEventListener("click", () => {
        Array.from(container.children).forEach((item) => item.classList.remove("is-selected"));
        button.classList.add("is-selected");
        onSelect(color);
      });
      container.appendChild(button);
    });
  }

  function textStateFromElement(element) {
    return {
      text: element.dataset.text || "写给来年的一句话",
      fontFamily: element.dataset.fontFamily || "yuanti",
      fontSize: Number(element.dataset.fontSize || 24),
      color: element.dataset.color || "#2b2b2b",
      bgColor: element.dataset.bgColor || "#ffe8db",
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

    Array.from(textColorRow.children).forEach((button) => {
      button.classList.toggle("is-selected", button.dataset.color === state.color);
    });
    Array.from(bgColorRow.children).forEach((button) => {
      button.classList.toggle("is-selected", button.dataset.color === state.bgColor);
    });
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

  function createTextLayer(options = {}) {
    const element = document.createElement("div");
    element.className = "cover-text";
    element.dataset.id = String(++textId);
    element.dataset.text = options.text || "写给来年的一句话";
    element.dataset.fontFamily = options.fontFamily || "yuanti";
    element.dataset.fontSize = String(options.fontSize || 24);
    element.dataset.color = options.color || "#2b2b2b";
    element.dataset.bgColor = options.bgColor || "#ffe8db";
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
    selectText(element);
    content.focus();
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
  cropConfirmBtn.addEventListener("click", finishCoverCrop);
  coverImage.addEventListener("load", () => {
    if (!coverImage.getAttribute("src")) return;
    coverImage.hidden = false;
    coverPlaceholder.classList.add("is-hidden");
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

  createSwatches(textColorRow, (color) => {
    if (!selectedText) return;
    selectedText.dataset.color = color;
    applyTextStyle(selectedText);
  });

  createSwatches(bgColorRow, (color) => {
    if (!selectedText) return;
    selectedText.dataset.bgColor = color;
    applyTextStyle(selectedText);
  });

  enterCalendarBtn.addEventListener("click", () => {
    if (!coverReady) return;
    coverProgressFill.style.setProperty("--progress", "100%");
    enterCalendarBtn.textContent = "进入主日历";
  });
})();
