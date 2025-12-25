<template>
  <div v-if="show" class="absolute z-40 flex flex-col w-full h-screen items-center justify-center bg-gray-900 gap-3">
    
    <div class="flex w-full h-full justify-center items-end">
        <div :class="spinnerClass" v-bind:style="'width:'+ props.spinnerSize +'px; height:'+ props.spinnerSize +'px;'">
            <div id="loading" :class="spinnerClass"  v-bind:style="'width:'+ props.spinnerSize +'px; height:'+ props.spinnerSize +'px;'">
            </div>
        </div> 
    </div>
 
    <div class="flex w-full h-full justify-center items-end p-5">
        <img alt="App Logo" src="../assets/kredo-logo-sidebar.png" class=" w-[256px] h-[50px]"/>
      </div>
    
  </div>

</template>

<script setup>
   import { computed } from 'vue';
    const props = defineProps({
        show:{
          type:Boolean,
          default:false
        },
        spinnerSize:{
            type:[String,Number],
            default:34
        },
    })

    const spinnerClass = computed(() =>{
        return 'flex items-center shadow-sm rounded-full shadow-lg bg-gray-900'
    })

</script>

<style scoped>
  #loading {
      display: inline-block;
      width:100%;
      height:100%;
      border: 3px solid rgba(255,255,255,.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s ease-in-out infinite;
      -webkit-animation: spin 1s ease-in-out infinite;
  }

  @keyframes spin {
      to { -webkit-transform: rotate(360deg); }
  }
  @-webkit-keyframes spin {
      to { -webkit-transform: rotate(360deg); }
  }
</style>