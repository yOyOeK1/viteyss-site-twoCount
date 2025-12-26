

class wsH{

    constructor( adata, onUpdate ){
        this.adata = adata;
        this.wsStatus = 'NaN';
        this.cbUpdate = onUpdate;

        this.msgs = [];

        this.ws = undefined;
        setTimeout(()=>this.initWs('fast'),300);

    }

    initWs=( howInit = '')=>{

        this.wsStatus = 'loking...';
        this.cbUpdate( this.wsStatus );

        if( howInit == 'fast' ){
            setTimeout(()=>{
                if( this.wsStatus == 'loking...'){

                    this.wsStatus = 'tO';
                    this.cbUpdate( this.wsStatus );
                }
                
            }, 200);
        }

        let twsStatus = this.wsStatus;

        try{       
            let ws = new WebSocket( `ws://${this.adata.wsIp}:${this.adata.wsPort}`);
        
            ws.onopen = ( e='' )=>{
                console.log('open '+this.adata.name,e);
                twsStatus = 'ok';
                this.cbUpdate( twsStatus );
            };
            ws.onclose = ( e='' )=>{
                console.log('close '+this.adata.name+' on start ',twsStatus,e);
                twsStatus = 'close';
                console.log('close '+this.adata.name+' on start& ',twsStatus,e);
                this.cbUpdate( twsStatus );
            };
            ws.onerror = ( e='' )=>{
                twsStatus = 'err';
                console.log('error '+this.adata.name,e);
                this.cbUpdate( twsStatus );
            };
            ws.onmessage = ( e )=>{
                console.log('message '+this.adata.name,e);
                this.msgs.push( e );
                this.cbUpdate( twsStatus );
            };
            this.ws = ws;
        }catch(e){
            console.log('ws not in ip / port '+this.adata.name);
            twsStatus = false;
            this.cbUpdate( twsStatus );
        }
    }

   
}


export { wsH }