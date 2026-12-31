/* online/config.js — where the online service is. Nothing here is a secret: a Firebase web key only names the project; what may be read or written is decided by the rules on the server (online/server).
   Development: on localhost, localStorage.pcmOnEnv = '{"auth":"http://127.0.0.1:9099","db":"http://127.0.0.1:9000","match":"ws://127.0.0.1:8790"}' uses the local stand-ins (online/dev). Anywhere else that key is ignored. */
export const PROD={apiKey:"AIzaSyAxaveLQl6qteCKCVlnABAFf9JYBxw2s6M",authDomain:"game49-b9e97.firebaseapp.com",databaseURL:"https://game49-b9e97-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"game49-b9e97",storageBucket:"game49-b9e97.firebasestorage.app",messagingSenderId:"1011950925820",appId:"1:1011950925820:web:daa83205692859bc0f2479"};
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
export const ENV=(()=>{if(!local)return null;try{const e=JSON.parse(localStorage.getItem('pcmOnEnv')||'null');return e&&/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(e.auth)&&/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(e.db)?e:null}catch(e){return null}})();
export const CFG=ENV?{apiKey:"demo",authDomain:"demo-pcm.firebaseapp.com",projectId:"demo-pcm",databaseURL:"https://demo-pcm.firebaseio.com"}:PROD;
export const DB=ENV?ENV.db:PROD.databaseURL;
/* on localhost without stand-ins the real service is left alone */
export const LOCAL_OFF=local&&!ENV;
export const SDK="https://www.gstatic.com/firebasejs/10.12.2/";
/* how many fit into a party. The server allows 2 to 8 (online/server/build_rules.mjs); four is one side of a small team match */
export const PARTY={min:2,max:8,def:4};
