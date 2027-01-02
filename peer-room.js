/* เกม 49 · PeerJS room shim
   Gives the game the same "room" API it uses inside the Claude artifact
   (join → presence / peers / onPeers), but over WebRTC with PeerJS.
   First player to open a room code becomes the hub; others connect to it.
   The hub relays everyone's presence to everyone (star topology). */
(function(){
  if (window.claude && window.claude.use) return;            // running inside the artifact: use the real API
  const PREFIX = 'game49-net-';                               // keeps our ids apart from other PeerJS apps
  // Optional: add a TURN relay for strict networks (school / hospital Wi-Fi, some 4G).
  // Get free credentials at metered.ca and paste them here.
  const ICE = [{urls:'stun:stun.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'}];
  const PEER_OPTS = {debug:0, config:{iceServers:ICE}};

  /* the library is fetched when somebody opens a room with a code, not at every visit */
  let lib = null;
  const peerjs = () => typeof Peer!=='undefined' ? Promise.resolve() : lib || (lib = new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'; s.onload=()=>typeof Peer==='undefined'?s.onerror():ok(); s.onerror=()=>{ lib=null; s.remove(); no({code:'nopeerjs'}) }; document.head.appendChild(s) }));

  function makeRoom(name){
    return new Promise((resolve,reject)=>{
      const hubId = PREFIX + name.replace(/[^A-Za-z0-9_-]/g,'_');
      let peer, me, isHub=false, hubConn=null, done=false;
      const conns = new Map();            // hub only: peerId -> DataConnection
      const pres = {};                    // peerId -> presence object (everyone, incl. me)
      let mine = {}, cbs = [], errCbs = [];
      const fire = () => cbs.forEach(f=>{ try{ f() }catch(e){ console.warn(e) } });
      const fail = e => errCbs.forEach(f=>{ try{ f(e) }catch(_){} });
      const broadcast = () => { const msg={t:'all',p:pres}; conns.forEach(c=>{ if(c.open) c.send(msg) }) };

      const room = {
        get connected(){ return isHub ? true : !!(hubConn && hubConn.open) },
        presence(patch){
          mine = Object.assign({}, mine, patch||{});
          if (me) pres[me] = mine;
          if (isHub){ broadcast(); fire() }
          else if (hubConn && hubConn.open) hubConn.send({t:'me',p:mine});
          return Promise.resolve();
        },
        peers(){ return Object.keys(pres).map(id=>({peer:id, sameTab:id===me, presence:pres[id]})) },
        onPeers(cb, err){ if(cb) cbs.push(cb); if(err) errCbs.push(err); setTimeout(fire,0);
          return ()=>{ cbs=cbs.filter(f=>f!==cb) } },
        leave(){ try{ peer && peer.destroy() }catch(e){} }
      };

      const finish = ok => { if(done) return; done=true; ok ? resolve(room) : reject({code:'join'}) };
      setTimeout(()=>finish(false), 15000);

      // Hub side: accept guests, relay presence
      function asHub(){
        isHub=true; me=peer.id; pres[me]=mine;
        peer.on('connection', c=>{
          c.on('open', ()=>{ conns.set(c.peer,c); c.send({t:'all',p:pres}) });
          c.on('data', m=>{ if(m&&m.t==='me'){ pres[c.peer]=m.p; broadcast(); fire() } });
          const gone=()=>{ conns.delete(c.peer); delete pres[c.peer]; broadcast(); fire() };
          c.on('close',gone); c.on('error',gone);
        });
        finish(true);
      }
      // Guest side: connect to hub, mirror its presence table
      function asGuest(){
        peer = new Peer(PEER_OPTS);
        peer.on('open', id=>{
          me=id; pres[me]=mine;
          hubConn = peer.connect(hubId, {reliable:true});
          hubConn.on('open', ()=>{ hubConn.send({t:'me',p:mine}); finish(true) });
          hubConn.on('data', m=>{ if(m&&m.t==='all'){ for(const k in pres) if(k!==me) delete pres[k];
            for(const k in m.p) if(k!==me) pres[k]=m.p[k]; fire() } });
          hubConn.on('close', ()=>{ for(const k in pres) if(k!==me) delete pres[k]; fire(); fail({code:'hub-left'}) });
        });
        peer.on('error', e=>{ if(!done) finish(false); else fail({code:e.type||'peer'}) });
      }

      // Try to claim the room id; if it's taken, someone is hosting → join them
      peer = new Peer(hubId, PEER_OPTS);
      peer.on('open', asHub);
      peer.on('error', e=>{
        if (e.type==='unavailable-id'){ try{peer.destroy()}catch(_){} asGuest() }
        else if (!done) finish(false); else fail({code:e.type||'peer'});
      });
      peer.on('disconnected', ()=>{ try{ peer.reconnect() }catch(e){} });
    });
  }

  const roomApi = {
    join(name){
      if (name==='g49-viewers') return Promise.reject({code:'off'});   // skip the "viewers online" counter
      return peerjs().then(()=>makeRoom(name));
    }
  };
  window.claude = { use: async k => k==='room' ? roomApi : null };
})();
