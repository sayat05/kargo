import {defineStore} from 'pinia';

export const useEnumStore = defineStore('enum', {
    state: () => ({
        roles: [],
        error: null
    }),

    actions: {
        getRoles() {
            try {
                // Имитация запроса к бэкенду
                this.roles = [
                    'Salesman',
                    'Buyer',
                    'Broker',
                    'Supplier'
                ];
            } catch (error) {
                alert(error.message);
                this.error = error.message;
            }
        }
    },
});
