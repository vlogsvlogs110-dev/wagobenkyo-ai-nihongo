// Smart Client-side Vision Engine for Flutter Web (100% Free, No API Key)
// - COCO-SSD: tìm khung từng vật trong ảnh
// - CLIP (Transformers.js): so từng khung + cả ảnh với kho từ vựng của app -> ra đúng tên
// - Tesseract.js: đọc chữ tiếng Nhật
(function () {
  const CLIP_MODEL = 'Xenova/clip-vit-base-patch32';
  const TRANSFORMERS_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3';

  let _cocoModel = null;
  let _cocoInit = null;
  let _mobilenetModel = null;
  let _mobilenetInit = null;
  let _ocrWorker = null;
  let _ocrInit = null;

  let _T = null;
  let _clipTok = null;
  let _clipProc = null;
  let _clipText = null;
  let _clipVision = null;
  let _clipInit = null;

  let _labelKey = '';
  let _labels = [];
  let _textEmb = null;
  let _embDim = 0;
  let _labelInit = null;

  const _loadingScripts = {};

  function loadScript(src) {
    if (_loadingScripts[src]) return _loadingScripts[src];
    _loadingScripts[src] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
    return _loadingScripts[src];
  }

  // ---------- COCO-SSD (khung vật thể) ----------
  function ensureCoco() {
    if (_cocoModel) return Promise.resolve(_cocoModel);
    if (_cocoInit) return _cocoInit;
    _cocoInit = (async () => {
      if (!window.tf) {
        await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
      }
      if (!window.cocoSsd) {
        await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
      }
      _cocoModel = await window.cocoSsd.load({ base: 'mobilenet_v2' });
      return _cocoModel;
    })();
    _cocoInit.catch(() => { _cocoInit = null; });
    return _cocoInit;
  }

  // ---------- MobileNet (1000 lớp ImageNet chi tiết: triceratops, espresso, keyboard...) ----------
  function ensureMobileNet() {
    if (_mobilenetModel) return Promise.resolve(_mobilenetModel);
    if (_mobilenetInit) return _mobilenetInit;
    _mobilenetInit = (async () => {
      if (!window.tf) {
        await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
      }
      if (!window.mobilenet) {
        await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js');
      }
      _mobilenetModel = await window.mobilenet.load({ version: 2, alpha: 1.0 });
      return _mobilenetModel;
    })();
    _mobilenetInit.catch(() => { _mobilenetInit = null; });
    return _mobilenetInit;
  }

  // ---------- CLIP (gọi tên vật theo kho từ vựng) ----------
  function ensureClip() {
    if (_clipVision) return Promise.resolve();
    if (_clipInit) return _clipInit;
    _clipInit = (async () => {
      _T = await import(TRANSFORMERS_URL);
      _T.env.allowLocalModels = false;
      const [tok, proc, tm, vm] = await Promise.all([
        _T.AutoTokenizer.from_pretrained(CLIP_MODEL),
        _T.AutoProcessor.from_pretrained(CLIP_MODEL),
        _T.CLIPTextModelWithProjection.from_pretrained(CLIP_MODEL),
        _T.CLIPVisionModelWithProjection.from_pretrained(CLIP_MODEL),
      ]);
      _clipTok = tok;
      _clipProc = proc;
      _clipText = tm;
      _clipVision = vm;
    })();
    _clipInit.catch((e) => {
      console.warn('CLIP load failed', e);
      _clipInit = null;
    });
    return _clipInit;
  }

  function l2normalize(arr, rows, dim) {
    for (let r = 0; r < rows; r++) {
      let s = 0;
      for (let k = 0; k < dim; k++) s += arr[r * dim + k] * arr[r * dim + k];
      const inv = 1 / Math.max(1e-8, Math.sqrt(s));
      for (let k = 0; k < dim; k++) arr[r * dim + k] *= inv;
    }
  }

  // Tính sẵn vector chữ cho toàn bộ kho từ (chỉ làm 1 lần) -> mỗi lần quét rất nhanh
  function ensureLabelEmbeddings(labels) {
    const key = labels.join('|');
    if (key === _labelKey && _textEmb) return Promise.resolve();
    if (_labelInit && _labelInit.key === key) return _labelInit.promise;

    const promise = (async () => {
      await ensureClip();
      const prompts = labels.map((l) => `a photo of a ${l}`);
      const inputs = _clipTok(prompts, { padding: true, truncation: true });
      const { text_embeds } = await _clipText(inputs);
      _embDim = text_embeds.dims[1];
      _textEmb = Float32Array.from(text_embeds.data);
      l2normalize(_textEmb, labels.length, _embDim);
      _labels = labels.slice();
      _labelKey = key;
    })();
    _labelInit = { key, promise };
    promise.catch(() => { _labelInit = null; });
    return promise;
  }

  async function canvasToRawImage(c) {
    const blob = await new Promise((resolve) => c.toBlob(resolve, 'image/jpeg', 0.92));
    return _T.RawImage.fromBlob(blob);
  }

  async function clipClassify(canvases) {
    const images = await Promise.all(canvases.map(canvasToRawImage));
    const inputs = await _clipProc(images);
    const { image_embeds } = await _clipVision(inputs);
    const n = canvases.length;
    const d = _embDim;
    const img = Float32Array.from(image_embeds.data);
    l2normalize(img, n, d);

    const L = _labels.length;
    const out = [];
    for (let i = 0; i < n; i++) {
      const logits = new Float32Array(L);
      let max = -Infinity;
      for (let j = 0; j < L; j++) {
        let s = 0;
        for (let k = 0; k < d; k++) s += img[i * d + k] * _textEmb[j * d + k];
        s *= 100;
        logits[j] = s;
        if (s > max) max = s;
      }
      let sum = 0;
      for (let j = 0; j < L; j++) {
        logits[j] = Math.exp(logits[j] - max);
        sum += logits[j];
      }
      const ranked = [];
      for (let j = 0; j < L; j++) ranked.push([j, logits[j] / sum]);
      ranked.sort((a, b) => b[1] - a[1]);
      out.push(ranked.slice(0, 5).map(([j, p]) => ({ label: _labels[j], prob: p })));
    }
    return out;
  }

  // ---------- Tesseract OCR (chữ Nhật) ----------
  function ensureOcrWorker() {
    if (_ocrWorker) return Promise.resolve(_ocrWorker);
    if (_ocrInit) return _ocrInit;
    _ocrInit = (async () => {
      if (!window.Tesseract) {
        await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
      }
      if (!window.Tesseract) return null;
      const worker = await window.Tesseract.createWorker('jpn', 1, { logger: () => {} });
      await worker.setParameters({ preserve_interword_spaces: '0', tessedit_pageseg_mode: '3' });
      _ocrWorker = worker;
      return worker;
    })();
    _ocrInit.catch(() => { _ocrInit = null; });
    return _ocrInit;
  }

  function decodeImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Cannot decode image'));
      img.src = dataUrl;
    });
  }

  function createScaledCanvas(img, maxDim) {
    const origW = img.naturalWidth || img.width;
    const origH = img.naturalHeight || img.height;
    const ratio = Math.min(1, maxDim / Math.max(origW, origH));
    const w = Math.max(1, Math.round(origW * ratio));
    const h = Math.max(1, Math.round(origH * ratio));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0, w, h);
    return { canvas, scaleBackX: origW / w, scaleBackY: origH / h };
  }

  function createOcrCanvas(src) {
    const w = src.width;
    const h = src.height;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(src, 0, 0);
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const contrast = 1.45;
    const intercept = 128 * (1 - contrast);
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      const v = Math.max(0, Math.min(255, gray * contrast + intercept));
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
    }
    ctx.putImageData(imgData, 0, 0);
    return c;
  }

  function cropCanvas(src, bbox) {
    const [x, y, w, h] = bbox;
    const pad = 0.1;
    const cx = Math.max(0, x - w * pad);
    const cy = Math.max(0, y - h * pad);
    const cw = Math.min(src.width - cx, w * (1 + 2 * pad));
    const ch = Math.min(src.height - cy, h * (1 + 2 * pad));
    const c = document.createElement('canvas');
    c.width = 224;
    c.height = 224;
    c.getContext('2d').drawImage(src, cx, cy, cw, ch, 0, 0, 224, 224);
    return c;
  }

  async function runOcr(ocrCanvas, sx, sy) {
    try {
      const worker = await Promise.race([
        ensureOcrWorker(),
        new Promise((r) => setTimeout(() => r(null), 5000)),
      ]);
      if (!worker) return [];
      const res = await Promise.race([
        worker.recognize(ocrCanvas),
        new Promise((r) => setTimeout(() => r(null), 5000)),
      ]);
      if (!res || !res.data || !res.data.lines) return [];
      const jaRegex = /[\u3040-\u30FF\u4E00-\u9FFF]/;
      const noise = /[^\u3040-\u30FF\u4E00-\u9FFFA-Za-z0-9\s、。！？ー・]/g;
      const out = [];
      for (const line of res.data.lines) {
        const conf = typeof line.confidence === 'number' ? line.confidence : 0;
        if (conf < 45) continue;
        const text = (line.text || '').replace(noise, '').replace(/\s+/g, '').trim();
        if (!text || !jaRegex.test(text)) continue;
        if (text.length === 1 && conf < 72) continue;
        const b = line.bbox || { x0: 0, y0: 0, x1: 0, y1: 0 };
        out.push({
          text,
          x: (b.x0 || 0) * sx,
          y: (b.y0 || 0) * sy,
          w: Math.max(0, ((b.x1 || 0) - (b.x0 || 0)) * sx),
          h: Math.max(0, ((b.y1 || 0) - (b.y0 || 0)) * sy),
        });
      }
      return out;
    } catch (_) {
      return [];
    }
  }

  function parseLabels(labelsJson) {
    try {
      const arr = JSON.parse(labelsJson || '[]');
      return Array.isArray(arr) ? arr.map(String).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }

  // Tải sẵn mọi model khi người dùng vừa mở màn hình quét
  window.preloadVisionEngine = function (labelsJson) {
    const labels = parseLabels(labelsJson);
    ensureCoco().catch(() => {});
    ensureMobileNet().catch(() => {});
    if (labels.length) ensureLabelEmbeddings(labels).catch(() => {});
    ensureOcrWorker().catch(() => {});
  };

  window.analyzeImageOnWeb = async function (dataUrl, labelsJson) {
    const labels = parseLabels(labelsJson);
    const img = await decodeImage(dataUrl);
    const { canvas, scaleBackX, scaleBackY } = createScaledCanvas(img, 960);
    const ocrCanvas = createOcrCanvas(canvas);

    const clipReady = labels.length
      ? ensureLabelEmbeddings(labels).then(() => true).catch(() => false)
      : Promise.resolve(false);

    const [cocoPreds, mobilenetModel, texts, hasClip] = await Promise.all([
      ensureCoco()
        .then((m) => m.detect(canvas, 15, 0.45))
        .catch(() => []),
      ensureMobileNet().catch(() => null),
      runOcr(ocrCanvas, scaleBackX, scaleBackY),
      clipReady,
    ]);

    const imgArea = canvas.width * canvas.height;
    const boxes = (cocoPreds || [])
      .filter((p) => {
        if (!p || !Array.isArray(p.bbox)) return false;
        const [ , , bw, bh ] = p.bbox;
        if (bw < 32 || bh < 32) return false;
        if (bw * bh > imgArea * 0.85) return false;
        return true;
      })
      .sort((a, b) => b.score - a.score);
    const refineBoxes = boxes.slice(0, 4);
    const croppedCanvases = refineBoxes.map((p) => cropCanvas(canvas, p.bbox));

    // Quét chuyên sâu đa vùng: cắt thêm 4 góc (trên-trái, trên-phải, dưới-trái, dưới-phải)
    // để không bỏ sót vật ở xa như cửa sổ, ghế, bàn, chậu cây, tường...
    const cw = canvas.width;
    const ch = canvas.height;
    const gridRegions = [
      [0, 0, cw * 0.55, ch * 0.55],
      [cw * 0.45, 0, cw * 0.55, ch * 0.55],
      [0, ch * 0.45, cw * 0.55, ch * 0.55],
      [cw * 0.45, ch * 0.45, cw * 0.55, ch * 0.55],
    ];
    const gridCanvases = gridRegions.map((r) => cropCanvas(canvas, r));

    let clipResults = null;
    if (hasClip) {
      try {
        clipResults = await clipClassify([canvas, ...croppedCanvases, ...gridCanvases]);
      } catch (e) {
        console.warn('CLIP classify failed', e);
      }
    }

    let mobilenetFull = [];
    let mobilenetCrops = [];
    if (mobilenetModel) {
      try {
        const mnTasks = [
          mobilenetModel.classify(canvas, 4).catch(() => []),
          ...croppedCanvases.map((c) => mobilenetModel.classify(c, 2).catch(() => [])),
        ];
        const mnRes = await Promise.all(mnTasks);
        mobilenetFull = mnRes[0] || [];
        mobilenetCrops = mnRes.slice(1);
      } catch (_) {}
    }

    const objects = [];
    const seen = new Set();
    const push = (o) => {
      const k = o.label.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      objects.push(o);
    };

    boxes.forEach((p, idx) => {
      let label = String(p.class);
      let conf = p.score;
      let engine = 'COCO-SSD';

      // Ưu tiên MobileNet trên vùng cắt nếu tự tin >= 35% (sửa lỗi COCO nhận nhầm khủng long thành voi)
      const mnTop = idx < mobilenetCrops.length && mobilenetCrops[idx] && mobilenetCrops[idx][0];
      const clipTop = clipResults && idx < refineBoxes.length && clipResults[idx + 1] && clipResults[idx + 1][0];

      if (mnTop && mnTop.probability >= 0.35) {
        label = String(mnTop.className || '').split(',')[0].trim();
        conf = mnTop.probability;
        engine = 'MobileNet';
      } else if (clipTop && clipTop.prob >= 0.38) {
        label = clipTop.label;
        conf = clipTop.prob;
        engine = 'CLIP';
      }

      push({
        label,
        confidence: conf,
        x: p.bbox[0] * scaleBackX,
        y: p.bbox[1] * scaleBackY,
        w: p.bbox[2] * scaleBackX,
        h: p.bbox[3] * scaleBackY,
        engine,
      });
    });

    // Bổ sung nhãn toàn ảnh từ CLIP (>= 15%) và 4 vùng góc (>= 20%)
    if (clipResults && clipResults[0]) {
      let added = 0;
      for (const r of clipResults[0]) {
        if (added >= 5) break;
        if (r.prob < 0.15) break;
        push({ label: r.label, confidence: r.prob, x: null, y: null, w: null, h: null, engine: 'CLIP Toàn cảnh' });
        added++;
      }
    }
    const gridStartIdx = 1 + refineBoxes.length;
    if (clipResults && clipResults.length > gridStartIdx) {
      for (let g = 0; g < gridRegions.length; g++) {
        const resList = clipResults[gridStartIdx + g] || [];
        const top = resList[0];
        if (top && top.prob >= 0.22 && objects.length < 12) {
          const r = gridRegions[g];
          push({
            label: top.label,
            confidence: top.prob,
            x: r[0] * scaleBackX,
            y: r[1] * scaleBackY,
            w: r[2] * scaleBackX,
            h: r[3] * scaleBackY,
            engine: 'CLIP Đa vùng',
          });
        }
      }
    }
    for (const m of mobilenetFull) {
      if (!m || m.probability < 0.22 || objects.length >= 12) continue;
      const lbl = String(m.className || '').split(',')[0].trim();
      if (lbl) push({ label: lbl, confidence: m.probability, x: null, y: null, w: null, h: null, engine: 'MobileNet' });
    }

    return JSON.stringify({ objects, texts, clip: !!clipResults });
  };
})();
