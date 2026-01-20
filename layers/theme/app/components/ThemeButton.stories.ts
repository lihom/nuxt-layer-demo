import type { Meta, StoryObj } from '@storybook/vue3';
import ThemeButton from './ThemeButton.vue';

// More on how to set up stories at: https://storybook.js.org/docs/vue/writing-stories/introduction
const meta: Meta<typeof ThemeButton> = {
  title: 'Theme/ThemeButton', // Storybook 中顯示的標題
  component: ThemeButton,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/vue/writing-docs/autodocs
  tags: ['autodocs'],
  argTypes: {
    // 您可以在這裡定義 props 的控制項，讓 Storybook 自動生成 UI 控制項
    default: { control: 'text' }, // 針對 slot 內容的控制項
    onClick: { action: 'clicked' }, // 監聽點擊事件
  },
};

export default meta;
type Story = StoryObj<typeof ThemeButton>;

/*
 * Example stories for ThemeButton
 * More on writing stories with args: https://storybook.js.org/docs/vue/writing-stories/args
 */

// 默認狀態的按鈕
export const Default: Story = {
  args: {
    default: 'Default Button', // 傳遞給 default slot 的內容
  },
};

// 帶有不同文本的按鈕
export const WithDifferentText: Story = {
  args: {
    default: 'Click Me!',
  },
};

// 禁用狀態的按鈕 (假設 ThemeButton 有 disabled prop)
// 如果您的 ThemeButton 組件支持 disabled prop，則取消註釋下方代碼
/*
export const Disabled: Story = {
  args: {
    default: 'Disabled Button',
    disabled: true,
  },
};
*/