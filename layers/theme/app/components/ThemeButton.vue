<template>
  <button class="theme-button">
    <slot>Theme Button</slot>
  </button>
</template>

<style scoped>
.theme-button {
  background-color: #007bff;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}
</style>
