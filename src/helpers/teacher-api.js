const dependencies = {
    store:null,
    router:null,
    version:null,
}

const model = {
    notFound:false,
    result:null,
    data:null,
    setDependencies({store=null,router=null}={}){
        dependencies.store = store;
        dependencies.router = router;
        dependencies.version = store.state.global.version;
    },
    preload(){
        return this;
    },
    async checker({courses=null}={}){
        return false
    },
    async remove(){
            return false;
    },
    redirect(){
        return false;
    }
}
const api={
    courses:{
        preload(){
            if(dependencies.store.state.teacher.teacherCourses.length > 0){
                this.result =  Promise.resolve(dependencies.store.state.teacher.teacherCourses);
            }else{
                this.result = axios.get(`${dependencies.version}/courses`)
                       .then(({data:{courses}})=>courses);
            }
            return this;
        },
        async checker({courses=null}={}){
            if(!courses) courses = await this.result.then(courses=>courses);
            let result =  courses.find((each)=>each.id === parseInt(this.data.id)) || {uuid:null};
            if(!result.uuid) this.notFound = true;
            return result;
        },
        async remove(){
             return await this.result.then(async (courses)=>{
                   return await this.checker({courses})
                    .then(async ({uuid})=>{
                        if(uuid) {
                            return await axios.delete(`${dependencies.version}/courses/${uuid}`);
                        }else{
                            return false;
                        }
                    });
                });
        },
        redirect(){
            dependencies.router.push({name:'teacher_courses'});
        }
    },
    subjects:{
        async remove(){
          return await axios.delete(`${dependencies.version}/subjects/${this.data.uuid}`);
       },
    }
}

export const proxy = new Proxy(api,{
        get(target,property){
            return {...model,...target[property]};
        }
})