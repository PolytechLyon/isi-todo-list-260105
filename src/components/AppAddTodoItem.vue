<template>
    <div>
        <input v-model="title" @keyup.enter="submit"/>
        <button @click="submit">Add</button>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import useTodoList from '../composables/useTodoList';

const title = ref();

const todoList = useTodoList();

function submit() {
    if (title.value) {
        todoList.add(title.value);
        title.value = undefined;
    }
}
</script>