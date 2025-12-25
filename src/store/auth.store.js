import * as authApi from '../api/auth.api';
import { SET_AUTH, SET_USER, LOGIN } from './constants';

export const auth = {
    namespaced:  true,
    state: {
        isAuthenticated: false,
        user: {}
    },
    mutations: {
        [SET_AUTH] (state, isAuthenticated) {
            state.isAuthenticated = isAuthenticated;
        },
        [SET_USER] (state, user) {
            state.user = user;
        },
    },
    actions: {
        async [LOGIN] ({ commit }, credentials) {
            const response = await authApi.login(credentials);
            commit(SET_AUTH, true);
            commit(SET_USER, response.user);
        },
    }
};