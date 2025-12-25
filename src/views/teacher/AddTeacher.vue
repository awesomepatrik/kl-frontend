<template>
    <div class="content-container">
        <h2 class="header-title mb-5">Create Teacher Account</h2>

        <Form @submit="submitForm" :validation-schema="schema" v-slot="{ errors }" >
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-10">
                <InputField label="First Name" id="firstName" v-model="form.firstName" :error-message="errors.firstName"/>
                <InputField label="Last Name" id="lastName" v-model="form.lastName" :error-message="errors.lastName" />
                <InputField label="Email Address" type="email" id="email" v-model="form.email" :error-message="errors.email"/>
                <InputField label="Contact #" type="number" id="contact" v-model="form.contact" :error-message="errors.contact"/>
                <InputField label="Password" id="password" type="password" v-model="form.password" :error-message="errors.password" />
                <InputField label="Confirm Password" id="passwordConfirmation" type="password" v-model="form.passwordConfirmation" :error-message="errors.passwordConfirmation" 
                />
            </div>

            <div class="flex flex-col lg:flex-row lg:space-x-3">
                <ToggleButton label="Active" id="active-toggle" v-model="form.toggles.active" />
                <ToggleButton label="Confirmed" id="confirmed-toggle" v-model="form.toggles.confirmed" />
                <ToggleButton label="Send Confirmation Email" id="email-toggle"
                    v-model="form.toggles.sendConfirmation" />
            </div>

            <div class="flex flex-col w-full lg:mb-24">
                <span class="control-label-bold tracking-[0.1em] mb-3">Abilities</span>
                <div class="flex flex-col lg:flex-row lg:space-x-3">
                    <ToggleButton label="Admin" id="admin-toggle" v-model="form.toggles.admin" />
                    <ToggleButton label="Student" id="student-toggle" v-model="form.toggles.student" />
                    <ToggleButton label="Teacher" id="teacher-toggle" v-model="form.toggles.teacher" />
                    <ToggleButton label="View Backend" id="backend-toggle" v-model="form.toggles.viewBackend" />
                </div>
            </div>

            <div class="flex flex-col lg:flex-row w-full items-center justify-end gap-3">
                <ButtonOuterBlue addClass="w-full lg:w-[247px]">
                    Cancel
                </ButtonOuterBlue>
                <ButtonInnerBlue addClass="w-full lg:w-[247px]" type="submit">
                    Add Teacher
                </ButtonInnerBlue>
            </div>
        </Form>
    </div>
</template>

<script setup>
    import { ref, reactive, onMounted } from 'vue'
    import InputField from '@/components/common/InputField.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ToggleButton from '@/components/common/ToggleButton.vue'

    const form = ref({
        firstName: '',
        lastName: '',
        email: '',
        contact: '',
        password: '',
        passwordConfirmation: '',
        toggles: {
            active: true,
            confirmed: true,
            sendConfirmation: false,
            admin: true,
            student: true,
            teacher: true,
            viewBackend: true

        }
    });
    const schema = {
        firstName: 'required',
        lastName: 'required',
        email: 'required|email',
        contact: 'required',
        password: 'minLength:8|required',
        passwordConfirmation: 'required|minLength:8|confirmed:password'
    }
    
    function submitForm() {
        console.log('test')
        console.log(form.value);
    }
</script>

<style scoped>
</style>