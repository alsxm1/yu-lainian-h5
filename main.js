(() => {
  const landing = document.getElementById("landing");
  const journey = document.getElementById("journey");
  const coverPage = document.getElementById("coverPage");
  const poster = document.querySelector(".poster");
  const startBtn = document.getElementById("startBtn");
  const ratioChoices = Array.from(document.querySelectorAll(".ratio-choice"));
  const ratioNext = document.getElementById("ratioNext");
  const coverCanvas = document.getElementById("coverCanvas");
  const coverPlaceholder = document.getElementById("coverPlaceholder");
  const textLayerHost = document.getElementById("textLayerHost");
  const uploadBtn = document.getElementById("uploadBtn");
  const imageInput = document.getElementById("imageInput");
  const addTextBtn = document.getElementById("addTextBtn");
  const randomBtn = document.getElementById("randomBtn");
  const textPanel = document.getElementById("textPanel");
  const textContentInput = document.getElementById("textContentInput");
  const fontFamilySelect = document.getElementById("fontFamilySelect");
  const fontSizeInput = document.getElementById("fontSizeInput");
  const textColorRow = document.getElementById("textColorRow");
  const bgColorRow = document.getElementById("bgColorRow");
  const bgOpacityInput = document.getElementById("bgOpacityInput");
  const boldBtn = document.getElementById("boldBtn");
  const italicBtn = document.getElementById("italicBtn");
  const underlineBtn = document.getElementById("underlineBtn");
  const enterCalendarBtn = document.getElementById("enterCalendarBtn");

  const colors = ["#2b2b2b", "#fff8f2", "#8d7463", "#e87b5c", "#9584a4", "#6f8066"];
  const fontFamilies = {
    yuanti: '"Yuanti SC", "PingFang SC", sans-serif',
    heiti: '"PingFang SC", "Hiragino Sans GB", sans-serif',
    songti: '"Songti SC", "Noto Serif SC", serif',
    hand: '"ZCOOL KuaiLe", "Klee One", "Noto Serif SC", sans-serif',
  };
  const randomImages = [
    "radial-gradient(circle at 28% 24%, rgba(149,132,164,.72), transparent 28%), radial-gradient(circle at 78% 35%, rgba(232,123,92,.72), transparent 30%), linear-gradient(160deg, #ffe8db, #f9bd98)",
    "radial-gradient(circle at 26% 76%, rgba(111,128,102,.62), transparent 30%), radial-gradient(circle at 70% 26%, rgba(249,189,152,.8), transparent 34%), linear-gradient(160deg, #fff6df, #a7cbd0)",
    "radial-gradient(circle at 22% 26%, rgba(167,203,208,.78), transparent 31%), radial-gradient(circle at 70% 68%, rgba(232,123,92,.58), transparent 32%), linear-gradient(160deg, #ffe8db, #f4d7c7)",
  ];

  let entering = false;
  let selectedRatio = null;
  let selectedText = null;
  let textId = 0;
  let coverReady = false;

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
    journey.classList.remove("is-active");
    journey.setAttribute("aria-hidden", "true");
    coverPage.classList.add("is-active");
    coverPage.setAttribute("aria-hidden", "false");
  }

  function setCoverReady(isReady) {
    coverReady = isReady;
    enterCalendarBtn.disabled = !coverReady;
    enterCalendarBtn.classList.toggle("is-active", coverReady);
  }

  function setCoverBackground(value) {
    coverCanvas.style.backgroundImage = value;
    coverPlaceholder.classList.add("is-hidden");
    setCoverReady(true);
  }

  function setUploadMode() {
    uploadBtn.disabled = false;
    uploadBtn.textContent = "重新上传";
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
    element.style.setProperty("--font-family", fontFamilies[state.fontFamily] || fontFamilies.yuanti);
    element.style.setProperty("--font-size", `${state.fontSize}px`);
    element.style.setProperty("--text-color", state.color);
    element.style.setProperty("--text-bg", `rgba(${r}, ${g}, ${b}, ${state.bgOpacity / 100})`);
    element.style.setProperty("--font-weight", state.bold ? 700 : 400);
    element.style.setProperty("--font-style", state.italic ? "italic" : "normal");
    element.style.setProperty("--text-decoration", state.underline ? "underline" : "none");
    element.querySelector(".text-content").textContent = state.text;
  }

  function syncPanel(element) {
    const state = textStateFromElement(element);
    textContentInput.value = state.text;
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
    textPanel.hidden = false;
  }

  function selectText(element) {
    if (selectedText) selectedText.classList.remove("is-selected");
    selectedText = element;
    selectedText.classList.add("is-selected");
    syncPanel(selectedText);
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

    const content = document.createElement("span");
    content.className = "text-content";
    element.appendChild(content);

    const tools = document.createElement("span");
    tools.className = "layer-tools";
    tools.innerHTML = '<button type="button" class="layer-tool" data-action="duplicate">+1</button><button type="button" class="layer-tool" data-action="delete">x</button>';
    element.appendChild(tools);

    tools.addEventListener("click", (event) => {
      const action = event.target.dataset.action;
      if (!action) return;
      event.stopPropagation();
      if (action === "delete") deleteTextLayer(element);
      if (action === "duplicate") duplicateTextLayer(element);
    });

    element.addEventListener("pointerdown", (event) => startTextDrag(event, element));
    element.addEventListener("click", () => selectText(element));

    textLayerHost.appendChild(element);
    applyTextStyle(element);
    selectText(element);
    return element;
  }

  function deleteTextLayer(element) {
    element.remove();
    if (selectedText === element) {
      selectedText = null;
      textContentInput.value = "";
    }
  }

  function duplicateTextLayer(element) {
    const state = textStateFromElement(element);
    const x = parseFloat(element.style.getPropertyValue("--x")) || 50;
    const y = parseFloat(element.style.getPropertyValue("--y")) || 50;
    createTextLayer({ ...state, x: Math.min(x + 8, 88), y: Math.min(y + 8, 88) });
  }

  function startTextDrag(event, element) {
    if (event.target.closest(".layer-tool")) return;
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

  startBtn.addEventListener("click", enterJourney);
  ratioNext.addEventListener("click", showCoverEditor);
  ratioChoices.forEach((choice) => choice.addEventListener("click", () => selectRatio(choice)));

  uploadBtn.addEventListener("click", () => imageInput.click());
  imageInput.addEventListener("change", () => {
    const file = imageInput.files && imageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      setCoverBackground(`url(${reader.result})`);
      setUploadMode();
      randomBtn.textContent = "随机生成图片";
      uploadBtn.disabled = false;
    });
    reader.readAsDataURL(file);
  });

  addTextBtn.addEventListener("click", () => createTextLayer());

  randomBtn.addEventListener("click", () => {
    const bg = randomImages[Math.floor(Math.random() * randomImages.length)];
    setCoverBackground(bg);
    randomBtn.textContent = "重新随机图片";
    uploadBtn.disabled = false;
    if (uploadBtn.textContent === "图片已锁定") uploadBtn.textContent = "上传图片";
  });

  textContentInput.addEventListener("input", () => {
    if (!selectedText) return;
    selectedText.dataset.text = textContentInput.value;
    applyTextStyle(selectedText);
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
    enterCalendarBtn.textContent = "进入主日历";
  });
})();
