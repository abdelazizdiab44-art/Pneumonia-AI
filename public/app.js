const copy = {
  en: {
    title: 'Pneumonia Detection', navigation: 'Main navigation', project: 'About the project', name: 'Pneumonia', detection: 'Detection',
    intro: 'This project uses a trained model to classify lung X-rays into Normal and Pneumonia. The results show the model’s score and how it was classified.',
    analyze: 'Analyze an X-ray', art: 'Lung illustration', artAlt: 'Anatomical illustration of lungs expanding and contracting',
    subtitle: 'Upload an image to preview it, or try an example to see how the results appear.', model: 'Trained model',
    modelFile: 'Choose a Keras model', modelMissing: 'Select the .keras file exported from your notebook.', modelReady: 'Trained model ready.',
    modelLoading: 'Preparing the model…', modelInvalid: 'Choose a valid .keras file up to 128 MB.',
    modelUnavailable: 'A trained model is needed to classify your image. You can preview it or try an example here.',
    upload: 'Upload an X-ray', drop: 'Drop your X-ray image here', choose: 'Choose an image', change: 'Change image',
    previewAlt: 'Preview of your selected X-ray', example: 'Try an example', exampleKind: 'Example classification',
    exampleReady: 'Example ready', preset: 'This example uses a preset score.', results: 'Analysis results',
    exampleResult: 'Example result', waiting: 'Waiting for an image', waitingText: 'Try an example to see the classification and score.',
    score: 'Pneumonia score', scoreMeaning: 'What does the score mean?', cutoff: 'The model classifies an image as Pneumonia when its score is 0.50 or higher.',
    run: 'Analyze image', imageBad: 'Choose a JPG, PNG, or BMP image up to 25 MB.', imageUnreadable: 'This image could not be opened.',
    imageReady: 'Image ready', readyToRun: 'Select Analyze image to run the model.', readyToTry: 'Select Analyze image to see the example result.',
    sampleLoading: 'Loading example…', running: 'Analyzing the image…', pneumonia: 'Pneumonia', normal: 'Normal',
    above: 'The score meets the model’s cutoff for Pneumonia.', below: 'The score falls below the model’s cutoff for Pneumonia.',
    missingRuntime: 'Install model support with Install_Model_Support.cmd and reopen Launch.cmd.',
    failed: 'Analysis failed. Check the image and the model file.', offline: 'The local server could not be reached. Reopen Launch.cmd.',
    educational: 'For educational use only.', webPrivacy: 'Your image stays in this browser. The model loads the first time you analyze an image.',
    webModelUnavailable: 'The model could not load. Check your connection and try again.', imageDimensions: 'Choose an image under 25 megapixels.',
  },
  ar: {
    title: 'كشف الالتهاب الرئوي', navigation: 'التنقّل الرئيسي', project: 'عن المشروع', name: 'كشف', detection: 'الالتهاب الرئوي',
    intro: 'المشروع بيستخدم نموذج متدرّب على صور أشعة الرئة عشان يصنّف الصورة لفئة طبيعية أو التهاب رئوي. النتيجة بتوضح درجة النموذج وإزاي اختار الفئة.',
    analyze: 'حلّلي صورة الأشعة', art: 'رسم توضيحي للرئتين', artAlt: 'رسم توضيحي للرئتين بحركة تنفّس مستمرة',
    subtitle: 'ارفعي صورة لمعاينتها، أو جرّبي مثال عشان تشوفي شكل النتيجة.', model: 'النموذج المدرّب',
    modelFile: 'اختاري ملف Keras', modelMissing: 'اختاري ملف ‎.keras‎ اللي حفظتيه من الـNotebook.', modelReady: 'النموذج المدرّب جاهز.',
    modelLoading: 'جاري تجهيز النموذج…', modelInvalid: 'اختاري ملف Keras صالح بحجم أقصاه 128 ميجابايت.',
    modelUnavailable: 'تصنيف صورتك محتاج النموذج المدرّب. تقدري تعايني الصورة أو تجرّبي مثال هنا.',
    upload: 'ضيفي صورة أشعة', drop: 'اسحبي صورة الأشعة هنا', choose: 'اختاري صورة', change: 'غيّري الصورة',
    previewAlt: 'معاينة صورة الأشعة المختارة', example: 'جرّبي مثال توضيحي', exampleKind: 'تصنيف المثال',
    exampleReady: 'المثال جاهز', preset: 'درجة المثال محددة مسبقًا.', results: 'نتيجة التحليل',
    exampleResult: 'نتيجة مثال توضيحي', waiting: 'في انتظار الصورة', waitingText: 'جرّبي مثال عشان تشوفي التصنيف والدرجة.',
    score: 'درجة فئة الالتهاب الرئوي', scoreMeaning: 'إزاي أقرأ الدرجة؟', cutoff: 'النموذج بيختار فئة الالتهاب الرئوي لما الدرجة تكون 0.50 أو أعلى.',
    run: 'حلّلي الصورة', imageBad: 'اختاري صورة JPG أو PNG أو BMP بحجم أقصاه 25 ميجابايت.', imageUnreadable: 'ما قدرناش نفتح الصورة دي.',
    imageReady: 'الصورة جاهزة', readyToRun: 'اضغطي على «حلّلي الصورة» عشان تشغّلي النموذج.', readyToTry: 'اضغطي على «حلّلي الصورة» عشان تشوفي نتيجة المثال.',
    sampleLoading: 'جاري عرض المثال…', running: 'جاري تحليل الصورة…', pneumonia: 'التهاب رئوي', normal: 'الفئة الطبيعية',
    above: 'الدرجة وصلت للحد اللي عنده النموذج بيختار فئة الالتهاب الرئوي.', below: 'الدرجة أقل من حدّ التصنيف لفئة الالتهاب الرئوي.',
    missingRuntime: 'ثبّتي مكتبات النموذج من Install_Model_Support.cmd، وبعدها افتحي Launch.cmd من جديد.',
    failed: 'التحليل ما اشتغلش. راجعي الصورة وملف النموذج.', offline: 'الاتصال بالسيرفر المحلي اتقطع. افتحي Launch.cmd من جديد.',
    educational: 'للاستخدام التعليمي فقط.', webPrivacy: 'الصورة بتفضل في المتصفح. الموديل بينزّل نفسه أول مرة تشغّلي التحليل.',
    webModelUnavailable: 'تحميل الموديل ما كملش. اتأكدي من الإنترنت وجرّبي تاني.', imageDimensions: 'اختاري صورة أقل من 25 ميجابكسل.',
  },
};

const get = (id) => document.getElementById(id);
const picker = get('file');
const modelPicker = get('model-picker');
const preview = get('preview');
const scenario = get('scenario');
const run = get('run');
const canBrowserInfer = ['http:', 'https:'].includes(location.protocol) && typeof predictInBrowser === 'function';
let local = location.protocol === 'http:' && location.hostname === '127.0.0.1';
let browserInference = !local && canBrowserInfer;
const state = {
  language: 'en', mode: 'idle', file: null, url: null, busy: false,
  modelReady: false, modelStatus: 'modelMissing', fileError: '', modelName: '',
  result: null, analysisError: '',
};
const tr = (key) => copy[state.language][key];

function render() {
  const isExample = state.mode === 'example';
  const isImage = state.mode === 'image';
  const result = state.result;
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  document.title = tr('title');
  document.querySelector('nav').setAttribute('aria-label', tr('navigation'));
  for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = tr(element.dataset.i18n);
  for (const element of document.querySelectorAll('[data-alt]')) element.alt = tr(element.dataset.alt);
  if (browserInference) document.querySelector('.section-head p').textContent = tr('webPrivacy');
  for (const button of document.querySelectorAll('[data-language]')) button.setAttribute('aria-pressed', String(button.dataset.language === state.language));

  get('model-panel').hidden = !local;
  get('model-button').disabled = state.busy;
  get('model-status').textContent = state.modelStatus === 'modelReady' && state.modelName ? state.modelName : tr(state.modelStatus);
  get('upload-placeholder').hidden = isExample || isImage;
  get('sample-preview').hidden = !isExample;
  preview.hidden = !isImage;
  get('replace').hidden = state.mode === 'idle';
  get('examples').hidden = !isExample;
  get('file-info').textContent = state.fileError ? tr(state.fileError) : state.file?.name ?? '';
  scenario.disabled = state.busy;
  for (const id of ['sample', 'replace', 'choose']) get(id).disabled = state.busy;

  const analyzing = state.busy && state.modelStatus !== 'modelLoading';
  const classification = result?.label === 'PNEUMONIA' ? 'pneumonia' : 'normal';
  if (result) get('result').dataset.class = result.label;
  else delete get('result').dataset.class;
  get('classification').textContent = tr(analyzing ? (isExample ? 'sampleLoading' : 'running')
    : result ? classification : isExample ? 'exampleReady' : isImage ? 'imageReady' : 'waiting');
  get('meaning').textContent = analyzing ? '' : tr(state.analysisError || (result ? (classification === 'pneumonia' ? 'above' : 'below')
    : isExample ? 'readyToTry' : isImage ? (state.modelReady || browserInference ? 'readyToRun' : 'modelUnavailable') : 'waitingText'));
  get('example-label').hidden = !result || !isExample;
  get('loading').hidden = !analyzing;
  get('detail').hidden = !result;
  get('score-wrap').hidden = !result;
  if (result) {
    get('score').value = result.score;
    get('number').textContent = `${result.score.toFixed(2)} / 1`;
  }
  run.disabled = state.busy || (!isExample && (!isImage || !(state.modelReady || browserInference)));
}

async function request(path, file) {
  const options = file ? {
    method: 'POST', headers: {'Content-Type': 'application/octet-stream', 'X-Local-Client': 'pneumonia'}, body: file,
  } : {};
  let response;
  try { response = await fetch(path, options); }
  catch { throw new Error('offline'); }
  if (!response.ok) {
    const error = response.status === 503 ? 'missingRuntime' : path === '/api/model' ? 'modelInvalid' : 'failed';
    throw new Error(error);
  }
  return response.json();
}

async function refreshModel() {
  if (!local) return;
  try {
    const {ready} = await request('/api/status');
    if (state.modelStatus === 'modelMissing') {
      state.modelReady = ready;
      state.modelStatus = ready ? 'modelReady' : 'modelMissing';
    }
  } catch {
    // No Python server behind 127.0.0.1 (plain static server): use the in-browser model instead.
    if (canBrowserInfer) { local = false; browserInference = true; }
    else state.modelStatus = 'offline';
  }
  render();
}

function releasePreview() {
  preview.onload = null;
  preview.onerror = null;
  preview.removeAttribute('src');
  if (state.url) URL.revokeObjectURL(state.url);
  state.url = null;
}

function showFile(file) {
  if (!file || state.busy) return;
  releasePreview();
  Object.assign(state, {file: null, mode: 'idle', result: null, analysisError: '', fileError: ''});
  render();
  if (!/\.(jpe?g|png|bmp)$/i.test(file.name) || !file.size || file.size > 25 * 1024 * 1024) {
    state.fileError = 'imageBad';
    render();
    return;
  }
  const url = URL.createObjectURL(file);
  state.url = url;
  preview.onload = () => {
    if (state.url !== url) return;
    state.mode = 'image';
    state.file = file;
    render();
  };
  preview.onerror = () => {
    if (state.url !== url) return;
    state.fileError = 'imageUnreadable';
    render();
  };
  preview.src = url;
}

get('start').addEventListener('click', () => get('analysis-heading').focus({preventScroll: true}));
for (const button of document.querySelectorAll('[data-pick]')) button.onclick = () => picker.click();
picker.onchange = () => { showFile(picker.files[0]); picker.value = ''; };
get('drop').ondragover = (event) => { event.preventDefault(); get('drop').dataset.drag = 'true'; };
get('drop').ondragleave = () => { delete get('drop').dataset.drag; };
get('drop').ondrop = (event) => {
  event.preventDefault();
  delete get('drop').dataset.drag;
  showFile(event.dataTransfer.files[0]);
};
get('sample').onclick = () => {
  releasePreview();
  Object.assign(state, {mode: 'example', file: null, result: null, fileError: '', analysisError: ''});
  render();
};
scenario.onchange = () => { state.result = null; render(); };

get('model-button').onclick = () => modelPicker.click();
modelPicker.onchange = async () => {
  const file = modelPicker.files[0];
  modelPicker.value = '';
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.keras') || !file.size || file.size > 128 * 1024 * 1024) {
    state.modelStatus = 'modelInvalid';
    render();
    return;
  }
  Object.assign(state, {busy: true, modelStatus: 'modelLoading', result: null, analysisError: ''});
  render();
  try {
    await request('/api/model', file);
    Object.assign(state, {modelReady: true, modelStatus: 'modelReady', modelName: file.name});
  } catch (error) { state.modelStatus = copy.en[error.message] ? error.message : 'failed'; }
  finally { state.busy = false; render(); }
};

run.onclick = async () => {
  if (run.disabled) return;
  Object.assign(state, {busy: true, result: null, analysisError: ''});
  render();
  try {
    if (state.mode === 'example') {
      await new Promise((resolve) => setTimeout(resolve, 350));
      state.result = scenario.value === 'pneumonia' ? {label: 'PNEUMONIA', score: 0.83} : {label: 'NORMAL', score: 0.18};
    } else {
      state.result = browserInference ? await predictInBrowser(preview) : await request('/api/predict', state.file);
    }
  } catch (error) { state.analysisError = copy.en[error.message] ? error.message : 'failed'; }
  finally { state.busy = false; render(); }
};

try { state.language = localStorage.getItem('pneumonia-language') === 'ar' ? 'ar' : 'en'; } catch {}
for (const button of document.querySelectorAll('[data-language]')) {
  button.onclick = () => {
    state.language = button.dataset.language;
    try { localStorage.setItem('pneumonia-language', state.language); } catch {}
    render();
  };
}
render();
refreshModel();
