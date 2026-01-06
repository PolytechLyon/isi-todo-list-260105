<template>
    <div v-if="isEditMode">
        <input v-model="title" ref="input" @keyup.enter="confirm" @keyup.escape="cancel" />
        <button @click="cancel">Cancel</button>
        <button @click="confirm">Confirm</button>
    </div>
</template>
<script setup>
import { ref, watchEffect } from 'vue';
import useTodoList from '../composables/useTodoList';


const todoList = useTodoList();
const isEditMode = todoList.isEditMode;
const title = ref();
const input = ref();

function cancel() {
    todoList.cancelEdit();
    title.value = undefined;
}

function confirm() {
    todoList.confirmEdit(title.value);
    title.value = undefined;
}

watchEffect(() => {
    title.value = todoList.editedTitle.value;
    input.value?.focus()
});

</script>