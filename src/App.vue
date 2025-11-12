<template>
  <div>
    <MdEditor v-model:content="question" />
    <MdPreview :content="question" />
  </div>
</template>

<script setup lang="ts">
import MdPreview from './package/components/MdPreview.vue'
import MdEditor from './package/components/MdEditor.vue'
import { ref } from 'vue';

const question = ref('test')
</script>

<style scoped>
</style>
