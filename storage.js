(() => {
  const DB_NAME = "yu-lainian";
  const DB_VERSION = 2;
  const META_KEY = "yu-lainian-meta";
  const STORE_ASSETS = "assets";
  const STORE_DAYS = "days";
  const STORE_COVER = "cover";
  const COVER_ID = "main";

  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_ASSETS)) {
          db.createObjectStore(STORE_ASSETS, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORE_DAYS)) {
          db.createObjectStore(STORE_DAYS, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORE_COVER)) {
          db.createObjectStore(STORE_COVER, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return dbPromise;
  }

  function txDone(tx) {
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("aborted"));
    });
  }

  function req(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function readMeta() {
    try {
      return JSON.parse(localStorage.getItem(META_KEY) || "null") || {};
    } catch (_) {
      return {};
    }
  }

  function writeMeta(patch) {
    const next = { ...readMeta(), ...patch };
    localStorage.setItem(META_KEY, JSON.stringify(next));
    return next;
  }

  async function clearAll() {
    localStorage.removeItem(META_KEY);
    const db = await openDb();
    const storeNames = [STORE_ASSETS, STORE_DAYS];
    if (db.objectStoreNames.contains(STORE_COVER)) storeNames.push(STORE_COVER);
    const tx = db.transaction(storeNames, "readwrite");
    tx.objectStore(STORE_ASSETS).clear();
    tx.objectStore(STORE_DAYS).clear();
    if (db.objectStoreNames.contains(STORE_COVER)) tx.objectStore(STORE_COVER).clear();
    await txDone(tx);
  }

  async function getCover() {
    const db = await openDb();
    if (!db.objectStoreNames.contains(STORE_COVER)) return null;
    const tx = db.transaction(STORE_COVER, "readonly");
    const row = await req(tx.objectStore(STORE_COVER).get(COVER_ID));
    await txDone(tx);
    return row || null;
  }

  async function putCover(cover) {
    const db = await openDb();
    const tx = db.transaction(STORE_COVER, "readwrite");
    const payload = { ...cover, id: COVER_ID };
    tx.objectStore(STORE_COVER).put(payload);
    await txDone(tx);
    return payload;
  }

  async function listAssets() {
    const db = await openDb();
    const tx = db.transaction(STORE_ASSETS, "readonly");
    const rows = await req(tx.objectStore(STORE_ASSETS).getAll());
    await txDone(tx);
    return (rows || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  async function getAsset(id) {
    const db = await openDb();
    const tx = db.transaction(STORE_ASSETS, "readonly");
    const row = await req(tx.objectStore(STORE_ASSETS).get(id));
    await txDone(tx);
    return row || null;
  }

  async function putAsset(asset) {
    const db = await openDb();
    const tx = db.transaction(STORE_ASSETS, "readwrite");
    tx.objectStore(STORE_ASSETS).put(asset);
    await txDone(tx);
    return asset;
  }

  async function deleteAssets(ids) {
    const db = await openDb();
    const tx = db.transaction([STORE_ASSETS, STORE_DAYS], "readwrite");
    const assetStore = tx.objectStore(STORE_ASSETS);
    const dayStore = tx.objectStore(STORE_DAYS);
    const days = await req(dayStore.getAll());
    for (const id of ids) {
      assetStore.delete(id);
      for (const day of days || []) {
        if (day.assetId === id) {
          day.assetId = null;
          day.imageDataUrl = null;
          day.thumbDataUrl = day.drawingDataUrl ? day.thumbDataUrl : null;
          if (!day.thumbDataUrl && !(day.texts && day.texts.length) && !day.drawingDataUrl) {
            day.hasTextOnly = false;
          } else if (!day.thumbDataUrl && day.texts && day.texts.length) {
            day.hasTextOnly = true;
          }
          dayStore.put(day);
        }
      }
    }
    await txDone(tx);
  }

  async function listDays() {
    const db = await openDb();
    const tx = db.transaction(STORE_DAYS, "readonly");
    const rows = await req(tx.objectStore(STORE_DAYS).getAll());
    await txDone(tx);
    return rows || [];
  }

  async function getDay(id) {
    const db = await openDb();
    const tx = db.transaction(STORE_DAYS, "readonly");
    const row = await req(tx.objectStore(STORE_DAYS).get(id));
    await txDone(tx);
    return row || null;
  }

  async function putDay(day) {
    const db = await openDb();
    const tx = db.transaction(STORE_DAYS, "readwrite");
    tx.objectStore(STORE_DAYS).put(day);
    await txDone(tx);
    return day;
  }

  async function getDaysMap() {
    const days = await listDays();
    const map = {};
    days.forEach((day) => {
      map[day.id] = day;
    });
    return map;
  }

  window.YuStorage = {
    META_KEY,
    COVER_ID,
    readMeta,
    writeMeta,
    clearAll,
    listAssets,
    getAsset,
    putAsset,
    deleteAssets,
    listDays,
    getDay,
    putDay,
    getDaysMap,
    getCover,
    putCover,
  };
})();
