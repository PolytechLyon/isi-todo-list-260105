<template>
    <div v-if="isEditMode">
        <input v-model="title" />
        <button @click="cancel">Cancel</button>
        <button @click="confirm">Confirm</button>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import useTodoList from '../composables/useTodoList';


const todoList = useTodoList();
const isEditMode = todoList.isEditMode;
const title = ref();

function cancel() {
    todoList.cancelEdit();
    title.value = undefined;
}

function confirm() {
    todoList.confirmEdit(title.value);
    title.value = undefined;
}

</script>