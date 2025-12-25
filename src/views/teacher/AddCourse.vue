<template>
    <div class="flex flex-col">
        <h2 class="header-title mb-5">Add Course</h2>
        <div class="content-container">
            <form>
                <div class="grid grid-cols-4 lg:grid-cols-12 gap-4 mb-5">
                    <div class="col-span-6">
                        <InputField label="Course Name" id="name" v-model="form.name" :error-message="form.errors.name ? form.errors.name[0] : null"/>
                    </div>
                    <div class="col-span-6">
                        <DropDown 
                            :options="categories" 
                            v-model="form.category_id" 
                            label="カテゴリー" 
                            wrapper-class="w-full lg:grid-cols-6"
                            input-class="h-[50px]"
                        />
                    </div>
                    <div class="col-span-4" hidden>
                        <InputField label="Consuming Points" id="consumingPoints" v-model="form.consumingPoints" :error-message="form.errors.consumingPoints ? form.errors.consumingPoints[0] : null"/>
                    </div>
                    <div class="col-span-4 lg:col-span-12">
                        <TextArea class="text-black" label="Description" id="description" v-model="form.description" :error-message="form.errors.description ? form.errors.description[0] : null"/>
                    </div>
                </div>

                <ImageUploader @input="getImages"/>

                <div class="flex flex-col lg:flex-row w-full justify-end mt-5 gap-3">
                    <ButtonOuterBlue add-class="w-full lg:w-[247px]" @click="$router.go(-1)">Cancel</ButtonOuterBlue>
                    <ButtonInnerBlue add-class="w-full lg:w-[247px]" @click="submitForm" :show-spinner="showSpinner">Create Course</ButtonInnerBlue>
                </div>
            </form>
        </div>
    </div>

</template>

<script setup>
    import InputField from '@/components/common/InputField.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import ImageUploader from '@/components/common/ImageUploader.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'

    import {computed, ref, onMounted} from 'vue'
    import {useRouter} from 'vue-router'
    import {useStore} from 'vuex'

    const router = useRouter()
    const store = useStore()

    const images = ref([])
    const showSpinner = ref(false)

    const form = ref({
        name: '',
        description: '',
        category_id: '',
        errors: {}
    });

    const schema = {
        name: 'required',
        description: 'required',
        category_id: 'required',
    }

    function getImages(e){
        images.value = [];
        images.value = e
    }

    async function submitForm(){
        showSpinner.value =  true;

        let formData = new FormData();
        formData.append("name", form.value.name);
        formData.append("description", form.value.description);
        formData.append("category_id", form.value.category_id);
        formData.append("images", images.value[0]);

        await axios.post('/v2/courses', formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            }
        }).then(async(response) =>{
            await store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: 'Successfully added course'
            });

            router.push({path: '/teacher', replace: true });
        }).catch((error) =>{
            form.value.errors = error.response.data.errors
        })

        showSpinner.value = false
    }

    const categories = computed(() => {
        let items = []
         items.push({
            value: -1,
            text: 'Choose Category'
        })
        store.state.global.categories.map(function(item){
            const categoryItem = {
                value: item.id,
                text: item.name
            }
            items.push(categoryItem)
        })

        return items
    })

    onMounted(async () =>{
        await store.dispatch('toggleLoader')
        await store.dispatch('getCategories')
        await store.dispatch('toggleLoader')
    })
</script>

<style scoped>

</style>