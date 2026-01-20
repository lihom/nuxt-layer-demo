<template>
  <div>
    <NuxtRouteAnnouncer />
    <div style="padding: 2rem;">
      <h1>Nuxt Layers Demo</h1>
      <hr style="margin: 1rem 0;" />

      <h2>Components from Layers:</h2>

      <ThemeCard style="margin-top: 1rem;">
        <h3>This is a card from the 'theme' layer.</h3>
        <p>It contains buttons from different layers.</p>
        <div style="display: flex; gap: 1rem; margin-top: 1rem;">
          <BaseButton />
          <ThemeButton />
        </div>
      </ThemeCard>

    </div>
  </div>
</template>
