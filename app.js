(() => {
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

  const POOL_MAX = 100;
  const POOL_UPLOAD_MAX = 10;
  const YEAR_MIN = 1999;
  const YEAR_MAX = 3000;
  const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

  const appShell = document.getElementById("appShell");
  const appStage = document.getElementById("appStage");
  const appWalkerTrack = document.getElementById("appWalkerTrack");
  const poolPanel = document.getElementById("poolPanel");
  const calendarPanel = document.getElementById("calendarPanel");
  const minePanel = document.getElementById("minePanel");
  const dayPanel = document.getElementById("dayPanel");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const calTitleBtn = document.getElementById("calTitleBtn");
  const calPrevBtn = document.getElementById("calPrevBtn");
  const calNextBtn = document.getElementById("calNextBtn");
  const calJumpBtn = document.getElementById("calJumpBtn");
  const calMonthView = document.getElementById("calMonthView");
  const calYearView = document.getElementById("calYearView");
  const monthGrid = document.getElementById("monthGrid");
  const monthBoard = document.getElementById("monthBoard");
  const heatMap = document.getElementById("heatMap");
  const yearMonths = document.getElementById("yearMonths");
  const poolGrid = document.getElementById("poolGrid");
  const poolEmpty = document.getElementById("poolEmpty");
  const poolHint = document.getElementById("poolHint");
  const poolSelectToggle = document.getElementById("poolSelectToggle");
  const poolDeleteBtn = document.getElementById("poolDeleteBtn");
  const poolUploadBtn = document.getElementById("poolUploadBtn");
  const poolImageInput = document.getElementById("poolImageInput");
  const mineDaysLine = document.getElementById("mineDaysLine");
  const clearAllBtn = document.getElementById("clearAllBtn");
  const minePrevBtn = document.getElementById("minePrevBtn");
  const mineNextBtn = document.getElementById("mineNextBtn");
  const minePage = document.getElementById("minePage");
  const minePageImage = document.getElementById("minePageImage");
  const minePageDrawing = document.getElementById("minePageDrawing");
  const minePageTexts = document.getElementById("minePageTexts");
  const minePageFallback = document.getElementById("minePageFallback");
  const minePageLabel = document.getElementById("minePageLabel");
  const mineEditBtn = document.getElementById("mineEditBtn");
  const mineExportBtn = document.getElementById("mineExportBtn");
  const dayBackBtn = document.getElementById("dayBackBtn");
  const dayTitle = document.getElementById("dayTitle");
  const daySaveBtn = document.getElementById("daySaveBtn");
  const dayCanvas = document.getElementById("dayCanvas");
  const dayImage = document.getElementById("dayImage");
  const dayRemoveImageBtn = document.getElementById("dayRemoveImageBtn");
  const dayImageConfirmBtn = document.getElementById("dayImageConfirmBtn");
  const dayDrawCanvas = document.getElementById("dayDrawCanvas");
  const dayTextHost = document.getElementById("dayTextHost");
  const dayPlaceholder = document.getElementById("dayPlaceholder");
  const dayImageTools = document.getElementById("dayImageTools");
  const dayDateTools = document.getElementById("dayDateTools");
  const dayTextTools = document.getElementById("dayTextTools");
  const dayDrawTools = document.getElementById("dayDrawTools");
  const dayTextPanel = document.getElementById("dayTextPanel");
  const dateStyleControl = document.getElementById("dateStyleControl");
  const dayUploadBtn = document.getElementById("dayUploadBtn");
  const dayImageInput = document.getElementById("dayImageInput");
  const dayPickPoolBtn = document.getElementById("dayPickPoolBtn");
  const drawColorBatches = document.getElementById("drawColorBatches");
  const drawShadeInput = document.getElementById("drawShadeInput");
  const drawSizeInput = document.getElementById("drawSizeInput");
  const drawEraserBtn = document.getElementById("drawEraserBtn");
  const drawClearBtn = document.getElementById("drawClearBtn");
  const drawBrushButtons = Array.from(document.querySelectorAll("[data-brush]"));
  const dateStyleButtons = Array.from(document.querySelectorAll("[data-date-style]"));
  const dayFontFamilySelect = document.getElementById("dayFontFamilySelect");
  const dayFontSizeInput = document.getElementById("dayFontSizeInput");
  const dayBoldBtn = document.getElementById("dayBoldBtn");
  const dayItalicBtn = document.getElementById("dayItalicBtn");
  const dayUnderlineBtn = document.getElementById("dayUnderlineBtn");
  const dayTextColorBatches = document.getElementById("dayTextColorBatches");
  const dayTextShadeInput = document.getElementById("dayTextShadeInput");
  const dayBgColorBatches = document.getElementById("dayBgColorBatches");
  const dayBgShadeInput = document.getElementById("dayBgShadeInput");
  const dayBgOpacityInput = document.getElementById("dayBgOpacityInput");
  const modalRoot = document.getElementById("modalRoot");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalActions = document.getElementById("modalActions");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const datePickerSheet = document.getElementById("datePickerSheet");
  const datePickerTitle = document.getElementById("datePickerTitle");
  const yearPickerList = document.getElementById("yearPickerList");
  const monthPickerList = document.getElementById("monthPickerList");
  const datePickerClose = document.getElementById("datePickerClose");
  const datePickerConfirm = document.getElementById("datePickerConfirm");
  const poolPickSheet = document.getElementById("poolPickSheet");
  const poolPickGrid = document.getElementById("poolPickGrid");
  const poolPickClose = document.getElementById("poolPickClose");
  const poolPickCancel = document.getElementById("poolPickCancel");
  const poolPickConfirm = document.getElementById("poolPickConfirm");

  const now = new Date();
  let ratio = "3:4";
  let activeTab = "calendar";
  let calView = "month";
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();
  let highlightDate = null;
  let daysMap = {};
  let assets = [];
  let poolSelecting = false;
  let selectedAssetIds = new Set();
  let editingDate = null;
  let dayDirty = false;
  let dayMode = "image";
  let dayTextId = 0;
  let selectedDayText = null;
  let dayAssetId = null;
  let dayImageDataUrl = null;
  let dayCoverPos = { x: 50, y: 50 };
  let dayImageConfirmed = true;
  let daySnapshot = "";
  let drawBatchId = 3;
  let drawShade = 2;
  let drawBrush = "pencil";
  let drawErasing = false;
  let drawCtx = null;
  let drawing = false;
  let drawLastPoint = null;
  let activeTextBatchId = 1;
  let activeTextShade = 0;
  let activeBgBatchId = 3;
  let activeBgShade = 4;
  let pickerYear = viewYear;
  let pickerMonth = viewMonth;
  let poolPickSelectedId = null;
  let pendingLeave = null;
  let editorReturn = { tab: "calendar", mineIndex: 0 };
  let coverData = null;
  let minePages = [];
  let mineIndex = 0;
  let mineFlipTimer = null;
  let dayImageConfirmTimer = null;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function dateKey(y, m, d) {
    return `${y}-${pad(m + 1)}-${pad(d)}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split("-").map(Number);
    return { y, m: m - 1, d };
  }

  function formatDateLabel(key) {
    const { y, m, d } = parseDateKey(key);
    return `${y}年${m + 1}月${d}日`;
  }

  function formatDateStyle(key, style = "cn") {
    const { m, d } = parseDateKey(key);
    if (style === "dot") return `${m + 1}.${d}`;
    if (style === "slash") return `${pad(m + 1)}/${pad(d)}`;
    return `${m + 1}月${d}日`;
  }

  function daysInMonth(y, m) {
    return new Date(y, m + 1, 0).getDate();
  }

  function startWeekday(y, m) {
    return new Date(y, m, 1).getDay();
  }

  function clampYear(y) {
    return Math.min(YEAR_MAX, Math.max(YEAR_MIN, y));
  }

  function getBatchById(batchId) {
    return colorBatches.find((batch) => batch.id === batchId) || colorBatches[0];
  }

  function colorFromBatchShade(batchId, shade) {
    const batch = getBatchById(batchId);
    const index = Math.min(Math.max(Number(shade) || 0, 0), batch.colors.length - 1);
    return batch.colors[index];
  }

  function findColorPosition(color) {
    const normalized = String(color || "").toLowerCase();
    for (const batch of colorBatches) {
      const shade = batch.colors.findIndex((item) => item.toLowerCase() === normalized);
      if (shade >= 0) return { batchId: batch.id, shade };
    }
    return { batchId: colorBatches[0].id, shade: 0 };
  }

  function shadeGradient(batchId) {
    return `linear-gradient(90deg, ${getBatchById(batchId).colors.join(", ")})`;
  }

  function hexToRgb(hex) {
    const value = hex.replace("#", "");
    const bigint = parseInt(value, 16);
    return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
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

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function dayHasContent(day) {
    if (!day) return false;
    return Boolean(day.thumbDataUrl || day.imageDataUrl || day.drawingDataUrl || (day.texts && day.texts.length) || day.hasTextOnly);
  }

  function showToast(message) {
    let toast = document.querySelector(".app-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "app-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-show");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => toast.classList.remove("is-show"), 2200);
  }

  function openModal({ title, bodyHtml, actions }) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml || "";
    modalActions.replaceChildren();
    actions.forEach((action) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = action.className || "ghost-btn";
      btn.textContent = action.label;
      btn.addEventListener("click", async () => {
        closeModal();
        if (action.onClick) await action.onClick();
      });
      modalActions.appendChild(btn);
    });
    modalRoot.hidden = false;
  }

  function closeModal() {
    modalRoot.hidden = true;
    modalBody.replaceChildren();
    modalActions.replaceChildren();
  }

  function setRatioClass(el) {
    el.classList.toggle("ratio-square", ratio === "1:1");
    el.classList.toggle("ratio-portrait", ratio === "3:4");
  }

  async function refreshData() {
    daysMap = await YuStorage.getDaysMap();
    assets = await YuStorage.listAssets();
  }

  function updateCalTitle() {
    if (calView === "year") {
      calTitleBtn.textContent = `${viewYear}年`;
      calJumpBtn.textContent = "今年";
    } else {
      calTitleBtn.textContent = `${viewYear}年${viewMonth + 1}月`;
      calJumpBtn.textContent = "本月";
    }
  }

  function renderMonthGrid() {
    monthGrid.replaceChildren();
    setRatioClass(calendarPanel);
    setRatioClass(monthBoard);
    const first = startWeekday(viewYear, viewMonth);
    const total = daysInMonth(viewYear, viewMonth);
    const prevTotal = daysInMonth(viewYear, viewMonth - 1);
    const cells = [];

    for (let i = 0; i < first; i += 1) {
      const dayNum = prevTotal - first + i + 1;
      const m = viewMonth === 0 ? 11 : viewMonth - 1;
      const y = viewMonth === 0 ? viewYear - 1 : viewYear;
      cells.push({ y, m, d: dayNum, outside: true });
    }
    for (let d = 1; d <= total; d += 1) {
      cells.push({ y: viewYear, m: viewMonth, d, outside: false });
    }
    while (cells.length % 7 !== 0) {
      const index = cells.length - (first + total) + 1;
      const m = viewMonth === 11 ? 0 : viewMonth + 1;
      const y = viewMonth === 11 ? viewYear + 1 : viewYear;
      cells.push({ y, m, d: index, outside: true });
    }
    while (cells.length < 42) {
      const last = cells[cells.length - 1];
      const next = new Date(last.y, last.m, last.d + 1);
      cells.push({ y: next.getFullYear(), m: next.getMonth(), d: next.getDate(), outside: true });
    }

    const todayKey = dateKey(now.getFullYear(), now.getMonth(), now.getDate());
    cells.forEach((cell) => {
      const key = dateKey(cell.y, cell.m, cell.d);
      const day = daysMap[key];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-cell";
      if (cell.outside) btn.classList.add("is-outside");
      if (key === todayKey) btn.classList.add("is-today");
      if (highlightDate === key) btn.classList.add("is-highlight");
      btn.dataset.date = key;
      btn.innerHTML = `<span class="day-num">${cell.d}</span>`;
      if (day && day.thumbDataUrl) {
        const img = document.createElement("img");
        img.className = "day-thumb";
        img.src = day.thumbDataUrl;
        img.alt = "";
        btn.appendChild(img);
      } else if (day && dayHasContent(day) && (day.texts || []).length && !day.thumbDataUrl) {
        btn.classList.add("has-dot");
        const dot = document.createElement("i");
        dot.className = "day-dot";
        btn.appendChild(dot);
      }
      btn.addEventListener("click", () => openDayEditor(key));
      monthGrid.appendChild(btn);
    });
  }

  function renderHeatMap() {
    heatMap.replaceChildren();
    const jan1 = new Date(viewYear, 0, 1);
    const start = new Date(jan1);
    start.setDate(jan1.getDate() - jan1.getDay());
    const labels = document.createElement("div");
    labels.className = "heat-labels";
    ["日", "一", "二", "三", "四", "五", "六"].forEach((label, index) => {
      if (index % 2 === 1) {
        const span = document.createElement("span");
        span.textContent = label;
        labels.appendChild(span);
      } else {
        labels.appendChild(document.createElement("span"));
      }
    });
    heatMap.appendChild(labels);

    const weeks = document.createElement("div");
    weeks.className = "heat-weeks";
    for (let w = 0; w < 53; w += 1) {
      const col = document.createElement("div");
      col.className = "heat-week";
      for (let d = 0; d < 7; d += 1) {
        const date = new Date(start);
        date.setDate(start.getDate() + w * 7 + d);
        const key = dateKey(date.getFullYear(), date.getMonth(), date.getDate());
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "heat-cell";
        cell.dataset.date = key;
        if (date.getFullYear() !== viewYear) cell.classList.add("is-muted");
        if (dayHasContent(daysMap[key])) cell.classList.add("is-active");
        cell.title = formatDateLabel(key);
        cell.addEventListener("click", () => {
          const parsed = parseDateKey(key);
          viewYear = parsed.y;
          viewMonth = parsed.m;
          highlightDate = key;
          setCalView("month");
          renderCalendar();
          window.setTimeout(() => {
            const el = monthGrid.querySelector(`[data-date="${key}"]`);
            if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
          }, 40);
        });
        col.appendChild(cell);
      }
      weeks.appendChild(col);
    }
    heatMap.appendChild(weeks);

    const months = document.createElement("div");
    months.className = "heat-months";
    for (let m = 0; m < 12; m += 1) {
      const span = document.createElement("span");
      span.textContent = `${m + 1}月`;
      months.appendChild(span);
    }
    heatMap.appendChild(months);
  }

  function renderYearMonths() {
    yearMonths.replaceChildren();
    for (let m = 0; m < 12; m += 1) {
      const card = document.createElement("article");
      card.className = "mini-month";
      const title = document.createElement("h3");
      title.textContent = `${m + 1}月`;
      card.appendChild(title);
      const week = document.createElement("div");
      week.className = "mini-weekdays";
      WEEKDAYS.forEach((w) => {
        const span = document.createElement("span");
        span.textContent = w;
        week.appendChild(span);
      });
      card.appendChild(week);
      const grid = document.createElement("div");
      grid.className = "mini-grid";
      const first = startWeekday(viewYear, m);
      const total = daysInMonth(viewYear, m);
      for (let i = 0; i < first; i += 1) {
        const span = document.createElement("span");
        span.className = "mini-day is-empty";
        grid.appendChild(span);
      }
      for (let d = 1; d <= total; d += 1) {
        const key = dateKey(viewYear, m, d);
        const day = daysMap[key];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-day";
        btn.textContent = String(d);
        if (dayHasContent(day)) btn.classList.add("has-mark");
        btn.addEventListener("click", () => {
          viewMonth = m;
          highlightDate = key;
          setCalView("month");
          renderCalendar();
        });
        grid.appendChild(btn);
      }
      card.appendChild(grid);
      yearMonths.appendChild(card);
    }
  }

  function setCalView(view) {
    calView = view;
    calMonthView.hidden = view !== "month";
    calYearView.hidden = view !== "year";
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.view === view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    updateCalTitle();
  }

  function renderCalendar() {
    updateCalTitle();
    if (calView === "month") renderMonthGrid();
    else {
      renderHeatMap();
      renderYearMonths();
    }
  }

  function renderPool() {
    poolGrid.replaceChildren();
    poolEmpty.hidden = assets.length > 0;
    poolHint.textContent = `已保存 ${assets.length}/${POOL_MAX}`;
    poolSelectToggle.textContent = poolSelecting ? "完成" : "选择";
    poolDeleteBtn.hidden = !poolSelecting;
    poolDeleteBtn.disabled = selectedAssetIds.size === 0;
    assets.forEach((asset) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "pool-item" + (poolSelecting ? " is-selectable" : "");
      if (selectedAssetIds.has(asset.id)) item.classList.add("is-selected");
      item.innerHTML = `<img src="${asset.dataUrl}" alt="" /><span class="pool-check" aria-hidden="true"></span>`;
      item.addEventListener("click", () => {
        if (!poolSelecting) return;
        if (selectedAssetIds.has(asset.id)) selectedAssetIds.delete(asset.id);
        else selectedAssetIds.add(asset.id);
        renderPool();
      });
      poolGrid.appendChild(item);
    });
  }

  function buildMinePages() {
    const dayPages = Object.values(daysMap)
      .filter((day) => dayHasContent(day))
      .sort((a, b) => String(a.id).localeCompare(String(b.id)))
      .map((day) => ({
        type: "day",
        key: day.id,
        label: formatDateLabel(day.id),
        day,
      }));
    return [{ type: "cover", key: "cover", label: "封面" }, ...dayPages];
  }

  function syncMineNav() {
    minePrevBtn.disabled = mineIndex <= 0;
    mineNextBtn.disabled = mineIndex >= Math.max(minePages.length - 1, 0);
  }

  function appendMinePreviewText(options = {}) {
    if (!minePageTexts) return;
    const element = document.createElement("div");
    element.className = "cover-text mine-preview-text" + (options.kind === "date" ? " cover-date" : "");
    element.dataset.kind = options.kind || "text";
    element.dataset.text = options.text || "";
    element.dataset.fontFamily = options.fontFamily || "yuanti";
    element.dataset.fontSize = String(options.fontSize || 14);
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
    content.textContent = options.text || "";
    element.appendChild(content);
    minePageTexts.appendChild(element);
    applyTextStyle(element);
  }

  function clearMinePreviewLayers() {
    if (minePageTexts) minePageTexts.replaceChildren();
    if (minePageDrawing) {
      minePageDrawing.hidden = true;
      minePageDrawing.removeAttribute("src");
    }
    if (minePageImage) {
      minePageImage.hidden = true;
      minePageImage.removeAttribute("src");
      minePageImage.style.removeProperty("--cover-x");
      minePageImage.style.removeProperty("--cover-y");
    }
    if (minePage) {
      minePage.style.backgroundImage = "";
      minePage.style.backgroundSize = "";
      minePage.style.backgroundPosition = "";
    }
    if (minePageFallback) minePageFallback.hidden = true;
  }

  function renderMinePageContent(page) {
    clearMinePreviewLayers();
    if (!page) return;

    if (page.type === "cover") {
      const cover = coverData;
      if (cover?.imageDataUrl) {
        minePageImage.hidden = false;
        minePageImage.src = cover.imageDataUrl;
        minePageImage.style.setProperty("--cover-x", `${cover.coverPos?.x ?? 50}%`);
        minePageImage.style.setProperty("--cover-y", `${cover.coverPos?.y ?? 50}%`);
      } else if (cover?.backgroundCss) {
        minePage.style.backgroundImage = cover.backgroundCss;
        minePage.style.backgroundSize = "cover";
        minePage.style.backgroundPosition = "center";
      } else {
        minePageFallback.hidden = false;
        minePageFallback.textContent = "还没有封面";
      }
      (cover?.texts || []).forEach((text) => appendMinePreviewText(text));
      return;
    }

    const day = page.day || daysMap[page.key];
    if (day?.imageDataUrl) {
      minePageImage.hidden = false;
      minePageImage.src = day.imageDataUrl;
      minePageImage.style.setProperty("--cover-x", `${day.coverPos?.x ?? 50}%`);
      minePageImage.style.setProperty("--cover-y", `${day.coverPos?.y ?? 50}%`);
    }
    if (day?.drawingDataUrl) {
      minePageDrawing.hidden = false;
      minePageDrawing.src = day.drawingDataUrl;
    }
    (day?.texts || []).forEach((text) => appendMinePreviewText(text));
    const hasVisual = Boolean(day?.imageDataUrl || day?.drawingDataUrl || (day?.texts || []).length);
    if (!hasVisual) {
      minePageFallback.hidden = false;
      minePageFallback.textContent = page.label;
    }
  }

  function exportCanvasSize() {
    const width = 1080;
    return {
      width,
      height: ratio === "1:1" ? width : Math.round((width * 4) / 3),
    };
  }

  function drawExportBackground(ctx, width, height, backgroundCss) {
    ctx.fillStyle = "#f7f1ea";
    ctx.fillRect(0, 0, width, height);

    const gradientMatch = String(backgroundCss || "").match(/linear-gradient\([^)]+\)/g);
    const baseGradient = gradientMatch?.[gradientMatch.length - 1];
    const colors = baseGradient
      ? Array.from(baseGradient.matchAll(/#([0-9a-fA-F]{3,8})/g)).map((match) => match[0])
      : [];
    if (colors.length < 2) return;

    const gradient = ctx.createLinearGradient(0, 0, width * 0.2, height);
    colors.forEach((color, index) => {
      gradient.addColorStop(index / Math.max(colors.length - 1, 1), color);
    });
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  async function drawCoverImage(ctx, src, coverPos, width, height) {
    const img = await loadImage(src);
    if (!img) return;
    const scale = Math.max(width / img.width, height / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    const pos = coverPos || { x: 50, y: 50 };
    const x = ((pos.x ?? 50) / 100) * (width - w);
    const y = ((pos.y ?? 50) / 100) * (height - h);
    ctx.drawImage(img, x, y, w, h);
  }

  function wrapExportLine(ctx, text, maxWidth) {
    const chars = Array.from(text || "");
    const lines = [];
    let line = "";
    chars.forEach((char) => {
      const next = line + char;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = char;
      } else {
        line = next;
      }
    });
    lines.push(line);
    return lines;
  }

  function wrapExportText(ctx, text, maxWidth) {
    return String(text || "")
      .split("\n")
      .flatMap((line) => wrapExportLine(ctx, line, maxWidth));
  }

  function drawExportTexts(ctx, texts = [], width) {
    const sourceWidth = Math.max(minePage?.clientWidth || 280, 1);
    texts.forEach((text) => {
      const fontSize = Math.max(10, Math.round((Number(text.fontSize) || 14) * (width / sourceWidth)));
      const maxWidth = Math.max(width * 0.08, width * ((Number(text.width) || 72) / 100));
      const family = fontFamilies[text.fontFamily] || fontFamilies.yuanti;
      const weight = text.bold ? 700 : 400;
      const style = text.italic ? "italic " : "";
      const lineHeight = fontSize * 1.35;

      ctx.save();
      ctx.translate(((Number(text.x) || 50) / 100) * width, ((Number(text.y) || 50) / 100) * ctx.canvas.height);
      ctx.font = `${style}${weight} ${fontSize}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const lines = wrapExportText(ctx, text.text || "", maxWidth);
      const lineWidths = lines.map((line) => ctx.measureText(line).width);
      const blockWidth = Math.min(maxWidth, Math.max(...lineWidths, 0));
      const blockHeight = Math.max(lineHeight, lines.length * lineHeight);
      if ((Number(text.bgOpacity) || 0) > 0) {
        const [r, g, b] = hexToRgb(text.bgColor || "#e8b7a2");
        const padX = fontSize * 0.28;
        const padY = fontSize * 0.22;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(Number(text.bgOpacity) || 0) / 100})`;
        ctx.fillRect(-blockWidth / 2 - padX, -blockHeight / 2 - padY, blockWidth + padX * 2, blockHeight + padY * 2);
      }

      ctx.fillStyle = text.color || "#2b2b2b";
      lines.forEach((line, index) => {
        const y = (index - (lines.length - 1) / 2) * lineHeight;
        ctx.fillText(line, 0, y, maxWidth);
        if (text.underline) {
          const lineWidth = Math.min(maxWidth, ctx.measureText(line).width);
          ctx.fillRect(-lineWidth / 2, y + fontSize * 0.45, lineWidth, Math.max(1, fontSize * 0.06));
        }
      });
      ctx.restore();
    });
  }

  async function renderMinePageExport(page) {
    if (document.fonts?.ready) await document.fonts.ready;
    const { width, height } = exportCanvasSize();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    if (page.type === "cover") {
      drawExportBackground(ctx, width, height, coverData?.backgroundCss);
      if (coverData?.imageDataUrl) await drawCoverImage(ctx, coverData.imageDataUrl, coverData.coverPos, width, height);
      drawExportTexts(ctx, coverData?.texts || [], width);
      if (!coverData?.imageDataUrl && !coverData?.backgroundCss && !(coverData?.texts || []).length) {
        drawExportFallback(ctx, "还没有封面", width, height);
      }
    } else {
      const day = page.day || daysMap[page.key];
      drawExportBackground(ctx, width, height, "");
      if (day?.imageDataUrl) await drawCoverImage(ctx, day.imageDataUrl, day.coverPos, width, height);
      const drawing = await loadImage(day?.drawingDataUrl);
      if (drawing) ctx.drawImage(drawing, 0, 0, width, height);
      drawExportTexts(ctx, day?.texts || [], width);
      if (!dayHasContent(day)) drawExportFallback(ctx, page.label, width, height);
    }

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.92);
    });
  }

  function drawExportFallback(ctx, text, width, height) {
    ctx.fillStyle = "rgba(66, 47, 38, 0.48)";
    ctx.font = `700 ${Math.round(width * 0.055)}px ${fontFamilies.klee}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, width / 2, height / 2, width * 0.72);
  }

  function exportFileName(page) {
    if (page.type === "cover") return "yu-lainian-cover.jpg";
    return `yu-lainian-${page.key}.jpg`;
  }

  async function createExportFile(page) {
    const blob = await renderMinePageExport(page);
    if (!blob) return null;
    return new File([blob], exportFileName(page), { type: "image/jpeg" });
  }

  function downloadFile(file) {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function shareOrDownloadFiles(files, title) {
    if (navigator.canShare?.({ files }) && navigator.share) {
      try {
        await navigator.share({ title, files });
        showToast("已打开系统保存面板");
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    files.forEach((file, index) => {
      window.setTimeout(() => downloadFile(file), index * 180);
    });
    showToast(files.length > 1 ? "图片已开始下载" : "图片已下载");
  }

  async function exportMineCurrent() {
    const page = minePages[mineIndex] || minePages[0];
    if (!page) return;
    showToast("正在生成图片...");
    const file = await createExportFile(page);
    if (file) await shareOrDownloadFiles([file], page.label);
  }

  async function exportMineAll() {
    const pages = minePages.length ? minePages : buildMinePages();
    if (!pages.length) return;
    showToast("正在生成全部图片...");
    const files = [];
    for (const page of pages) {
      const file = await createExportFile(page);
      if (file) files.push(file);
    }
    if (files.length) await shareOrDownloadFiles(files, "予来年日历");
  }

  function openMineExportPicker() {
    openModal({
      title: "导出图片",
      bodyHtml: "<p>要导出正在预览的这一页，还是导出封面和所有已制作日期页？</p>",
      actions: [
        { label: "取消", className: "ghost-btn" },
        { label: "导出当前", className: "solid-btn", onClick: exportMineCurrent },
        { label: "导出全部", className: "solid-btn", onClick: exportMineAll },
      ],
    });
  }

  function showMinePage(index, { animate } = {}) {
    if (!minePages.length) minePages = buildMinePages();
    const nextIndex = Math.min(Math.max(index, 0), minePages.length - 1);
    const page = minePages[nextIndex];
    const apply = () => {
      mineIndex = nextIndex;
      minePage.classList.toggle("is-square", ratio === "1:1");
      minePageLabel.textContent = page.label;
      mineEditBtn.textContent = page.type === "cover" ? "修改封面" : "修改页面";
      renderMinePageContent(page);
      syncMineNav();
    };

    if (!animate || !minePage) {
      apply();
      return;
    }

    window.clearTimeout(mineFlipTimer);
    const direction = nextIndex > mineIndex ? "next" : "prev";
    minePage.classList.remove("is-flipping-next", "is-flipping-prev");
    void minePage.offsetWidth;
    minePage.classList.add(direction === "next" ? "is-flipping-next" : "is-flipping-prev");
    mineFlipTimer = window.setTimeout(() => {
      apply();
      minePage.classList.remove("is-flipping-next", "is-flipping-prev");
    }, 180);
  }

  async function renderMine() {
    coverData = await YuStorage.getCover();
    const createdDays = Object.values(daysMap).filter((day) => dayHasContent(day)).length;
    mineDaysLine.textContent = `已经攒下 ${createdDays} 天给来年`;
    minePages = buildMinePages();
    const preferred = Math.min(Math.max(mineIndex, 0), minePages.length - 1);
    showMinePage(preferred);
  }

  function openMineEdit() {
    const page = minePages[mineIndex] || minePages[0];
    if (!page) return;
    if (page.type === "cover") {
      if (window.YuCover && typeof window.YuCover.openEditor === "function") {
        window.YuCover.openEditor({
          mode: "edit",
          cover: coverData,
          ratio,
          onDone: async () => {
            coverData = await YuStorage.getCover();
            showPanel("mine");
            mineIndex = 0;
            await renderMine();
            showMinePage(0);
          },
        });
      }
      return;
    }
    editorReturn = { tab: "mine", mineIndex, dayKey: page.key };
    openDayEditor(page.key);
  }

  function syncWalkerVisibility() {
    const show = activeTab === "calendar" && dayPanel.hidden;
    if (!appWalkerTrack) return;
    appWalkerTrack.hidden = !show;
    appWalkerTrack.setAttribute("aria-hidden", show ? "false" : "true");
  }

  function showPanel(tab) {
    activeTab = tab;
    appStage.dataset.tab = tab;
    poolPanel.hidden = tab !== "pool";
    calendarPanel.hidden = tab !== "calendar";
    minePanel.hidden = tab !== "mine";
    dayPanel.hidden = true;
    tabButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.tab === tab));
    if (tab === "calendar") renderCalendar();
    if (tab === "pool") renderPool();
    if (tab === "mine") renderMine();
    syncWalkerVisibility();
  }

  function markDirty() {
    dayDirty = true;
  }

  function currentDayState() {
    return JSON.stringify({
      image: dayImageDataUrl,
      assetId: dayAssetId,
      pos: dayCoverPos,
      texts: serializeDayTexts(),
      drawing: dayDrawCanvas.toDataURL("image/png"),
    });
  }

  function serializeDayTexts() {
    return Array.from(dayTextHost.querySelectorAll(".cover-text")).map((el) => ({
      kind: el.dataset.kind || "text",
      dateStyle: el.dataset.dateStyle || "",
      text: el.dataset.text || "",
      fontFamily: el.dataset.fontFamily || "yuanti",
      fontSize: Number(el.dataset.fontSize || 14),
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

  function textStateFromElement(element) {
    return {
      text: element.dataset.text || "写给来年的一句话",
      fontFamily: element.dataset.fontFamily || "yuanti",
      fontSize: Number(element.dataset.fontSize || 14),
      color: element.dataset.color || "#2b2b2b",
      bgColor: element.dataset.bgColor || "#e8b7a2",
      bgOpacity: Number(element.dataset.bgOpacity || 0),
      bold: element.dataset.bold === "true",
      italic: element.dataset.italic === "true",
      underline: element.dataset.underline === "true",
    };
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
    if (content && content.textContent !== state.text) content.textContent = state.text;
  }

  function renderBatchTabs(container, activeBatchId, onSelect) {
    container.replaceChildren();
    colorBatches.forEach((batch) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "color-batch" + (batch.id === activeBatchId ? " is-active" : "");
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

  function renderDayTextColors() {
    renderBatchTabs(dayTextColorBatches, activeTextBatchId, (batchId) => {
      activeTextBatchId = batchId;
      const color = colorFromBatchShade(activeTextBatchId, activeTextShade);
      if (selectedDayText) {
        selectedDayText.dataset.color = color;
        applyTextStyle(selectedDayText);
        markDirty();
      }
      renderDayTextColors();
    });
    syncShadeSlider(dayTextShadeInput, activeTextBatchId, activeTextShade);
  }

  function renderDayBgColors() {
    renderBatchTabs(dayBgColorBatches, activeBgBatchId, (batchId) => {
      activeBgBatchId = batchId;
      const color = colorFromBatchShade(activeBgBatchId, activeBgShade);
      if (selectedDayText) {
        selectedDayText.dataset.bgColor = color;
        applyTextStyle(selectedDayText);
        markDirty();
      }
      renderDayBgColors();
    });
    syncShadeSlider(dayBgShadeInput, activeBgBatchId, activeBgShade);
  }

  function renderDrawColors() {
    renderBatchTabs(drawColorBatches, drawBatchId, (batchId) => {
      drawBatchId = batchId;
      drawErasing = false;
      syncDrawModeButtons();
      renderDrawColors();
    });
    syncShadeSlider(drawShadeInput, drawBatchId, drawShade);
  }

  function syncDrawModeButtons() {
    drawEraserBtn.classList.toggle("is-active", drawErasing);
    drawBrushButtons.forEach((btn) => {
      btn.classList.toggle("is-active", !drawErasing && btn.dataset.brush === drawBrush);
    });
  }

  function selectDayText(element) {
    if (dayMode === "draw") return;
    if (selectedDayText) selectedDayText.classList.remove("is-selected");
    selectedDayText = element;
    if (!element) {
      if (dateStyleControl) dateStyleControl.hidden = true;
      dayTextPanel.hidden = true;
      return;
    }
    selectedDayText.classList.add("is-selected");
    if (dateStyleControl) dateStyleControl.hidden = element.dataset.kind !== "date";
    const state = textStateFromElement(element);
    dayFontFamilySelect.value = state.fontFamily;
    dayFontSizeInput.value = state.fontSize;
    dayBgOpacityInput.value = state.bgOpacity;
    dayBoldBtn.classList.toggle("is-active", state.bold);
    dayItalicBtn.classList.toggle("is-active", state.italic);
    dayUnderlineBtn.classList.toggle("is-active", state.underline);
    const textPos = findColorPosition(state.color);
    const bgPos = findColorPosition(state.bgColor);
    activeTextBatchId = textPos.batchId;
    activeTextShade = textPos.shade;
    activeBgBatchId = bgPos.batchId;
    activeBgShade = bgPos.shade;
    renderDayTextColors();
    renderDayBgColors();
    dayTextPanel.hidden = false;
  }

  function getDateElement() {
    return dayTextHost.querySelector('.cover-text[data-kind="date"]');
  }

  function getTextElement() {
    return dayTextHost.querySelector('.cover-text[data-kind="text"]');
  }

  function createOrUpdateDateElement(style = "dot", { silent = false } = {}) {
    if (!editingDate) return null;
    let element = getDateElement();
    const text = formatDateStyle(editingDate, style);
    if (element) {
      element.dataset.dateStyle = style;
      element.dataset.text = text;
      applyTextStyle(element);
      if (!silent) {
        selectDayText(element);
        markDirty();
      }
      return element;
    }
    element = createDayText({
      kind: "date",
      dateStyle: style,
      text,
      fontFamily: "klee",
      fontSize: 14,
      color: "#2b2b2b",
      bgOpacity: 0,
      bold: true,
      x: 82,
      y: 13,
      width: 26,
    }, { silent });
    if (!silent) selectDayText(element);
    return element;
  }

  function syncDateStyleButtons() {
    const activeStyle = getDateElement()?.dataset.dateStyle || "dot";
    dateStyleButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.dateStyle === activeStyle);
    });
  }

  function createDayText(options = {}, { silent = false } = {}) {
    const element = document.createElement("div");
    element.className = "cover-text" + (options.kind === "date" ? " cover-date" : "");
    element.dataset.id = String(++dayTextId);
    element.dataset.kind = options.kind || "text";
    element.dataset.dateStyle = options.dateStyle || "";
    element.dataset.text = options.text || "写给来年的一句话";
    element.dataset.fontFamily = options.fontFamily || "yuanti";
    element.dataset.fontSize = String(options.fontSize || 14);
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
    content.contentEditable = element.dataset.kind === "date" ? "false" : "true";
    content.spellcheck = false;
    element.appendChild(content);

    const tools = document.createElement("span");
    tools.className = "layer-tools";
    tools.innerHTML = '<button type="button" class="layer-tool" data-action="delete">x</button>';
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
      if (dayMode === "draw") return;
      if (event.target.dataset.action === "delete") {
        element.remove();
        if (selectedDayText === element) selectDayText(null);
        markDirty();
      }
    });

    widthHandle.addEventListener("pointerdown", (event) => startDayWidthResize(event, element));
    scaleHandle.addEventListener("pointerdown", (event) => startDayScaleResize(event, element));

    content.addEventListener("input", () => {
      if (element.dataset.kind === "date") return;
      element.dataset.text = content.textContent || "";
      markDirty();
    });
    content.addEventListener("focus", () => {
      if (dayMode !== "draw") selectDayText(element);
    });
    element.addEventListener("pointerdown", (event) => {
      if (dayMode === "draw") return;
      if (event.target.closest(".layer-tool, .layer-handle")) return;
      event.stopPropagation();
      selectDayText(element);
      const rect = dayCanvas.getBoundingClientRect();
      const originX = event.clientX;
      const originY = event.clientY;
      const startX = parseFloat(element.style.getPropertyValue("--x")) || 50;
      const startY = parseFloat(element.style.getPropertyValue("--y")) || 50;
      let dragging = false;
      element.setPointerCapture(event.pointerId);
      const move = (moveEvent) => {
        const dxPx = moveEvent.clientX - originX;
        const dyPx = moveEvent.clientY - originY;
        if (!dragging) {
          if (Math.hypot(dxPx, dyPx) < 4) return;
          dragging = true;
        }
        const nextX = startX + (dxPx / rect.width) * 100;
        const nextY = startY + (dyPx / rect.height) * 100;
        element.style.setProperty("--x", `${Math.min(Math.max(nextX, 8), 92)}%`);
        element.style.setProperty("--y", `${Math.min(Math.max(nextY, 8), 92)}%`);
        markDirty();
      };
      const up = () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerup", up);
        element.removeEventListener("pointercancel", up);
      };
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerup", up);
      element.addEventListener("pointercancel", up);
    });

    dayTextHost.appendChild(element);
    applyTextStyle(element);
    if (!silent) {
      selectDayText(element);
      if (element.dataset.kind !== "date") content.focus();
      markDirty();
    }
    return element;
  }

  function startDayWidthResize(event, element) {
    if (dayMode === "draw") return;
    event.preventDefault();
    event.stopPropagation();
    selectDayText(element);
    const canvasRect = dayCanvas.getBoundingClientRect();
    const startX = event.clientX;
    const startWidth = element.getBoundingClientRect().width;
    element.setPointerCapture(event.pointerId);

    const move = (moveEvent) => {
      const nextWidth = startWidth + moveEvent.clientX - startX;
      const nextPercent = (nextWidth / canvasRect.width) * 100;
      element.style.setProperty("--text-width", `${Math.min(Math.max(nextPercent, 16), 92)}%`);
      markDirty();
    };
    const up = () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
  }

  function startDayScaleResize(event, element) {
    if (dayMode === "draw") return;
    event.preventDefault();
    event.stopPropagation();
    selectDayText(element);
    const canvasRect = dayCanvas.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = parseFloat(element.style.getPropertyValue("--text-width")) || 72;
    const startSize = Number(element.dataset.fontSize || 14);
    element.setPointerCapture(event.pointerId);

    const move = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;
      const nextSize = Math.min(Math.max(startSize + (deltaX + deltaY) / 6, 14), 64);
      const nextWidth = Math.min(Math.max(startWidth + (deltaX / canvasRect.width) * 100, 16), 92);
      element.dataset.fontSize = String(Math.round(nextSize));
      element.style.setProperty("--text-width", `${nextWidth}%`);
      applyTextStyle(element);
      dayFontSizeInput.value = String(Math.round(nextSize));
      markDirty();
    };
    const up = () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
  }

  function syncPlaceholderTools() {
    const showTools = !dayImageDataUrl && (dayMode === "date" || dayMode === "text");
    dayPlaceholder.classList.toggle("is-tools-hidden", !showTools);
    if (dayImageDataUrl) dayPlaceholder.classList.add("is-hidden");
    else dayPlaceholder.classList.remove("is-hidden");
  }

  function syncDayImageConfirm() {
    if (!dayImageConfirmBtn) return;
    dayImageConfirmBtn.hidden = !dayImageDataUrl || dayImageConfirmed;
    dayImageConfirmBtn.disabled = false;
    dayImageConfirmBtn.classList.remove("is-confirmed");
    dayImageConfirmBtn.setAttribute("aria-label", "确认图片");
  }

  function resizeDrawCanvas() {
    const rect = dayCanvas.getBoundingClientRect();
    const ratioScale = window.devicePixelRatio || 1;
    dayDrawCanvas.width = Math.max(1, Math.floor(rect.width * ratioScale));
    dayDrawCanvas.height = Math.max(1, Math.floor(rect.height * ratioScale));
    dayDrawCanvas.style.width = `${rect.width}px`;
    dayDrawCanvas.style.height = `${rect.height}px`;
    drawCtx = dayDrawCanvas.getContext("2d");
    drawCtx.setTransform(ratioScale, 0, 0, ratioScale, 0, 0);
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
  }

  function loadDrawing(dataUrl) {
    resizeDrawCanvas();
    if (!dataUrl) return;
    const img = new Image();
    img.onload = () => {
      drawCtx.clearRect(0, 0, dayDrawCanvas.width, dayDrawCanvas.height);
      drawCtx.drawImage(img, 0, 0, dayCanvas.clientWidth, dayCanvas.clientHeight);
    };
    img.src = dataUrl;
  }

  function setDayImage(dataUrl, assetId = null) {
    dayImageDataUrl = dataUrl;
    dayAssetId = assetId;
    dayCoverPos = { x: 50, y: 50 };
    dayImageConfirmed = !dataUrl;
    window.clearTimeout(dayImageConfirmTimer);
    if (dataUrl) {
      dayImage.hidden = false;
      dayRemoveImageBtn.hidden = false;
      dayImage.src = dataUrl;
      dayImage.style.setProperty("--cover-x", "50%");
      dayImage.style.setProperty("--cover-y", "50%");
    } else {
      dayImage.hidden = true;
      dayRemoveImageBtn.hidden = true;
      dayImage.removeAttribute("src");
    }
    syncPlaceholderTools();
    syncDayImageConfirm();
    markDirty();
  }

  function setDayMode(mode) {
    dayMode = mode;
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mode === mode);
    });
    syncPlaceholderTools();
    dayDateTools.hidden = true;
    dayTextTools.hidden = true;
    dayDrawTools.hidden = mode !== "draw";
    dayCanvas.classList.toggle("is-drawing", mode === "draw");
    dayCanvas.classList.toggle("is-texting", mode === "text");
    if (mode === "date") {
      const dateElement = createOrUpdateDateElement(getDateElement()?.dataset.dateStyle || "dot", { silent: true });
      selectDayText(dateElement);
      syncDateStyleButtons();
    } else if (mode === "draw") {
      selectDayText(null);
      dayTextPanel.hidden = true;
    } else if (mode === "text") {
      if (selectedDayText?.dataset.kind === "date") selectDayText(null);
      const textElement = selectedDayText || getTextElement();
      if (textElement) selectDayText(textElement);
      else {
        if (dateStyleControl) dateStyleControl.hidden = true;
        renderDayTextColors();
        renderDayBgColors();
        dayTextPanel.hidden = false;
      }
    }
    dayTextHost.classList.toggle("is-locked", mode === "draw");
  }

  function addTextAtPoint(clientX, clientY) {
    const rect = dayCanvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setDayMode("text");
    createDayText({
      x: Math.min(Math.max(x, 12), 88),
      y: Math.min(Math.max(y, 12), 88),
    });
  }

  async function openDayEditor(key) {
    editingDate = key;
    if (editorReturn?.dayKey !== key) {
      editorReturn = { tab: "calendar", mineIndex: 0, dayKey: key };
    }
    dayDirty = false;
    dayPanel.hidden = false;
    poolPanel.hidden = true;
    calendarPanel.hidden = true;
    minePanel.hidden = true;
    syncWalkerVisibility();
    dayTitle.textContent = formatDateLabel(key);
    setRatioClass(dayCanvas);
    dayTextHost.replaceChildren();
    selectedDayText = null;
    dayTextPanel.hidden = true;

    const day = daysMap[key];
    dayImageDataUrl = day?.imageDataUrl || null;
    dayAssetId = day?.assetId || null;
    dayCoverPos = day?.coverPos || { x: 50, y: 50 };
    dayImageConfirmed = Boolean(dayImageDataUrl);
    if (dayImageDataUrl) {
      dayImage.hidden = false;
      dayRemoveImageBtn.hidden = false;
      dayImage.src = dayImageDataUrl;
      dayImage.style.setProperty("--cover-x", `${dayCoverPos.x}%`);
      dayImage.style.setProperty("--cover-y", `${dayCoverPos.y}%`);
    } else {
      dayImage.hidden = true;
      dayRemoveImageBtn.hidden = true;
      dayImage.removeAttribute("src");
    }
    syncDayImageConfirm();

    (day?.texts || []).forEach((text) => createDayText(text, { silent: true }));
    if (!getDateElement()) createOrUpdateDateElement("dot", { silent: true });
    setDayMode("date");
    dayDirty = false;
    window.requestAnimationFrame(() => {
      loadDrawing(day?.drawingDataUrl || null);
      daySnapshot = currentDayState();
      dayDirty = false;
    });
  }

  async function makeThumb() {
    const width = 360;
    const height = ratio === "1:1" ? 360 : Math.round((360 * 4) / 3);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f7f1ea";
    ctx.fillRect(0, 0, width, height);
    if (dayImageDataUrl) {
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.max(width / img.width, height / img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          const x = ((dayCoverPos.x / 100) * (width - w));
          const y = ((dayCoverPos.y / 100) * (height - h));
          ctx.drawImage(img, x, y, w, h);
          resolve();
        };
        img.onerror = resolve;
        img.src = dayImageDataUrl;
      });
    }
    if (dayDrawCanvas.width > 0) {
      ctx.drawImage(dayDrawCanvas, 0, 0, width, height);
    }
    const sourceWidth = Math.max(dayCanvas.clientWidth || 250, 1);
    serializeDayTexts().forEach((text) => {
      const fontSize = Math.max(10, Math.round(text.fontSize * (width / sourceWidth)));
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
      ctx.fillStyle = text.color || "#2b2b2b";
      if (text.underline) {
        const metrics = ctx.measureText(text.text || "");
        ctx.fillRect(-metrics.width / 2, fontSize * 0.45, metrics.width, Math.max(1, fontSize * 0.06));
      }
      ctx.fillText(text.text || "", 0, 0);
      ctx.restore();
    });
    const hasInk = dayImageDataUrl || hasDrawingInk() || serializeDayTexts().length > 0;
    return hasInk ? canvas.toDataURL("image/jpeg", 0.9) : null;
  }

  function hasDrawingInk() {
    if (!drawCtx || !dayDrawCanvas.width) return false;
    try {
      const sample = drawCtx.getImageData(0, 0, dayDrawCanvas.width, dayDrawCanvas.height);
      for (let i = 3; i < sample.data.length; i += 32) {
        if (sample.data[i] > 8) return true;
      }
    } catch (_) {
      return Boolean(dayDrawCanvas.toDataURL("image/png").length > 1000);
    }
    return false;
  }

  async function saveDay() {
    if (!editingDate) return;
    const texts = serializeDayTexts();
    const drawingDataUrl = dayDrawCanvas.toDataURL("image/png");
    const thumbDataUrl = await makeThumb();
    const previous = daysMap[editingDate];
    const payload = {
      id: editingDate,
      imageDataUrl: dayImageDataUrl,
      assetId: dayAssetId,
      coverPos: { ...dayCoverPos },
      texts,
      drawingDataUrl,
      thumbDataUrl,
      hasTextOnly: !thumbDataUrl && texts.length > 0,
      updatedAt: Date.now(),
    };
    await YuStorage.putDay(payload);

    if (previous?.assetId && previous.assetId !== dayAssetId) {
      const oldAsset = await YuStorage.getAsset(previous.assetId);
      if (oldAsset) {
        oldAsset.usedOn = (oldAsset.usedOn || []).filter((key) => key !== editingDate);
        await YuStorage.putAsset(oldAsset);
      }
    }

    if (dayAssetId) {
      const asset = await YuStorage.getAsset(dayAssetId);
      if (asset) {
        const usedOn = new Set(asset.usedOn || []);
        usedOn.add(editingDate);
        asset.usedOn = Array.from(usedOn);
        await YuStorage.putAsset(asset);
      }
    }

    daysMap[editingDate] = payload;
    daySnapshot = currentDayState();
    dayDirty = false;
    showToast("已保存");
    if (editorReturn.tab === "mine") {
      const savedKey = editingDate;
      editingDate = null;
      editorReturn = { tab: "calendar", mineIndex: 0 };
      dayPanel.hidden = true;
      activeTab = "mine";
      appStage.dataset.tab = "mine";
      poolPanel.hidden = true;
      calendarPanel.hidden = true;
      minePanel.hidden = false;
      tabButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.tab === "mine"));
      syncWalkerVisibility();
      await renderMine();
      const idx = minePages.findIndex((page) => page.type === "day" && page.key === savedKey);
      showMinePage(idx >= 0 ? idx : 0);
      return;
    }
    renderMine();
  }

  function confirmLeave(next) {
    if (!dayDirty && currentDayState() === daySnapshot) {
      next();
      return;
    }
    pendingLeave = next;
    openModal({
      title: "是否保存",
      bodyHtml: "<p>当前日期的编辑还没保存，要先保存吗？</p>",
      actions: [
        { label: "取消", className: "ghost-btn", onClick: () => { pendingLeave = null; } },
        {
          label: "不保存",
          className: "ghost-btn",
          onClick: () => {
            const fn = pendingLeave;
            pendingLeave = null;
            dayDirty = false;
            if (fn) fn();
          },
        },
        {
          label: "保存",
          className: "solid-btn",
          onClick: async () => {
            await saveDay();
            const fn = pendingLeave;
            pendingLeave = null;
            if (fn) fn();
          },
        },
      ],
    });
  }

  function leaveDayEditor(toTab) {
    const returnTab = toTab || editorReturn.tab || "calendar";
    const returnMineIndex = editorReturn.mineIndex || 0;
    editingDate = null;
    editorReturn = { tab: "calendar", mineIndex: 0 };
    dayPanel.hidden = true;
    if (returnTab === "mine") mineIndex = returnMineIndex;
    showPanel(returnTab);
  }

  function openDatePicker() {
    pickerYear = viewYear;
    pickerMonth = viewMonth;
    datePickerTitle.textContent = calView === "year" ? "选择年份" : "选择年月";
    monthPickerList.hidden = calView === "year";
    yearPickerList.replaceChildren();
    monthPickerList.replaceChildren();
    for (let y = YEAR_MAX; y >= YEAR_MIN; y -= 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "picker-item" + (y === pickerYear ? " is-active" : "");
      btn.textContent = `${y}年`;
      btn.addEventListener("click", () => {
        pickerYear = y;
        openDatePicker();
      });
      yearPickerList.appendChild(btn);
    }
    for (let m = 0; m < 12; m += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "picker-item" + (m === pickerMonth ? " is-active" : "");
      btn.textContent = `${m + 1}月`;
      btn.addEventListener("click", () => {
        pickerMonth = m;
        openDatePicker();
      });
      monthPickerList.appendChild(btn);
    }
    datePickerSheet.hidden = false;
    const activeYear = yearPickerList.querySelector(".is-active");
    if (activeYear) activeYear.scrollIntoView({ block: "center" });
  }

  async function openPoolPicker() {
    await refreshData();
    poolPickSelectedId = null;
    poolPickConfirm.disabled = true;
    poolPickGrid.replaceChildren();
    if (!assets.length) {
      poolPickGrid.innerHTML = '<p class="empty-hint">素材池还是空的，先去素材池上传吧</p>';
    } else {
      assets.forEach((asset) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pool-item";
        btn.innerHTML = `<img src="${asset.dataUrl}" alt="" />`;
        btn.addEventListener("click", () => {
          poolPickSelectedId = asset.id;
          poolPickGrid.querySelectorAll(".pool-item").forEach((el) => el.classList.remove("is-selected"));
          btn.classList.add("is-selected");
          poolPickConfirm.disabled = false;
        });
        poolPickGrid.appendChild(btn);
      });
    }
    poolPickSheet.hidden = false;
  }

  async function addPoolFiles(fileList) {
    const files = Array.from(fileList || []).filter((file) => file.type.startsWith("image/"));
    if (!files.length) return;
    if (files.length > POOL_UPLOAD_MAX) {
      showToast(`一次最多上传 ${POOL_UPLOAD_MAX} 张`);
      return;
    }
    if (assets.length >= POOL_MAX) {
      showToast(`素材池最多 ${POOL_MAX} 张`);
      return;
    }
    const room = POOL_MAX - assets.length;
    const accepted = files.slice(0, room);
    if (accepted.length < files.length) showToast(`还能再上传 ${room} 张`);
    for (const file of accepted) {
      const dataUrl = await readFileAsDataUrl(file);
      await YuStorage.putAsset({
        id: uid("asset"),
        dataUrl,
        createdAt: Date.now(),
        usedOn: [],
      });
    }
    await refreshData();
    renderPool();
    renderMine();
  }

  async function deleteSelectedAssets() {
    const ids = Array.from(selectedAssetIds);
    if (!ids.length) return;
    const usedMap = [];
    ids.forEach((id) => {
      const asset = assets.find((item) => item.id === id);
      if (asset && asset.usedOn && asset.usedOn.length) {
        usedMap.push({ id, dates: asset.usedOn });
      }
    });

    const runDelete = async () => {
      await YuStorage.deleteAssets(ids);
      selectedAssetIds.clear();
      poolSelecting = false;
      await refreshData();
      renderPool();
      renderMine();
      renderCalendar();
      showToast("已删除");
    };

    if (!usedMap.length) {
      openModal({
        title: "删除素材",
        bodyHtml: `<p>确定删除选中的 ${ids.length} 张图片吗？</p>`,
        actions: [
          { label: "取消", className: "ghost-btn" },
          { label: "删除", className: "solid-btn danger-btn", onClick: runDelete },
        ],
      });
      return;
    }

    const lines = usedMap
      .map((item) => `<li>${item.dates.map(formatDateLabel).join("、")}</li>`)
      .join("");
    openModal({
      title: "这些图片已应用到日历",
      bodyHtml: `<p>删除后，对应日期将失去这张底图引用：</p><ul class="date-list">${lines}</ul><p>是否删除？</p>`,
      actions: [
        { label: "取消", className: "ghost-btn" },
        { label: "删除", className: "solid-btn danger-btn", onClick: runDelete },
      ],
    });
  }

  async function enterApp(options = {}) {
    ratio = options.ratio || YuStorage.readMeta().ratio || "3:4";
    YuStorage.writeMeta({ onboarded: true, ratio });
    await refreshData();
    coverData = await YuStorage.getCover();
    appShell.classList.add("is-active");
    appShell.setAttribute("aria-hidden", "false");
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    highlightDate = null;
    setCalView("month");
    showPanel("calendar");
    setRatioClass(calendarPanel);
    setRatioClass(monthBoard);
    setRatioClass(dayCanvas);
    renderDrawColors();
    renderDayTextColors();
    renderDayBgColors();
    syncDrawModeButtons();
  }

  async function bootIfNeeded() {
    const meta = YuStorage.readMeta();
    if (meta.onboarded) {
      document.getElementById("landing")?.setAttribute("aria-hidden", "true");
      document.getElementById("landing")?.classList.add("is-leaving");
      document.getElementById("journey")?.setAttribute("aria-hidden", "true");
      document.getElementById("coverPage")?.setAttribute("aria-hidden", "true");
      await enterApp({ ratio: meta.ratio });
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (!dayPanel.hidden) {
        confirmLeave(() => leaveDayEditor(tab));
        return;
      }
      showPanel(tab);
    });
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCalView(btn.dataset.view);
      renderCalendar();
    });
  });

  calPrevBtn.addEventListener("click", () => {
    if (calView === "year") viewYear = clampYear(viewYear - 1);
    else {
      const date = new Date(viewYear, viewMonth - 1, 1);
      viewYear = clampYear(date.getFullYear());
      viewMonth = date.getMonth();
    }
    highlightDate = null;
    renderCalendar();
  });

  calNextBtn.addEventListener("click", () => {
    if (calView === "year") viewYear = clampYear(viewYear + 1);
    else {
      const date = new Date(viewYear, viewMonth + 1, 1);
      viewYear = clampYear(date.getFullYear());
      viewMonth = date.getMonth();
    }
    highlightDate = null;
    renderCalendar();
  });

  calJumpBtn.addEventListener("click", () => {
    viewYear = now.getFullYear();
    viewMonth = now.getMonth();
    highlightDate = dateKey(viewYear, viewMonth, now.getDate());
    if (calView === "year") setCalView("year");
    else setCalView("month");
    renderCalendar();
  });

  calTitleBtn.addEventListener("click", openDatePicker);
  datePickerClose.addEventListener("click", () => {
    datePickerSheet.hidden = true;
  });
  datePickerConfirm.addEventListener("click", () => {
    viewYear = clampYear(pickerYear);
    if (calView === "month") viewMonth = pickerMonth;
    datePickerSheet.hidden = true;
    highlightDate = null;
    renderCalendar();
  });

  poolSelectToggle.addEventListener("click", () => {
    poolSelecting = !poolSelecting;
    selectedAssetIds.clear();
    renderPool();
  });
  poolDeleteBtn.addEventListener("click", deleteSelectedAssets);
  poolUploadBtn.addEventListener("click", () => poolImageInput.click());
  poolImageInput.addEventListener("change", async () => {
    await addPoolFiles(poolImageInput.files);
    poolImageInput.value = "";
  });

  clearAllBtn.addEventListener("click", () => {
    openModal({
      title: "清空全部数据",
      bodyHtml: "<p>此操作不可恢复。</p>",
      actions: [
        { label: "取消", className: "ghost-btn" },
        {
          label: "删除",
          className: "solid-btn danger-btn",
          onClick: async () => {
            await YuStorage.clearAll();
            window.location.reload();
          },
        },
      ],
    });
  });

  dayBackBtn.addEventListener("click", () => confirmLeave(() => leaveDayEditor(editorReturn.tab || "calendar")));
  daySaveBtn.addEventListener("click", saveDay);

  minePrevBtn.addEventListener("click", () => showMinePage(mineIndex - 1, { animate: true }));
  mineNextBtn.addEventListener("click", () => showMinePage(mineIndex + 1, { animate: true }));
  mineEditBtn.addEventListener("click", openMineEdit);
  mineExportBtn.addEventListener("click", openMineExportPicker);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setDayMode(btn.dataset.mode));
  });

  dayUploadBtn.addEventListener("click", () => dayImageInput.click());
  dayImageConfirmBtn.addEventListener("click", () => {
    if (!dayImageDataUrl) return;
    dayImageConfirmed = true;
    dayImageConfirmBtn.disabled = true;
    showToast("图片已固定");
    window.clearTimeout(dayImageConfirmTimer);
    dayImageConfirmTimer = window.setTimeout(syncDayImageConfirm, 2200);
  });
  dayRemoveImageBtn.addEventListener("click", () => setDayImage(null, null));
  dayImageInput.addEventListener("change", async () => {
    const file = dayImageInput.files && dayImageInput.files[0];
    dayImageInput.value = "";
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setDayImage(dataUrl, null);
  });
  dayPickPoolBtn.addEventListener("click", openPoolPicker);
  function closePoolPicker() {
    poolPickSheet.hidden = true;
  }

  poolPickClose.addEventListener("click", closePoolPicker);
  poolPickCancel.addEventListener("click", closePoolPicker);
  document.getElementById("poolPickBackdrop")?.addEventListener("click", closePoolPicker);
  poolPickConfirm.addEventListener("click", async () => {
    if (!poolPickSelectedId) return;
    const asset = await YuStorage.getAsset(poolPickSelectedId);
    poolPickSheet.hidden = true;
    if (!asset) return;
    setDayImage(asset.dataUrl, asset.id);
  });

  let canvasTapStart = null;
  dayCanvas.addEventListener("pointerdown", (event) => {
    if (dayMode === "draw") return;
    if (event.target.closest(".day-image-remove, .day-image-confirm, .cover-text, .placeholder-actions, button, input")) return;
    if (dayImage.hidden && dayMode === "date" && !dayPlaceholder.classList.contains("is-tools-hidden")) return;
    canvasTapStart = { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false };
  });
  dayCanvas.addEventListener("pointermove", (event) => {
    if (!canvasTapStart || canvasTapStart.id !== event.pointerId) return;
    if (Math.abs(event.clientX - canvasTapStart.x) > 10 || Math.abs(event.clientY - canvasTapStart.y) > 10) {
      canvasTapStart.moved = true;
    }
  });
  const endCanvasTap = (event) => {
    if (!canvasTapStart || canvasTapStart.id !== event.pointerId) return;
    const start = canvasTapStart;
    canvasTapStart = null;
    if (start.moved) return;
    if (dayMode === "draw") return;
    if (event.target.closest(".day-image-remove, .day-image-confirm, .cover-text, .placeholder-actions, button, input")) return;
    if (dayImage.hidden && !dayPlaceholder.classList.contains("is-hidden") && dayMode === "date") return;
    if (dayMode === "date") {
      const el = createOrUpdateDateElement(getDateElement()?.dataset.dateStyle || "dot", { silent: true });
      if (el) selectDayText(el);
      return;
    }
    addTextAtPoint(event.clientX, event.clientY);
  };
  dayCanvas.addEventListener("pointerup", endCanvasTap);
  dayCanvas.addEventListener("pointercancel", () => {
    canvasTapStart = null;
  });

  dayFontFamilySelect.addEventListener("change", () => {
    if (!selectedDayText) return;
    selectedDayText.dataset.fontFamily = dayFontFamilySelect.value;
    applyTextStyle(selectedDayText);
    markDirty();
  });
  dayFontSizeInput.addEventListener("input", () => {
    if (!selectedDayText) return;
    selectedDayText.dataset.fontSize = dayFontSizeInput.value;
    applyTextStyle(selectedDayText);
    markDirty();
  });
  dayBgOpacityInput.addEventListener("input", () => {
    if (!selectedDayText) return;
    selectedDayText.dataset.bgOpacity = dayBgOpacityInput.value;
    applyTextStyle(selectedDayText);
    markDirty();
  });
  dayBoldBtn.addEventListener("click", () => {
    if (!selectedDayText) return;
    selectedDayText.dataset.bold = String(selectedDayText.dataset.bold !== "true");
    applyTextStyle(selectedDayText);
    dayBoldBtn.classList.toggle("is-active");
    markDirty();
  });
  dayItalicBtn.addEventListener("click", () => {
    if (!selectedDayText) return;
    selectedDayText.dataset.italic = String(selectedDayText.dataset.italic !== "true");
    applyTextStyle(selectedDayText);
    dayItalicBtn.classList.toggle("is-active");
    markDirty();
  });
  dayUnderlineBtn.addEventListener("click", () => {
    if (!selectedDayText) return;
    selectedDayText.dataset.underline = String(selectedDayText.dataset.underline !== "true");
    applyTextStyle(selectedDayText);
    dayUnderlineBtn.classList.toggle("is-active");
    markDirty();
  });
  dayTextShadeInput.addEventListener("input", () => {
    activeTextShade = Number(dayTextShadeInput.value);
    const color = colorFromBatchShade(activeTextBatchId, activeTextShade);
    dayTextShadeInput.style.setProperty("--shade-thumb", color);
    if (!selectedDayText) return;
    selectedDayText.dataset.color = color;
    applyTextStyle(selectedDayText);
    markDirty();
  });
  dayBgShadeInput.addEventListener("input", () => {
    activeBgShade = Number(dayBgShadeInput.value);
    const color = colorFromBatchShade(activeBgBatchId, activeBgShade);
    dayBgShadeInput.style.setProperty("--shade-thumb", color);
    if (!selectedDayText) return;
    selectedDayText.dataset.bgColor = color;
    applyTextStyle(selectedDayText);
    markDirty();
  });

  drawShadeInput.addEventListener("input", () => {
    drawShade = Number(drawShadeInput.value);
    drawShadeInput.style.setProperty("--shade-thumb", colorFromBatchShade(drawBatchId, drawShade));
  });
  drawBrushButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      drawBrush = btn.dataset.brush;
      drawErasing = false;
      syncDrawModeButtons();
    });
  });
  dateStyleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      createOrUpdateDateElement(btn.dataset.dateStyle || "cn");
      syncDateStyleButtons();
    });
  });
  drawEraserBtn.addEventListener("click", () => {
    drawErasing = true;
    syncDrawModeButtons();
  });
  drawClearBtn.addEventListener("click", () => {
    if (!drawCtx) return;
    drawCtx.clearRect(0, 0, dayCanvas.clientWidth, dayCanvas.clientHeight);
    markDirty();
  });

  function drawTexturedSegment(from, to, baseSize, color) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const steps = Math.max(1, Math.ceil(distance / 5));
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.strokeStyle = color;
    drawCtx.fillStyle = color;

    if (drawBrush === "pen") {
      drawCtx.globalAlpha = 0.96;
      drawCtx.lineCap = "round";
      drawCtx.lineJoin = "round";
      drawCtx.lineWidth = baseSize * 0.82;
      drawCtx.beginPath();
      drawCtx.moveTo(from.x, from.y);
      drawCtx.lineTo(to.x, to.y);
      drawCtx.stroke();
      return;
    }

    if (drawBrush === "brush") {
      drawCtx.globalAlpha = 0.78;
      drawCtx.lineCap = "round";
      drawCtx.lineJoin = "round";
      drawCtx.lineWidth = baseSize * (1.55 + Math.min(distance, 18) / 42);
      drawCtx.beginPath();
      drawCtx.moveTo(from.x, from.y);
      drawCtx.lineTo(to.x, to.y);
      drawCtx.stroke();
      drawCtx.globalAlpha = 0.28;
      drawCtx.lineWidth = Math.max(1, baseSize * 0.34);
      drawCtx.beginPath();
      drawCtx.moveTo(from.x + 1.4, from.y - 0.8);
      drawCtx.lineTo(to.x + 1.4, to.y - 0.8);
      drawCtx.stroke();
      return;
    }

    if (drawBrush === "oil") {
      drawCtx.globalAlpha = 0.86;
      drawCtx.lineCap = "round";
      drawCtx.lineJoin = "round";
      drawCtx.lineWidth = baseSize * 1.18;
      drawCtx.beginPath();
      drawCtx.moveTo(from.x, from.y);
      drawCtx.lineTo(to.x, to.y);
      drawCtx.stroke();
      drawCtx.globalAlpha = 0.38;
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const x = from.x + dx * t + (Math.random() - 0.5) * baseSize * 0.7;
        const y = from.y + dy * t + (Math.random() - 0.5) * baseSize * 0.7;
        drawCtx.beginPath();
        drawCtx.arc(x, y, Math.max(1, baseSize * (0.18 + Math.random() * 0.18)), 0, Math.PI * 2);
        drawCtx.fill();
      }
      return;
    }

    drawCtx.globalAlpha = 0.48;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    drawCtx.lineWidth = baseSize * 0.58;
    drawCtx.beginPath();
    drawCtx.moveTo(from.x, from.y);
    drawCtx.lineTo(to.x, to.y);
    drawCtx.stroke();
    drawCtx.globalAlpha = 0.2;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = from.x + dx * t + (Math.random() - 0.5) * baseSize;
      const y = from.y + dy * t + (Math.random() - 0.5) * baseSize;
      drawCtx.fillRect(x, y, 1, 1);
    }
  }

  dayDrawCanvas.addEventListener("pointerdown", (event) => {
    if (dayMode !== "draw" || !drawCtx) return;
    drawing = true;
    dayDrawCanvas.setPointerCapture(event.pointerId);
    const rect = dayDrawCanvas.getBoundingClientRect();
    drawLastPoint = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    drawCtx.beginPath();
    drawCtx.moveTo(drawLastPoint.x, drawLastPoint.y);
  });
  dayDrawCanvas.addEventListener("pointermove", (event) => {
    if (!drawing || !drawCtx) return;
    const rect = dayDrawCanvas.getBoundingClientRect();
    const baseSize = Number(drawSizeInput.value) || 8;
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (!drawLastPoint) drawLastPoint = point;
    if (drawErasing) {
      drawCtx.globalCompositeOperation = "destination-out";
      drawCtx.globalAlpha = 1;
      drawCtx.strokeStyle = "rgba(0,0,0,1)";
      drawCtx.lineCap = "round";
      drawCtx.lineJoin = "round";
      drawCtx.lineWidth = baseSize * 1.4;
      drawCtx.beginPath();
      drawCtx.moveTo(drawLastPoint.x, drawLastPoint.y);
      drawCtx.lineTo(point.x, point.y);
      drawCtx.stroke();
    } else {
      drawTexturedSegment(drawLastPoint, point, baseSize, colorFromBatchShade(drawBatchId, drawShade));
    }
    drawLastPoint = point;
    markDirty();
  });
  const endDraw = () => {
    drawing = false;
    drawLastPoint = null;
    if (drawCtx) {
      drawCtx.globalCompositeOperation = "source-over";
      drawCtx.globalAlpha = 1;
      drawCtx.lineCap = "round";
    }
  };
  dayDrawCanvas.addEventListener("pointerup", endDraw);
  dayDrawCanvas.addEventListener("pointercancel", endDraw);

  dayImage.addEventListener("pointerdown", (event) => {
    if (dayMode !== "date" || dayImage.hidden || dayImageConfirmed) return;
    event.preventDefault();
    const rect = dayCanvas.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const start = { ...dayCoverPos };
    let moved = false;
    const move = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
      if (!moved) return;
      if (canvasTapStart) canvasTapStart.moved = true;
      dayCoverPos = {
        x: Math.min(Math.max(start.x - (dx / rect.width) * 100, 0), 100),
        y: Math.min(Math.max(start.y - (dy / rect.height) * 100, 0), 100),
      };
      dayImage.style.setProperty("--cover-x", `${dayCoverPos.x}%`);
      dayImage.style.setProperty("--cover-y", `${dayCoverPos.y}%`);
      markDirty();
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  });

  modalBackdrop.addEventListener("click", closeModal);
  window.addEventListener("resize", () => {
    if (!dayPanel.hidden) {
      const drawingUrl = dayDrawCanvas.toDataURL("image/png");
      loadDrawing(drawingUrl);
    }
  });

  window.YuApp = {
    enter: enterApp,
    bootIfNeeded,
  };

  bootIfNeeded();
})();
