import math


class Predictor:
    def __init__(self):
        self.model_path = None
        self.model = None

    def predict(self, model_path, image_bytes):
        import tensorflow as tf

        if self.model_path != model_path:
            model = tf.keras.models.load_model(model_path, compile=False, safe_mode=True)
            if tuple(model.input_shape[1:]) != (224, 224, 3) or tuple(model.output_shape[1:]) != (1,):
                raise ValueError("Choose the .keras model exported by Pneumonia_Detection.ipynb.")
            self.model = model
            self.model_path = model_path

        # The notebook uses RGB images, bilinear resizing and external scaling.
        image = tf.io.decode_image(image_bytes, channels=3, expand_animations=False)
        image = tf.image.resize(image, (224, 224), method="bilinear")
        batch = tf.expand_dims(image / 255.0, axis=0)
        score = float(self.model(batch, training=False).numpy().item())
        if not math.isfinite(score) or not 0.0 <= score <= 1.0:
            raise ValueError("The model returned an invalid score.")
        return score


def classification(score):
    return "PNEUMONIA" if score >= 0.5 else "NORMAL"
