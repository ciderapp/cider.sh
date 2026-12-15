<script setup lang="ts">
defineProps<{
  id: string
  lede: string
  fact?: string
}>()
</script>

<template>
  <div class="wrap section-head">
    <div class="section-head-lead">
      <h2 :id="id" class="section-head-title">
        <slot name="title" />
      </h2>
      <slot name="under" />
    </div>
    <div class="section-head-copy">
      <p class="section-head-lede">
        {{ lede }}
      </p>
      <p v-if="fact" class="section-head-fact">
        {{ fact }}
      </p>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.section-head {
  display: grid;
  gap: 16px;
}

@media (width >= 64rem) {
  .section-head {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 24px;
    align-items: baseline;
  }
}

.section-head-title {
  color: var(--ink);
  font: var(--type-head);
  letter-spacing: var(--type-head-track);
  text-wrap: balance;
}

@media (width >= 64rem) {
  .section-head-lead {
    grid-column: 1 / span 6;
  }
}

.section-head-copy {
  display: grid;
  justify-items: start;
}

@media (width >= 64rem) {
  .section-head-copy {
    grid-column: 7 / span 6;
  }
}

.section-head-lede {
  max-width: 38ch;
  color: var(--ink-2);
  font: var(--type-statement);
  letter-spacing: var(--type-statement-track);
  text-wrap: pretty;
}

.section-head-fact {
  max-width: 46ch;
  margin-top: 12px;
  color: var(--ink-3);
  font: var(--type-body);
  text-wrap: pretty;
}
</style>
