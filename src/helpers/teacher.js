import axios from 'axios';
import {proxy} from '@/helpers/teacher-api';

export default class Teacher{
    constructor(target){
       this.api = proxy[target];
       this.process();
    }
    static dependencies({router=null,store=null}={}){
        Teacher.router = router;
        Teacher.store  = store;
        Teacher.notFound = false;
    }
    process(){
      this.api.setDependencies({store:Teacher.store,router:Teacher.router});
      this.api.preload();
    }
    data({id=null,uuid=null}={}){
        this.api.data = {id,uuid};
        return this;
    }
    async checker(){
        await this.api.checker();
        Teacher.notFound = this.api.notFound;
        if(this.api.notFound && this.api.data.id){
            this.api.redirect();
        }
    }
    async remove(){
       await this.api.remove();
        this.api.redirect();
    }
    set api(value){
        this._api = value;
    }
    get api(){
        return this._api;
    }
}