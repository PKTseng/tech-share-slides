import type { OpenSlideConfig } from '@open-slide/core';

// 部署到 GitHub Pages 時網站在 /tech-share-slides/ 底下，由 CI 設定 OPEN_SLIDE_BASE；
// 本機開發沒有設定，維持在根目錄。
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env;

const openSlideConfig: OpenSlideConfig = {
  base: env?.OPEN_SLIDE_BASE || '/',
};

export default openSlideConfig;
