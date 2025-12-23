import type { WxtViteConfig } from 'wxt';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'wxt';
import { Website } from './src/utils/enums/website';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectInfo = JSON.parse(readFileSync(resolve(__dirname, './package.json'), 'utf-8'));
// See https://wxt.dev/api/config.html
export default defineConfig({
  dev: {
    server: {
      port: 3939,
    },
  },
  webExt: {
    startUrls: ['https://www.xiaoheihe.cn/app/bbs'],
  },
  vite: () =>
    ({
      plugins: [tailwindcss()],
      define: {
        __VERSION__: JSON.stringify(projectInfo.version),
        __HOMEPAGE__: JSON.stringify(projectInfo.homepage),
        __NAME__: JSON.stringify(projectInfo.name),
      },
    } as WxtViteConfig),
  srcDir: 'src',
  outDir: 'dist',
  modules: ['@wxt-dev/module-vue', '@wxt-dev/auto-icons'],
  manifestVersion: 3,
  manifest: {
    permissions: [
      'storage',
      'tabs',
      'activeTab',
      'webRequest',
      'scripting',
      'downloads',
      'clipboardWrite',
    ],
    host_permissions: [
      Website.BBS,
      Website.BBS_API,
      Website.IMAGE_MEDIA_URL,
      Website.VIDEO_MEDIA_URL,
    ],
  },
  autoIcons: {
    baseIconPath: 'assets/image/title.png',
    developmentIndicator: false,
  },
});
