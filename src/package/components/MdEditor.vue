<template>
  <MdEditor :model-value="content" @change="handleChange" />
</template>

<script setup lang="ts">
import { MdEditor } from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';

defineProps({
  content: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:content']);

const handleChange = (value: string) => {
  emit('update:content', value);
};
</script>
