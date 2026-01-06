import { computed, readonly, ref } from "vue";

let lastId = 0;
const list = ref([]);
const items = readonly(list);
const editItemId = ref();
const isEditMode = computed(() => editItemId.value !== undefined);

function add(title) {
    const id = lastId++;
    list.value.push({
        title: title,
        id: id,
    });
}

function remove(id) {
    list.value = list.value.filter(item => item.id !== id);
}

function edit(id) {
    editItemId.value = id;
}

function cancelEdit() {
    editItemId.value = undefined;
}

function confirmEdit(title) {
    const item = list.value.find(i => i.id === editItemId.value);
    item.title = title;
    editItemId.value = undefined;
}

export default function useTodoList() {
    return {
        items,
        add,
        remove,
        edit,
        isEditMode,
        cancelEdit,
        confirmEdit,
    }
}