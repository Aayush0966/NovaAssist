# Dataset

One JSON object per line (`.jsonl`). Slot values are exact substrings of the utterance, so
the BIO tags can be derived from character offsets without hand-tagging tokens.

```json
{"text": "Remind me to submit my assignment tomorrow at 3 PM", "intent": "set_reminder", "slots": {"task": "submit my assignment", "date": "tomorrow", "time": "3 PM"}}
```

`samples.jsonl` holds the worked examples from the project proposal. The full dataset is
not collected yet. Planned files:

| File | Purpose |
|---|---|
| `train.jsonl` | Training split |
| `val.jsonl` | Model selection and the out-of-domain confidence threshold |
| `test.jsonl` | Held-out split, read once for the reported accuracy and slot F1 |

Intent and slot names must match `../schema/nlu_schema.json`.
