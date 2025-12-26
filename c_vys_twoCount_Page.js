
import { createApp } from 'vue';
import MApp from './assets/mApp.vue';



class s_vystwoCountPage{

  constructor(){
    this.twoApp = undefined;
  }
  
  get getName(){
    return `TwoCount`;
  }
    
  
  get getDefaultBackgroundColor(){
    return "#b5b5b5ff";
  }
  
  getHtml = () => {
    this.twoApp = createApp( MApp );


    return `<b>${this.getName}</b><br>
    <img src="${this.homeUrl}assets/ico_viteyss_32.png"><br>
    This is a npm package<br>
    viteyss-site-twoCount<br>
    <pre>
    In Menu: ${this.getName}
    Home url: ${this.homeUrl}
    Ver: ${this.instanceOf.ver}

    More ditails in \`./site.json\`
    </pre>

    <div id="twoDivApp"></div>
    `;

  }

  getHtmlAfterLoad = () =>{
    cl(`${this.getName} - getHtmlAfterLoad()`);
    this.twoApp.mount('#twoDivApp');
  }

  get svgDyno(){
    return '';
  }

  svgDynoAfterLoad(){

  }

  onMessageCallBack = ( r ) => {
    cl( `${this.getName} [cb] - got msg `);

  }

}

export { s_vystwoCountPage };
