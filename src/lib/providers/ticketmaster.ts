import type { TicketProvider } from './types';
import type { TicketOffer } from '../types';
export const ticketmaster: TicketProvider = {
 name:'Ticketmaster', mode:'live',
 async search({query,category,limit}) {
  if(category && !['concert','sport','other','attraction','cinema'].includes(category)) return [];
  const p=new URLSearchParams({apikey:process.env.TICKETMASTER_API_KEY!,countryCode:'PL',size:String(limit),sort:'date,asc'});
  if(query) p.set('keyword',query);
  if(category==='concert') p.set('classificationName','Music');
  if(category==='sport') p.set('classificationName','Sports');
  const r=await fetch('https://app.ticketmaster.com/discovery/v2/events.json?'+p,{cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!r.ok) throw new Error('Ticketmaster niedostępny');
  const data=await r.json();
  return (data._embedded?.events??[]).map((e:any):TicketOffer=>({id:e.id,title:e.name,description:[e._embedded?.venues?.[0]?.name,e._embedded?.venues?.[0]?.city?.name].filter(Boolean).join(' · '),category:category??'other',sellerName:'Ticketmaster',sellerStatus:'unverified',priceAmount:e.priceRanges?.[0]?.min??null,priceCurrency:e.priceRanges?.[0]?.currency??null,startsAt:e.dates?.start?.dateTime??null,destinationUrl:typeof e.url==='string'&&/^https:\/\/([\w-]+\.)*ticketmaster\.(pl|com|de|co\.uk)\//i.test(e.url)?e.url:'',popularity:null,source:'Ticketmaster',isDemo:false,lastCheckedAt:new Date().toISOString()}));
 }
};
