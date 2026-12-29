// Context-reviewed artwork cropped from the original 4×4 AI-painted
// personal-care and morning-routine picture sheet. PNG only, no SVG.
const entries={
  '4:alarm goes off':'alarm-goes-off',
  '4:wake up':'wake-up',
  '4:get up':'get-up',
  '4:get ready':'get-ready',
  '4:get dressed':'get-dressed',
  '4:brush your hair':'brush-your-hair',
  '4:brush your teeth':'brush-your-teeth',
  '4:dry your hair':'dry-your-hair',
  '4:put on make-up':'put-on-makeup',
  '4:shave':'shave',
}
export function vocabularyAiGrooming(term,chapter){
  const file=entries[chapter+':'+term.toLowerCase().trim()]
  return file?{type:'png',src:import.meta.env.BASE_URL+'vocabulary-ai/grooming/'+file+'.png'}:null
}
