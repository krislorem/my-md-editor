<template>
  <MdPreview :id="id" :modelValue="content" />
  <MdCatalog :editorId="id" :scrollElement="scrollElement" />
</template>

<script setup lang="ts">
import { MdPreview, MdCatalog } from 'md-editor-v3';
// preview.css相比style.css少了编辑器那部分样式
import 'md-editor-v3/lib/preview.css';
defineProps({
  content: {
    type: String,
    default: ''
  }
});
const id = 'preview-only';
const scrollElement = document.documentElement;
</script>
