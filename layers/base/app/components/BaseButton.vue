<template>
  <button class="base-button">
    <slot>Base Button</slot>
  </button>
</template>

<style scoped>
.base-button {
  background-color: #f0f0f0;
  color: #333;
  padding: 10px 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
}
</style>
