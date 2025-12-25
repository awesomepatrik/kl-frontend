<template>
    <div :class="wrapper">
        <ol class="hidden md:flex flex-wrap w-auto">
            <!--Home-->
            <li>
                <div class="flex w-[33px] h-[30px] items-center justify-center bg-white border-l border-t border-b border-default-border rounded-tl-lg rounded-bl-lg mb-2">
                    <svg v-if="props.showHome" width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.12629 2.01068C7.08309 1.96935 7.02561 1.94629 6.96583 1.94629C6.90604 1.94629 6.84856 1.96935 6.80536 2.01068L1.46317 7.11405C1.44048 7.13576 1.42243 7.16183 1.41011 7.19071C1.39779 7.21959 1.39146 7.25067 1.3915 7.28207L1.39062 12.0718C1.39063 12.318 1.48846 12.5542 1.6626 12.7284C1.83674 12.9025 2.07292 13.0003 2.3192 13.0003H5.10781C5.23095 13.0003 5.34904 12.9514 5.43611 12.8643C5.52318 12.7773 5.5721 12.6592 5.5721 12.536V8.58961C5.5721 8.52804 5.59656 8.469 5.64009 8.42546C5.68363 8.38193 5.74267 8.35747 5.80424 8.35747H8.12567C8.18724 8.35747 8.24628 8.38193 8.28982 8.42546C8.33335 8.469 8.35781 8.52804 8.35781 8.58961V12.536C8.35781 12.6592 8.40673 12.7773 8.4938 12.8643C8.58087 12.9514 8.69896 13.0003 8.8221 13.0003H11.6096C11.8558 13.0003 12.092 12.9025 12.2662 12.7284C12.4403 12.5542 12.5381 12.318 12.5381 12.0718V7.28207C12.5382 7.25067 12.5318 7.21959 12.5195 7.19071C12.5072 7.16183 12.4891 7.13576 12.4665 7.11405L7.12629 2.01068Z" fill="#1F70D2"/>
                        <path d="M13.7809 6.15614L11.6103 4.07962V0.928571C11.6103 0.805435 11.5614 0.687342 11.4744 0.600272C11.3873 0.513201 11.2692 0.464286 11.1461 0.464286H9.7532C9.63007 0.464286 9.51197 0.513201 9.4249 0.600272C9.33783 0.687342 9.28892 0.805435 9.28892 0.928571V1.85714L7.6082 0.250134C7.45093 0.091116 7.21704 0 6.9643 0C6.71242 0 6.47912 0.0911161 6.32184 0.250424L0.149743 6.15556C-0.0307479 6.32967 -0.0533819 6.61607 0.110859 6.80469C0.152103 6.8523 0.202602 6.89102 0.259285 6.91849C0.315968 6.94596 0.377648 6.96161 0.440572 6.96449C0.503496 6.96737 0.566347 6.95741 0.6253 6.93523C0.684254 6.91304 0.738077 6.87909 0.783493 6.83545L6.8047 1.08179C6.8479 1.04046 6.90538 1.01739 6.96517 1.01739C7.02495 1.01739 7.08243 1.04046 7.12564 1.08179L13.1474 6.83545C13.2361 6.92051 13.3549 6.96694 13.4778 6.96454C13.6007 6.96215 13.7176 6.91113 13.8029 6.82268C13.9811 6.63812 13.9663 6.33344 13.7809 6.15614Z" fill="#1F70D2"/>
                    </svg>
                </div>  
            </li>
            <!--Sub Links-->
            <li v-for="(key, index) in Object.keys(props.breadCrumb)" :key="index">
                <div class="flex w-auto" :class="index !== Object.keys(props.breadCrumb).length - 1 ? 'mb-2': ''">
                    <div v-if="index === 0" class="triangle-right z-10"></div>

                    <div v-if="index === Object.keys(props.breadCrumb).length - 1" class="flex bg-black w-auto items-center px-5 -ml-[15px]">
                        <a class="font-[400] text-[11px] font-normal text-white ml-[18px] opacity-90 whitespace-nowrap">{{props.breadCrumb[key]}}</a>
                    </div>
                    <div v-else class="flex bg-gray-200 w-auto items-center px-5 -ml-[15px] border-l border-t border-b border-default-border">
                        <a class="font-[400] text-[11px] font-normal text-black ml-[18px] opacity-90 whitespace-nowrap">{{props.breadCrumb[key]}}</a>
                    </div>

                    <div v-if="index === Object.keys(props.breadCrumb).length - 1" class="triangle-right-black z-10"></div>
                    <div v-else class="triangle-right-gray z-10"></div>
                </div>
            </li>
        </ol>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    const props = defineProps({
        breadCrumb: {
            type: Object,
            default :{}
        },
        showHome: {
            type: Boolean,
            default: true
        },
        wrapperClass: String
    })

    const wrapper = computed(() => {
        return [
            'flex flex-wrap w-auto',
            props.wrapperClass
        ]
    })
</script>

<style scoped>
    .triangle-right {
         width: 0;
         height: 0;
         border-top: 15px solid transparent;
         border-bottom: 15px solid transparent;
         border-left: 15px solid black;
         position: relative;
     }
 
     .triangle-right::after {
         content: '';
         width: 0;
         height: 0;
         border-top: 15px solid transparent;
         border-bottom: 15px solid transparent;
         border-left: 15px solid white;
         position: absolute;
         top: -15px;
         left: -15px;
     }
 
     .triangle-right-gray {
         width: 0;
         height: 0;
         border-top: 15px solid transparent;
         border-bottom: 15px solid transparent;
         border-left: 15px solid black;
         position: relative;
     }
 
     .triangle-right-gray::after {
         content: '';
         width: 0;
         height: 0;
         border-top: 15px solid transparent;
         border-bottom: 15px solid transparent;
         border-left: 15px solid rgb(229 231 235);
         position: absolute;
         top: -15px;
         left: -15px;
     }
 
     .triangle-right-black {
         width: 0;
         height: 0;
         border-top: 15px solid transparent;
         border-bottom: 15px solid transparent;
         border-left: 15px solid black;
         position: relative;
     }
 </style>