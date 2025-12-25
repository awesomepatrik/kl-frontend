<template>
  <NotificationPage :types_option="types_option" :user="user" :perPageDisplay= "perPage" :editable="false"/>
</template>

<script setup>
 import {ref} from 'vue'
 import NotificationPage from '@/components/common/NotificationPage.vue';
 import {TYPES } from '../../helpers/notification'

 const types_option = ref([
     TYPES.ADMIN_STUDENT_RESERVED_LESSON, 
     TYPES.ADMIN_STUDENT_CANCELLED_LESSON, 
     TYPES.ADMIN_TEACHER_CANCELLED_LESSON
 ])

 const user =  ref('admin')
 const perPage = ref(null) // change to desired per page display, null get laravel default

</script>

<style>

</style>