/* online/auth.js — who is signed in. The only file that knows Firebase Authentication; the rest of the game sees {id,email,verified,guest} and error codes.
   One login for the whole game: chat, gifts and card market (g49net.js) use guest() from here, so a guest who registers keeps the same login id, and with it his posts and listings.
   Passwords go to Firebase over HTTPS and are never kept, logged or written anywhere by the game. */
import {CFG,ENV,SDK} from './config.js';
let P=null,G=null;
export const firebase=()=>P||(P=(async()=>{const[a,u]=await Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js')]);
 const app=a.getApps().length?a.getApp():a.initializeApp(CFG),auth=u.getAuth(app);if(ENV&&!auth.emulatorConfig)u.connectAuthEmulator(auth,ENV.auth,{disableWarnings:true});
 await auth.authStateReady();return{app,auth,u}})().catch(e=>{P=null;throw e}));
/* a login for somebody without an account. Whoever is signed in already stays: asking for a guest login would throw an account out */
export const guest=()=>G||(G=(async()=>{const{auth,u}=await firebase();if(!auth.currentUser)await u.signInAnonymously(auth);return auth.currentUser})().finally(()=>{G=null}));

const see=u=>u?{id:u.uid,email:u.email||'',verified:!!u.emailVerified,guest:!!u.isAnonymous}:null;
/* what went wrong, in the words the interface knows */
const CODE={'auth/invalid-credential':'wrong','auth/invalid-login-credentials':'wrong','auth/wrong-password':'wrong','auth/user-not-found':'wrong','auth/email-already-in-use':'taken','auth/credential-already-in-use':'taken','auth/invalid-email':'email','auth/missing-email':'email','auth/weak-password':'weak','auth/password-does-not-meet-requirements':'weak',
 'auth/too-many-requests':'slow','auth/network-request-failed':'net','auth/user-disabled':'disabled','auth/user-token-expired':'expired','auth/invalid-user-token':'expired','auth/operation-not-allowed':'closed','auth/admin-restricted-operation':'closed','auth/requires-recent-login':'recent'};
export const fail=(k,e)=>Object.assign(new Error(k),{k,cause:e});
const tr=e=>e&&e.k?e:fail(CODE[e&&e.code]||(/import|fetch|network/i.test(String(e&&e.message))?'net':'other'),e);
const wrap=f=>async(...a)=>{let x;try{x=await firebase();return await f(x,...a)}catch(e){throw tr(e)}};
const keepFor=(x,k)=>x.u.setPersistence(x.auth,k===false?x.u.browserSessionPersistence:x.u.indexedDBLocalPersistence);

export const user=wrap(async x=>see(x.auth.currentUser));
export const watch=async cb=>{const x=await firebase();return x.u.onIdTokenChanged(x.auth,u=>cb(see(u)))};
/* proof of identity for our own servers: a signed token that lives one hour and is renewed by itself. Phase 2 game servers check its signature; they never take an id from the browser */
export const token=wrap(async(x,force)=>{const u=x.auth.currentUser;return u?u.getIdToken(!!force):''});
/* a guest becomes the account (same id); otherwise a new login */
export const register=wrap(async(x,email,pw,keep)=>{const c=x.auth.currentUser;await keepFor(x,keep);if(c&&c.isAnonymous){await x.u.linkWithCredential(c,x.u.EmailAuthProvider.credential(email,pw));await c.getIdToken(true)}else await x.u.createUserWithEmailAndPassword(x.auth,email,pw);return see(x.auth.currentUser)});
export const login=wrap(async(x,email,pw,keep)=>{await keepFor(x,keep);await x.u.signInWithEmailAndPassword(x.auth,email,pw);return see(x.auth.currentUser)});
export const logout=wrap(x=>x.u.signOut(x.auth));
const lang=x=>{try{x.auth.languageCode=window.PCM_LANG&&PCM_LANG.get()==='en'?'en':'th'}catch(e){}};
export const reset=wrap(async(x,email)=>{lang(x);try{await x.u.sendPasswordResetEmail(x.auth,email)}catch(e){/* never tell whether an address has an account */if(e.code!=='auth/user-not-found')throw e}});
export const verify=wrap(async x=>{lang(x);await x.u.sendEmailVerification(x.auth.currentUser)});
export const refresh=wrap(async x=>{const u=x.auth.currentUser;if(u){await u.reload();if(u.emailVerified)await u.getIdToken(true)}return see(x.auth.currentUser)});
export const again=wrap(async(x,pw)=>{const u=x.auth.currentUser;await x.u.reauthenticateWithCredential(u,x.u.EmailAuthProvider.credential(u.email,pw))});
export const password=wrap(async(x,pw)=>{await x.u.updatePassword(x.auth.currentUser,pw)});
export const remove=wrap(async x=>{await x.u.deleteUser(x.auth.currentUser)});
