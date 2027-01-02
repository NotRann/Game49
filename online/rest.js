/* online/rest.js — when the page may spend time and data on being connected without having been asked.
   The world chat and the card market keep a line to the database open, and a guest gets a login for it: three files from Google and a handshake. Nobody needs that to see the menu. So a visitor without an account is connected once the page has been at rest for a while and no game is running, or at once when he touches something that needs it (wake).
   Somebody with an account does not wait here (account.js). Pages other than the game itself (the tree, the sub-pages) do not set PCM_NETREST and connect straight away, as before. */
let go;export const rest=new Promise(r=>{go=r});let over=false;
export const wake=()=>{if(!over){over=true;go()}return rest};export const rested=()=>over;
const ms=+window.PCM_NETREST||0;
if(!ms)wake();else{const playing=()=>{try{return document.hidden||PCM.launcher.state!=='idle'}catch(e){return false}},idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:4000}):setTimeout(f,0);
 const look=()=>{if(over)return;playing()?setTimeout(look,8000):idle(wake)},start=()=>setTimeout(look,ms);document.readyState==='complete'?start():addEventListener('load',start,{once:true})}
window.PCM_NET=wake;
