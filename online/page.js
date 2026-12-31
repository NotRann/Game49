/* online/page.js — for pages of the game that are documents of their own (Kardia follow-ups, dungeon, lane war, Q6, the tree). <script type="module" src="online/page.js" data-mode="story">
   The player stays signed in, his friends see that he is in the game, his save goes on being copied. No buttons are added to those pages; messages still appear at the edge. */
const m=document.querySelector('script[src*="online/page.js"]');window.PCM_PAGE=m&&m.dataset.mode||'more';import('./account.js').catch(e=>console.warn('online',e));
