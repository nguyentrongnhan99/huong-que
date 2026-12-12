# Local support embeddings

These files are an unchanged copy of the Apache-2.0 [Univo multilingual static embedding model](https://huggingface.co/univo-models/static-similarity-mrl-multilingual-int8-128/tree/ee7c2cb71e6948246b2bf45ef47083d215d69f2a), revision `ee7c2cb71e6948246b2bf45ef47083d215d69f2a`. Univo quantized and truncated the Apache-2.0 [Sentence Transformers multilingual static similarity model](https://huggingface.co/sentence-transformers/static-similarity-mrl-multilingual-v1/tree/b68f4122911bcffcd6e1f695f2d99cd6788972d8) to int8 and 128 dimensions. The original model is © its authors, the Sentence Transformers team. See the accompanying `LICENSE`.

SHA-256 values for the files in this directory:

```text
73e3c5e5496b5ddf9070238139b701839d763a479ab8023ec25bc951f780b6fc  model.safetensors
88d69c30a2a4395cf169631e47f3c4fbb95d300650028d541ec531ed18eb0ff1  tokenizer.json
cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30  LICENSE
```

The support route computes embeddings on the server from these local files. The embedding helper does not download model files or send customer questions to an external provider. Next.js needs both model and tokenizer files in the support route's production file trace.
