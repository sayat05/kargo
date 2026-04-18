import {defineStore} from 'pinia';

export const useUserStore = defineStore('user', {
    state: () => ({
        user: JSON.parse(localStorage.getItem('currentUser')) || null,
        users: JSON.parse(localStorage.getItem('allUsers')) || [],
        
        name: '',
        email: '',
        password: '',
        role: '',
        
        error: null,
        loading: false
    }),

    actions: {
        clearForm() {
            this.name = '';
            this.email = '';
            this.password = '';
            this.role = '';
            this.error = null;
        },

        async signUp() {
            try {
                this.error = null;
                this.loading = true;

                const exists = this.users.find(u => u.email === this.email);
                if (exists)
                    throw new Error('User with this email already exists');

                const newUser = {
                    id: Math.floor(Math.random() * 10000),
                    name: this.name,
                    email: this.email,
                    role: this.role || 'Buyer',
                    password: this.password,
                    token: 'fake-jwt-token-' + Date.now()
                };

                this.users.push(newUser);
                localStorage.setItem('allUsers', JSON.stringify(this.users));

                this.user = newUser;
                localStorage.setItem('currentUser', JSON.stringify(this.user));

                this.clearForm();
                return newUser;
            } catch (error) {
                this.error = error.message;
                console.error('SignUp Error:', error);
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async signIn() {
            try {
                this.error = null;
                this.loading = true;

                const foundUser = this.users.find(u => u.email === this.email && u.password === this.password);

                if (!foundUser) {
                    throw new Error('Invalid email or password');
                }

                this.user = foundUser;
                localStorage.setItem('currentUser', JSON.stringify(this.user));

                this.clearForm();
                return foundUser;
            } catch (error) {
                this.error = error.message;
                console.error('SignIn Error:', error);
                throw error;
            } finally {
                this.loading = false;
            }
        },

        signOut() {
            this.user = null;
            localStorage.removeItem('currentUser');
            this.clearForm();
        },

        async getUserByEmail(email) {
            try {
                this.error = null;
                return this.users.find(u => u.email === email);
            } catch (error) {
                this.error = error.message;
            }
        }
    },

    getters: {
        isAuthenticated: (state) => !!state.user,
        userRole: (state) => state.user?.role || null,
        userId: (state) => state.user?.id || null,
        menuItems: (state) => {
            const role = state.user?.role;
            const id = state.user?.id;
            
            if (role === 'Buyer') {
                return [
                    { name: 'Главная', path: `/personal/${id}/buyer/dashboard`, icon: '📊' },
                    { name: 'Маркетплейс', path: '/productsPage', icon: '🛍️' },
                    { name: 'Мои заказы', path: `/personal/${id}/buyer/orders`, icon: '📦' },
                    { name: 'Отслеживание', path: `/personal/${id}/buyer/tracking`, icon: '🚚' },
                    { name: 'Избранное', path: `/personal/${id}/buyer/favorites`, icon: '⭐' },
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }
            
            if (role === 'Salesman') {
                return [
                    { name: 'Главная', path: `/personal/${id}/salesman/dashboard`, icon: '📊' },
                    { name: 'Мои товары', path: `/personal/${id}/salesman/products`, icon: '🏷️' },
                    { name: 'Заказы на продажу', path: `/personal/${id}/salesman/orders`, icon: '💰' },
                    { name: 'Склад', path: `/personal/${id}/salesman/warehouse`, icon: '🏠' },
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }

            if (role === 'Broker') {
                return [
                    { name: 'Главная', path: `/personal/${id}/broker/dashboard`, icon: '📊' },
                    { name: 'Заявки на услуги', path: `/personal/${id}/broker/requests`, icon: '📝' },
                    { name: 'Мои клиенты', path: `/personal/${id}/broker/clients`, icon: '👥' },
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }

            if (role === 'Supplier') {
                return [
                    { name: 'Главная', path: `/personal/${id}/supplier/dashboard`, icon: '📊' },
                    { name: 'Грузы в работе', path: `/personal/${id}/supplier/cargo`, icon: '🚛' },
                    { name: 'Управление статусами', path: `/personal/${id}/supplier/orders`, icon: '📍' },
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }

            if (role === 'Admin') {
                return [
                    { name: 'Главная', path: `/personal/${id}/admin/dashboard`, icon: '📊' },
                    { name: 'Модерация', path: `/personal/${id}/admin/moderation`, icon: '⚖️' },
                    { name: 'Пользователи', path: `/personal/${id}/admin/users`, icon: '👥' },
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }
            
            if (id) {
                return [
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }
            return [];
        }
    }
});
