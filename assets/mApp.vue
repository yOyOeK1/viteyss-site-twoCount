<template>

    status: {{ appStatus }} count {{ aconfig.length  }}


    <div v-if="appStatus=='start'">
        <div>Start</div>

        <button @click="appStatus='agents'">agents status</button>

    </div>
    <div v-else="appStatus=='agents'">
        <button @click="appStatus='start'"><</button>
        <div>Agents</div>

        <div>
            <div v-for="adata,aind in aconfig">
                [{{ aind }}] <Agent :adata="adata" :ano="aind"
                    />
            </div>


        </div>



    </div>




</template>
<script>


import { Aconfig } from '../../vy2count/Aconfig.js' 
import Agent from './agent.vue';

export default{
components: {
    'Agent': Agent
},
data(){
    return {
        'aconfig': Aconfig,
        'appStatus': 'agents', // start agents
    };  
}


}
</script>