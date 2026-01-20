# Nuxt Layer Demo (Nuxt 4 + Storybook 10 + Layers)

本專案採用 **Nuxt Layers** 架構，旨在建立一個高度模組化且可複用的 UI 組件庫系統。透過 Storybook 10，我們能夠在隔離環境中開發各層級（Base / Theme）的組件。

## 🏗 目錄架構

專案核心邏輯位於 `layers/`，依據職責進行解耦：

```text
nuxt-layer-demo/
├── app/                 # Nuxt 4 業務邏輯 (Pages, Plugins...)
├── layers/              # 多層次架構核心
│   ├── base/            # 【基礎層】原子級 UI (如 BaseButton)
│   │   ├── components/  # 基礎組件與其 Story 檔案
│   │   └── nuxt.config.ts
│   └── theme/           # 【主題層】複合邏輯或品牌視覺組件
│       ├── components/  
│       └── nuxt.config.ts
├── .storybook/          # Storybook 全局配置
├── nuxt.config.ts       # 主專案入口 (擴展自各 Layers)
└── package.json         # 專案依賴管理

```

## 🚀 快速開始

### 1. 安裝依賴

本專案強制使用 `pnpm` 以確保依賴解析的準確性：

```bash
pnpm install

```

### 2. 開發模式

啟動 Nuxt 主程式：

```bash
pnpm dev

```

啟動 Storybook 進行組件開發：

```bash
pnpm storybook

```

### 3. 建置與部署

```bash
# 建置 Nuxt 專案
pnpm build

# 建置 Storybook 靜態文件
pnpm build-storybook

```

## 🛠 開發指南

### 如何新增一個組件？

請根據組件的通用性選擇存放的 Layer，並務必將 `.stories.ts` 與 `.vue` 放在同一個目錄下：

1. 在 `layers/base/components/` 建立 `MyComponent.vue`。
2. 在同目錄建立 `MyComponent.stories.ts`。
3. Storybook 將自動掃描並顯示該組件。

### Nuxt Layer 擴展配置

主專案透過 `nuxt.config.ts` 中的 `extends` 屬性來組合不同的層：

```typescript
export default defineNuxtConfig({
  extends: [
    './layers/base',
    './layers/theme'
  ],
  modules: ['@nuxtjs/storybook']
})

```

## 📝 Storybook 撰寫規範

為了確保在 Nuxt 4 環境下運作正常，請使用以下樣板：

```typescript
import type { Meta, StoryObj } from '@storybook-vue/nuxt';
import BaseButton from './BaseButton.vue';

const meta: Meta<typeof BaseButton> = {
  title: 'Base/BaseButton',
  component: BaseButton,
};

export default meta;
type Story = StoryObj<typeof BaseButton>;

export const Default: Story = {
  args: {
    label: '按鈕文字',
  },
};

```

## ⚠️ 常見問題 (FAQ)

* **Q: 為什麼 npm install 會報錯？**
* A: 請使用 `pnpm install`。若遇到版本衝突，可執行 `pnpm install --no-frozen-lockfile`。


* **Q: Storybook 找不到 Layer 裡的組件？**
* A: 請檢查 `.storybook/main.ts` 中的 `stories` 路徑是否包含 `../layers/**/components/**/*.stories.ts`。


* **Q: 出現 500 error 讀取 storybook.json 失敗？**
* A: 這是由於 Nuxt 與 Storybook 通訊異常，請刪除 `.nuxt` 資料夾後重啟即可。
