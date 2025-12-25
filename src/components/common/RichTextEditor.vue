<template>
    <div :class="wrapper">
        <label v-if="props.label" :for="id" class="control-label tracking-[0.1em] mb-2">{{props.label}}</label>
        <div :class="classInput" :id="props.id"></div>
    </div>
</template>

<script setup>
    import Quill from 'quill';
    import { ref, computed, onMounted, watch, nextTick } from 'vue'

    const props = defineProps({
        id: {
            type: String,
            default:'editor'
        },
        modelValue: {
            type: String,
            default: ''
        },
        label: {
            type: String,
            default: null
        },
        placeholder:{
            type: String,
            default: null
        },
        wrapperClass:{
            type: String,
            default: null
        },
        inputClass: {
            type: String,
            default: null
        },
        editable:{
            type: Boolean,
            default: true
        }
    })

    const emit = defineEmits(['update:modelValue'])

    const wrapper = computed(() => {
        return [
            'flex flex-col w-full overflow-hidden rounded-lg',
            props.wrapperClass
        ]
    })

    const classInput = computed(() => {
        return [
            'overflow-auto rounded-b-lg',
            props.inputClass
        ]
    })

    let editor = null
    var toolbarOptions = [
        ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
        ['blockquote', 'code-block'],

        [{ 'header': 1 }, { 'header': 2 }],               // custom button values
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'script': 'sub'}, { 'script': 'super' }],      // superscript/subscript
        [{ 'indent': '-1'}, { 'indent': '+1' }],          // outdent/indent
        [{ 'direction': 'rtl' }],                         // text direction

        [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [ 'link', 'image', 'video', 'formula' ],          // add's image support
        [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
        [{ 'font': [] }],
        [{ 'align': [] }],

        ['clean']                                         // remove formatting button
    ];
   
    const editorValue = ref(props.modelValue)

    function initializeEditor(){
        editor = new Quill('#'+ props.id, {
            theme: 'snow',
            modules: {
                toolbar: toolbarOptions
            },
            placeholder: props.placeholder ?? props.placeholder
        })

        editor.setContents(htmlToDelta(editorValue.value))

        editor.enable(props.editable)

        editor.on('text-change', function(element) {
            const html = quillGetHTML(editor.getContents())
            emit('update:modelValue', html)
        })
    }

    function quillGetHTML(inputDelta) {
        var tempCont = document.createElement("div");
        (new Quill(tempCont)).setContents(inputDelta);
        return tempCont.getElementsByClassName("ql-editor")[0].innerHTML;
    }

    function htmlToDelta(html) {
        const div = document.createElement('div')

        div.setAttribute('id', 'htmlToDelta')
        div.innerHTML = `<div id="quillEditor" style="display:none">${html}</div>`
        document.body.appendChild(div)
        const quill = new Quill('#quillEditor', {
            theme: 'snow',
            modules: {
                toolbar: toolbarOptions
            },
        })
        const delta = quill.getContents()
        document.getElementById('htmlToDelta').remove()

        return delta;
    }

    onMounted(() => {
        initializeEditor()
    })

    
</script>

<style scoped>

</style>
