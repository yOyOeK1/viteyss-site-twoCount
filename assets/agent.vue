<template>

    {{ adata.name }} ws[ {{wsInfo}} ]


</template>
<script>
import { wsH } from '../libs/wsH';
import { ref,reactive } from 'vue';

export default{

props: [ 'adata', 'ano' ],
data(){

    let ws = new wsH( this.adata, this.onUpdate );
    
    return {
        ws,
        wsInfo: '?',//ws.wsStatus
    };
},
compiuted:{
    //wsStatus(){ return this.ws.wsStatus; },
},
methods:{
    onUpdate( nStatus ){
        console.log('agent ['+nStatus+'] on start '+this.adata.name+' update');
        this.wsInfo = nStatus;
    }
}


}
</script>