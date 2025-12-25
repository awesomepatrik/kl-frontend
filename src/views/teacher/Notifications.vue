<template>
    <NotificationPage :types_option="types_option" :user="user" :perPageDisplay= "perPage"/>
  </template>
  
  <script setup>
   import {ref} from 'vue'
   import NotificationPage from '@/components/common/NotificationPage.vue';
   import {TYPES} from '../../helpers/notification'
  
   const types_option = ref([
      TYPES.STUDENT_RESERVED, 
      TYPES.STUDENT_RESERVED_CANCELLED, 
      TYPES.TEACHER_RESERVED_CANCELLED
   ])
  
   const user =  ref('teacher')
   const perPage = ref(null) // change to desired per page display, null get laravel default
  
  </script>
  
  <style>
  
  </style>
  