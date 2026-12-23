/* Puts the question banks together in course order and splits each into sets, most repeated first. */
const SEC=[
{id:'odd',easy:1,name:'Odd one out',nta:'பொருந்தாத ஒன்று',m:10,
 ta:'கீழ்க்காணும் ஒவ்வொரு குழுவிலும் உள்ள பொருந்தாத ஒன்றை மட்டும் சுட்டுக.',en:'Point out the odd one out in each of the following groups.',
 tip:'Say what three of the words have in common. The fourth is the answer.',items:ODD},...EASY,...LESSONS];

/* Course order: no book needed first, then by marks and how easy the format is */
const RANK=['odd','sentence','words','prose','match','blanks','tf','mcq','short','poem'];
SEC.sort((a,b)=>RANK.indexOf(a.id)-RANK.indexOf(b.id));

const chunk=(a,k)=>Array.from({length:Math.ceil(a.length/k)},(_,i)=>a.slice(i*k,i*k+k));
for(const s of SEC){
 if(s.texts){s.texts.sort((a,b)=>b.n-a.n);s.sets=s.texts.map(t=>({label:t.t,en:t.e,n:t.n,pass:t.pass,ref:t.ref,cards:t.cards}));continue}
 const k=s.items?'items':s.pairs?'pairs':'cards',cnt=x=>k==='items'?x.n:x[k==='pairs'?2:3];
 s[k].sort((a,b)=>cnt(b)-cnt(a));
 s.sets=chunk(s[k],s.id==='short'?5:10).map((c,i)=>({label:'Set '+(i+1),[k]:c}));
}
