import { createStore, createLogger } from 'vuex';
import global from './modules/global'
import student from './modules/student'
import teacher from './modules/teacher'
import admin from './modules/admin'

export default new createStore({
    modules:{
        global,student,teacher,admin
    },
    plugins: process.env.NODE_ENV !== 'production'
        ? [createLogger()]
        : []
})
