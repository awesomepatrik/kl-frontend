// Auth
import Login from '@/views/auth/Login.vue'
import ConfirmRegistration from '@/views/auth/ConfirmRegistration.vue'
import ForgotPassword from '@/views/auth/ForgotPassword.vue'
import ResetPassword from '@/views/auth/ResetPassword.vue'
import ResetPasswordConfirmation from '@/views/auth/ResetPasswordConfirmation.vue'
import TeacherRegistration from '@/views/auth/TeacherRegistration.vue'
import RegistrationKOC from '@/views/auth/student/RegistrationKOC.vue'
import RegistrationCommunity from '@/views/auth/student/RegistrationCommunity.vue'
import RegistrationSubscription from '@/views/auth/student/RegistrationSubscription.vue'
import VerifySuccess from '@/views/auth/student/VerifySuccess.vue'
import ResendVerificationLink from '@/views/auth/ResendVerificationLink.vue'
import RegistrationSuccess from '@/views/auth/student/RegistrationSuccess.vue'
import RegistrationKOCPlan from '@/views/auth/student/koc/RegistrationKOCPlan.vue'
import RegistrationKOCCreditCard from '@/views/auth/student/koc/RegistrationKOCCreditCard.vue'
import RegistrationKOCSuccess from '@/views/auth/student/koc/RegistrationKOCSuccess.vue'
import RegistrationKOCFail from '@/views/auth/student/koc/RegistrationKOCFail.vue'

const routes = [
    {
        path: '/login',
        name: 'login',
        component: Login,
        meta: {
            metaTitle: 'Login',
            forAuth: true
        }
    }, 
    {
        path: '/students/register',
        name: 'register',
        component: RegistrationKOC,
        meta: {
            metaTitle: 'Registration',
            forAuth: true
        }
    },
    {
        path: '/students/register/plan/community',
        name: 'register_community',
        component: RegistrationCommunity,
        meta: {
            metaTitle: 'Community Registration',
            forAuth: true
        }
    }, 
    {
        path: '/students/register/trial',
        name: 'register_trial',
        component: RegistrationSubscription,
        props: {accountType : 'trial'},
        meta: {
            metaTitle: 'Trial Registration',
            forAuth: true
        }
    },
    {
        path: '/students/register/koc/plan',
        name: 'register_koc_plan',
        component: RegistrationKOCPlan,
        meta: {
            metaTitle: 'Plan Subscription',
            forAuth: true
        }
    },
    {
        path: '/students/register/koc/card',
        name: 'register_koc_credit_card',
        component: RegistrationKOCCreditCard,
        meta: {
            metaTitle: 'Credit Card',
            forAuth: true
        }
    },
    {
        path: '/students/register/koc/success',
        name: 'register_koc_success',
        component: RegistrationKOCSuccess,
        meta: {
            metaTitle: 'KOC Subscription Success',
            forAuth: true
        }
    },
    {
        path: '/students/register/koc/fail',
        name: 'register_koc_fail',
        component: RegistrationKOCFail,
        meta: {
            metaTitle: 'KOC Subscription Failed',
            forAuth: true
        }
    },
    {
        path: '/students/email-verification/success',
        name: 'email_verification_success',
        component: VerifySuccess,
        meta: {
            metaTitle: 'Registration',
            forAuth: true
        }
    },
    {
        path: '/teachers/register',
        name: 'teacher_register',
        component: TeacherRegistration,
        meta: {
            metaTitle: 'Teacher Registration',
            forAuth: true
        }
    }, 
    {
        path: '/confirm-registration',
        name: 'confirm_registration',
        component: ConfirmRegistration,
        meta: {
            metaTitle: 'Confirm Registration',
            forAuth: true
        }
    },
    {
        path: '/forgot-password',
        name: 'forgot_password',
        component: ForgotPassword,
        meta: {
            metaTitle: 'Forgot Password',
            forAuth: true
        }
    },
    {
        path: '/reset-password/:token',
        name: 'reset_password',
        component: ResetPassword,
        meta: {
            metaTitle: 'Reset Password',
            forAuth: true
        }
    }, 
    {
        path: '/reset-password-confirmation',
        name: 'reset_password_confirmation',
        component: ResetPasswordConfirmation,
        meta: {
            metaTitle: 'Reset Password Confirmation',
            forAuth: true
        }
    },
    {
        path: '/resend-verification-link',
        name: 'resend_verification_link',
        component: ResendVerificationLink,
        meta: {
            metaTitle: 'Resend Verification Link',
            forAuth: true
        }
    },
    {
        path: '/registration-success',
        name: 'registration_success',
        component: RegistrationSuccess,
        meta: {
            metaTitle: 'Registration Success',
            forAuth: true
        }
    }
]

export default routes