<template>
    <RouterLink to="/">Home</RouterLink>
    <h1>Printable</h1>
    <ol>
        <li v-for="item in items" :key="item.id">
            <span>{{ item.title }}</span>
        </li>
    </ol>
</template>
<script setup>
import useTodoList from '../composables/useTodoList';

    const todoList = useTodoList();
    const items = todoList.items;
</script>