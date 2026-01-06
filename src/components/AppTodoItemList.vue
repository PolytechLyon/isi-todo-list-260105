<template>
    <ol>
        <li v-for="item in items" :key="item.id">
            <span>{{ item.title }}</span>
            <button @click="remove(item.id)">Delete</button>
            <button @click="edit(item.id)">Edit</button>
        </li>
    </ol>
</template>

<script setup>
import useTodoList from '../composables/useTodoList';


const todoList = useTodoList();
const items = todoList.items;

function remove(id) {
    todoList.remove(id);
}

function edit(id) {
    todoList.edit(id);
}

</script>