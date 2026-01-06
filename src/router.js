import { createMemoryHistory, createRouter } from "vue-router";
import AppEditbaleView from "./components/AppEditbaleView.vue";
import AppPrintableView from "./components/AppPrintableView.vue";

const routes = [
    { path: '/', component: AppEditbaleView },
    { path: '/print', component: AppPrintableView },
];

export default createRouter({
    history: createMemoryHistory(),
    routes,
});