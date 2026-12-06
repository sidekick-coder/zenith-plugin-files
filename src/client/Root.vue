<script setup lang="ts">
import { onMounted, ref } from 'vue'
import css from './assets/styles.css?inline'

const host = ref<HTMLElement>()
const shadow = ref<ShadowRoot>()
const container = ref<HTMLElement>()

onMounted(() => {
    shadow.value = host.value!.attachShadow({ mode: 'open' })

    // Inject Tailwind
    const style = document.createElement('style')
    style.textContent = css

    shadow.value.appendChild(style)

    container.value = document.createElement('div')
    shadow.value.appendChild(container.value)
})
</script>

<template>
    <div ref="host" />
    <Teleport
        v-if="container"
        :to="container"
    >
        <slot />
    </Teleport>
</template>
