# NLU pipeline

Trains the joint intent classification and slot filling model that the app runs on-device.
Training happens in Google Colab or locally; the Android app only consumes the exported files.

## Contract with the app

`schema/nlu_schema.json` is the single list of intents and slots. The Kotlin side in
`core/nlu` and this pipeline both read from it, so a renamed intent breaks one build
instead of silently mislabelling commands.

The export step writes three files into `app/src/main/assets/nlu/`:

| File | Contents |
|---|---|
| `model.tflite` | Quantized model. Input `tokens` int32 `[1, 32]`; outputs `intent` `[1, n_intents]` and `slots` `[1, 32, n_tags]` |
| `vocab.txt` | One token per line. Line 0 is `[PAD]`, line 1 is `[UNK]` |
| `labels.json` | Intent and BIO tag order used by the output tensors |

Until those files exist, the app falls back to a rule-based parser, which also serves as the
baseline in the evaluation.

## Layout

```
ml/
  schema/        intent and slot contract shared with the app
  data/          labelled utterances (see data/README.md)
  src/           package: dataset loading, model, training, export
  notebooks/     Colab notebooks that call into src/
```

## Setup

```bash
python -m venv .venv
```

```bash
source .venv/bin/activate
```

```bash
pip install -r ml/requirements.txt
```
