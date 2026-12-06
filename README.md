# MiniMax H3 Image

Independent image plugin (`generation-h3-image`), separate from the H3 video
plugin. Requires `generation-backend` and ComfyUI with native H3 Image support.
Uses W4A8 DiT, the existing H3 NVFP4 Qwen3-VL-32B encoder and FP16 image VAE.
No prompt expander or ClipProj is loaded. Weights are installed separately.

Contributes text/reference image generation and template/appearance image
generation. The template stage returns the existing 384x512 sprite canvas.
H3 Image's community license applies to its weights and generated output.
