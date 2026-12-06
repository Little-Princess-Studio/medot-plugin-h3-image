import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';
import type { ModelContribution } from '@core/modelManagement/contracts';

const model = 'minimax_h3_image_pruned_w4a8.safetensors';
const officialModel = 'MiniMax-H3-Image';
const models: readonly ModelContribution[] = [
  {
    id: 'image.comfyui.h3-image', groupId: 'image.h3-image', groupLabel: 'MiniMax H3 Image',
    localFamily: 'h3Image', label: 'MiniMax H3 Image W4A8', capability: 'image', connection: 'comfyui',
    provider: 'comfyui', model, execution: 'available', defaultSize: '2048x2048',
    requiredFiles: [model, 'qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors', 'minimax_h3_image_vae_fp16.safetensors'],
    requiredNodes: ['UNETLoader', 'CLIPLoader', 'VAELoader', 'MiniMaxH3ImageConditioning', 'KSampler', 'VAEDecode', 'ImageScale', 'SaveImage']
  },
  {
    id: 'image.minimax.h3-image', groupId: 'image.h3-image', groupLabel: 'MiniMax H3 Image',
    label: 'MiniMax API', capability: 'image', connection: 'official-api',
    provider: 'minimax', model: officialModel, execution: 'available', defaultSize: '1024x1024',
    documentationUrl: 'https://platform.minimax.io/docs/api-reference/image-generation-t2i'
  }
];

export default async function registerH3ImagePlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-h3-image', name: 'MiniMax H3 Image', version: '0.1.0', author: 'Medot Team',
    category: 'custom', contributes: { models: [...models] }
  }, new Map(), new Map());
  if (registered) registerGenerationAdapters('generation-h3-image', [
    { id: 'h3-image-local', provider: 'comfyui', model, sizes: ['2048x2048', '1024x1024', '512x512'], referenceCount: 4, warmup: 'h3Image' },
    { id: 'h3-image-official', provider: 'minimax', model: officialModel, defaultForProvider: true, sizes: ['1024x1024'], referenceCount: 1 },
    { id: 'h3-image-template', provider: 'comfyui', model, pipeline: 'h3ImageTemplate', sizes: ['1024x1024'], referenceCount: 2, warmup: 'h3Image',
      walking: true, effectiveSize: '384×512', effectiveSizeLabel: 'assetCanvas.generation.templateSize', appearanceReview: true, pictureLabels: 'picture' }
  ]);
  return registered;
}
