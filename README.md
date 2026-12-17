# Pneumonia Detection from Chest X-rays

<p align="center">
  <img src="docs/training-samples.jpg" alt="Sample labeled chest X-ray images used for training" width="520">
</p>

<p align="center"><em>Sample of labeled training images (NORMAL / PNEUMONIA). The label above each image is the ground-truth class.</em></p>

🌐 **Live website: [pneumonia-detection-three.vercel.app](https://pneumonia-detection-three.vercel.app/)**

A deep-learning project that classifies chest X-ray images as **Normal** or **Pneumonia**, wrapped in a bilingual (English / Arabic) web interface. The trained model runs **directly in the browser**, so uploaded images never leave the user's device.

> ⚠️ **For educational use only.** This project is not a medical device and must not be used for diagnosis or treatment decisions. Always consult a qualified clinician.

---

## Overview

| | |
|---|---|
| **Task** | Binary image classification (Normal vs. Pneumonia) |
| **Input** | Chest X-ray image (JPG, PNG or BMP, up to 25 MB / 25 megapixels) |
| **Model input** | 224 × 224 × 3 RGB, pixel values scaled to `[0, 1]` |
| **Model output** | A single score in `[0, 1]` (the pneumonia probability) |
| **Decision rule** | Score ≥ 0.50 → **PNEUMONIA**, otherwise **NORMAL** |
| **Web inference** | TensorFlow Lite model running in the browser through LiteRT (WebAssembly) |
| **Local inference** | Keras (`.keras`) model served by a small local Python server |
| **Languages** | English and Arabic (RTL), preference is remembered |

## Training data

The model is trained on labeled chest X-ray images in two classes, **NORMAL** and **PNEUMONIA**. The image at the top of this page shows a batch of labeled training images after resizing to the model's input size.

## How it works

1. **Preprocessing** — the image is decoded as RGB, resized to 224 × 224 with bilinear interpolation, and divided by 255. The browser implementation (`public/web-model.js`) reproduces the same steps as the Python implementation (`predictor.py`) so both give consistent results.
2. **Inference** — the network outputs one score between 0 and 1.
3. **Classification** — a score of 0.50 or higher is reported as Pneumonia; lower is reported as Normal. The interface always shows the raw score next to the label.

## Features

- Upload by drag-and-drop or file picker, with an instant image preview.
- In-browser inference: **no image is uploaded to any server** on the hosted site.
- Score meter plus a plain-language explanation of what the score means.
- Preset examples (clearly labeled as examples, not live results) for trying the interface.
- Full English / Arabic interface with right-to-left layout.
- Optional local mode that runs the original Keras model with TensorFlow.

## Project structure

```
Pneumonia-Detection/
├── public/                              # Static website (what gets deployed)
│   ├── index.html                       # Page structure
│   ├── style.css                        # Styling
│   ├── app.js                           # UI logic, translations, upload and results
│   ├── web-model.js                     # In-browser preprocessing + TFLite inference
│   ├── pneumonia_detection_model.tflite # Trained model for the browser
│   └── lungs.webp                       # Hero illustration
├── scripts/build-web.mjs                # Bundles the LiteRT runtime into public/vendor
├── server.py                            # Local inference server (127.0.0.1 only)
├── predictor.py                         # Keras model loading, preprocessing, prediction
├── docs/training-samples.jpg            # Sample training images used in this README
├── Install_Model_Support.cmd            # Windows: create venv and install dependencies
├── Launch.cmd                           # Windows: start the local server
├── package.json / package-lock.json     # Frontend build dependencies
├── requirements.txt                     # Python dependencies for local mode
└── vercel.json                          # Vercel build and security headers
```

## Run the website locally

Requires Node.js.

```bash
npm install
npm run build          # copies the LiteRT runtime into public/vendor
npx serve public       # or any static HTTP server
```

Open the printed address. The model downloads the first time you analyze an image.

## Run the Keras model locally

Requires Python 3.11 (64-bit).

**Windows:** run `Install_Model_Support.cmd` once, then `Launch.cmd`.

**Other platforms:**

```bash
python -m pip install -r requirements.txt
python server.py
```

Then choose the `.keras` model exported by the training notebook (or place `pneumonia_detection_model.keras` next to `server.py`), select an X-ray and click **Analyze image**. The server listens only on `127.0.0.1` and accepts requests only from its own page.

## Deploy

- **Vercel** — import the GitHub repository. `vercel.json` already runs `npm run build` and publishes the `public` folder. [Docs](https://vercel.com/docs/builds/configure-a-build)
- **Render** — create a **Static Site**, set **Build Command** to `npm install && npm run build` and **Publish Directory** to `public`. [Docs](https://render.com/docs/static-sites)

## Privacy

On the hosted website the image is processed entirely in the visitor's browser. It is never sent to a server, stored, or logged.

## Limitations

- The model only distinguishes Normal from Pneumonia. It does not detect other conditions and does not tell bacterial from viral pneumonia.
- Performance depends on the training data. Images from different scanners, hospitals, ages or image qualities may give unreliable scores.
- A high or low score is not a diagnosis.

---

## نبذة بالعربي

مشروع تعلّم عميق بيصنّف صور أشعة الصدر لفئتين: **طبيعية** أو **التهاب رئوي**. الموقع ثنائي اللغة (عربي / إنجليزي) والنموذج المدرّب بيشتغل **جوه المتصفح** نفسه، فالصورة بتفضل على جهازك ومبتتبعتش لأي سيرفر.

- النموذج بياخد صورة 224×224 ويطلّع درجة بين 0 و1، ولو الدرجة 0.50 أو أعلى بيصنّفها التهاب رئوي.
- فيه وضع محلي بيشغّل نموذج Keras الأصلي عن طريق سيرفر بايثون على جهازك.
- المشروع **للاستخدام التعليمي فقط** وليس بديلًا عن تشخيص الطبيب.
