<template>
  <RouterLink to="/print">Printable</RouterLink>
  <AppTodoItemList />
  <AppAddTodoItem />
  <AppEditTodoItem />
</template>
<script setup>
import AppAddTodoItem from './AppAddTodoItem.vue';
import AppEditTodoItem from './AppEditTodoItem.vue';
import AppTodoItemList from './AppTodoItemList.vue';
</script>