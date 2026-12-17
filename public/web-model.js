'use strict';

const modelBase = new URL('./', document.currentScript.src);
const inputSize = 224;
let browserModel;

async function initializeBrowserModel() {
  const runtime = await import(new URL('vendor/litert.mjs', modelBase).href);
  await runtime.loadLiteRt(new URL('vendor/wasm/', modelBase).href, { threads: false });
  const response = await fetch(new URL('pneumonia_detection_model.tflite', modelBase), {
    signal: AbortSignal.timeout(40_000),
  });
  if (!response.ok) throw new Error('webModelUnavailable');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const model = await runtime.loadAndCompile(bytes, { accelerator: 'wasm' });
  return { model, Tensor: runtime.Tensor };
}

function resizeCoordinates(sourceSize) {
  return Array.from({ length: inputSize }, (_, index) => {
    const position = Math.max(0, Math.min(sourceSize - 1, (index + 0.5) * sourceSize / inputSize - 0.5));
    const lower = Math.floor(position);
    return { lower, upper: Math.min(lower + 1, sourceSize - 1), fraction: position - lower };
  });
}

function prepareBrowserImage(image) {
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  if (!width || !height) throw new Error('imageUnreadable');
  if (width * height > 25_000_000) throw new Error('imageDimensions');
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, width, height);
  const input = new Float32Array(inputSize * inputSize * 3);
  const columns = resizeCoordinates(width);
  const rows = resizeCoordinates(height);
  let offset = 0;
  for (const y of rows) {
    for (const x of columns) {
      const topLeft = 4 * (y.lower * width + x.lower);
      const topRight = 4 * (y.lower * width + x.upper);
      const bottomLeft = 4 * (y.upper * width + x.lower);
      const bottomRight = 4 * (y.upper * width + x.upper);
      for (let channel = 0; channel < 3; channel += 1) {
        const top = data[topLeft + channel] * (1 - x.fraction) + data[topRight + channel] * x.fraction;
        const bottom = data[bottomLeft + channel] * (1 - x.fraction) + data[bottomRight + channel] * x.fraction;
        input[offset++] = (top * (1 - y.fraction) + bottom * y.fraction) / 255;
      }
    }
  }
  return input;
}

async function predictInBrowser(image) {
  if (!browserModel) {
    browserModel = initializeBrowserModel().catch((error) => {
      browserModel = undefined;
      console.error('The browser model failed to initialize.', error);
      throw new Error('webModelUnavailable');
    });
  }
  const { model, Tensor } = await browserModel;
  const input = new Tensor(prepareBrowserImage(image), [1, inputSize, inputSize, 3]);
  let outputs;
  try {
    outputs = await model.run([input]);
    const values = await outputs[0].data();
    const [score] = values;
    if (values.length !== 1 || !Number.isFinite(score) || score < 0 || score > 1) throw new Error('failed');
    return { label: score >= 0.5 ? 'PNEUMONIA' : 'NORMAL', score };
  } finally {
    input.delete();
    for (const output of outputs ?? []) output.delete();
  }
}
