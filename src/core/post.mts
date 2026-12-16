// The post birds witnessed different parts of a single event. Their messages
// describe the order of four things. Each of the four statements is needed.
type PostRule = 'neighbors' | 'apart' | 'before' | 'then' | 'between' | 'never' | 'slot'
type Feather = [scene:string, x:number, floor:number, riddle:string, testimony:string, rule:PostRule, left:number, right:number]
interface PaperTrail {
  bird:string
  ink:string
  title:string
  question:string
  order:[string,string,string,string]
  notes:[Feather,Feather,Feather,Feather]
  reveal:string
  chirp:string
}
export const paperTrails:Record<string,PaperTrail> = {
  cove:{
    bird:'Crouton',ink:'#ed644c',title:'The stowaway’s sandwich',
    question:'Four things came out of a pelican’s beak. Reconstruct the order to learn who paid for the school ferry.',
    order:['Crust','Penny','Key','Whistle'],
    notes:[
      ['cove_dock',1120,460,'Where ropes tie the ships to land.','The penny and the crust came out back to back.','neighbors',0,1],
      ['cove_bakery',493,236,'Over the heads of the bakers.','Something came out between the whistle and the crust.','apart',3,0],
      ['cove_market',1642,330,'On an awning above the stalls.','I heard the whistle after I saw the crust.','before',0,3],
      ['cove_square',898,330,'Above the crowd in the shadow of the clock.','The key and the penny came out together, one right after the other.','neighbors',1,2],
    ],
    reveal:'The key fits a lunchbox full of pennies. Each has a beak mark. The pelicans bought the last share in the ferry and would like a railing to sit on.',
    chirp:'I have exact change!'
  },
  moss:{
    bird:'Dewdrop',ink:'#29ac94',title:'The last table for one',
    question:'Somebody left four courses for a guest who never came. Restore the menu, from first course to last.',
    order:['Mist','Honey','Pollen','Salt'],
    notes:[
      ['moss_landing',944,384,'Where the first lanterns welcome travelers.','Mist and pollen were never served back to back.','apart',2,0],
      ['moss_workshop',280,310,'On a shelf where lanterns are mended.','Honey and mist were served in neighboring courses.','neighbors',1,0],
      ['moss_garden',626,880,'Above the springy mushroom caps.','Salt came immediately after pollen.','then',2,3],
      ['moss_shrine',1130,330,'Below the moons in the temple.','The honey was served before the salt.','before',1,3],
    ],
    reveal:'The kitchen has been setting a table for a caterpillar. A moth lands on the salt dish, unfolds her new wings and tips the waiter a very small hat.',
    chirp:'The hat fits perfectly.'
  },
  frost:{
    bird:'Flannel',ink:'#5b95ed',title:'Lost and found, downhill',
    question:'Four sleds arrived at the kennel with one glove each. Put the sleds in arrival order to reconstruct the driver’s message.',
    order:['Poppy','Dash','Noodle','Boots'],
    notes:[
      ['frost_camp',2340,250,'High above the climbers’ tents.','Dash beat Boots to the gate.','before',1,3],
      ['frost_lodge',776,270,'Somewhere a mitten stays toasty.','Boots and Poppy did not arrive consecutively.','apart',3,0],
      ['frost_post',1020,460,'Ask where a penguin would mail a scarf.','Noodle wasn’t last. I would have waited.','never',2,3],
      ['frost_workshop',935,280,'Over the professor’s workbench.','Dash finished second by a nose.','slot',1,1],
    ],
    reveal:'The glove patches spell “SEND TWO LEFT HANDS.” The driver has eight right gloves, no lefts and a terrible feeling about the lost property box.',
    chirp:'I’ve got two left wings!'
  },
  comet:{
    bird:'Punch',ink:'#9370df',title:'The wedding train',
    question:'The conductor punched a tune into four tickets. Put them in order so a music box can play the request.',
    order:['Moon','Sun','Star','Cloud'],
    notes:[
      ['comet_dining',860,460,'Between the soup and dessert trolleys.','Star wasn’t second. The punch jammed on a different ticket.','never',2,1],
      ['comet_sleeper',1790,238,'High above the sleeping passengers.','Nobody cut in between Star and Sun.','neighbors',2,1],
      ['comet_caboose',765,240,'Over the tail lights at the very back.','Sun came before Cloud.','before',1,3],
      ['comet_cab',218,460,'Where the engineer watches the track.','Star and Cloud were punched in consecutive beats.','neighbors',2,3],
    ],
    reveal:'One toot from the whistle. Then three more. A little music box in the bakery window plays the other half of the duet.',
    chirp:'One more stop for cake.'
  },
  hollow:{
    bird:'Velvet',ink:'#b25491',title:'The audience upstairs',
    question:'Someone is applauding in a locked nursery. Rebuild the front row of toys, from left to right.',
    order:['Hare','Horse','Fox','Bear'],
    notes:[
      ['hollow_dock',640,460,'At the misty landing.','The fox sat next to the horse.','neighbors',2,1],
      ['hollow_village',786,460,'Among the crooked cottages.','The horse sat to the left of the fox.','before',1,2],
      ['hollow_hall',1450,460,'In the hall with the star window.','The hare sat to the left of the bear.','before',0,3],
      ['hollow_library',875,210,'On a high shelf full of books.','Exactly one toy sat between the hare and the fox.','between',0,2],
    ],
    reveal:'The hare’s drumstick catches the horse’s tail. The horse kicks the fox. The fox bows. The bear claps. Every night the toys give the ghosts a show.',
    chirp:'Encore! Quietly.'
  },
  volt:{
    bird:'Static',ink:'#e87b24',title:'An emergency in miniature',
    question:'A toy tram called for help. Four volunteers answered. Put their equipment in arrival order.',
    order:['Spoon','Scarf','Comb','Cup'],
    notes:[
      ['volt_pier',414,460,'Where the ninth pier meets the water.','The spoon got there before the cup.','before',0,3],
      ['volt_academy',1118,460,'On the grounds of the hero school.','The scarf and comb arrived one right after the other.','neighbors',2,1],
      ['volt_harbor',1390,120,'High above the harbor billboards.','The scarf wasn’t last.','never',1,3],
      ['volt_park',1120,460,'By the park on the bay.','The comb was third on the scene.','slot',2,2],
    ],
    reveal:'They built a ramp, a net, a ladder and a warm bath. A mouse in a tiny uniform gets out and writes the first passenger safety code for model railways.',
    chirp:'Mind the tiny gap.'
  },
  colossus:{
    bird:'Figlet',ink:'#6caa47',title:'The giant’s pocket',
    question:'The Warden shook out a pocket nobody knew he had. What fell out first, second, third and last?',
    order:['Bell','Boat','Mill','Seed'],
    notes:[
      ['colo_harbor',604,460,'Down by the fallen pillar.','The boat landed before the mill.','before',1,2],
      ['colo_village',374,330,'Above the jars in Laurel Village.','The boat came out immediately after the bell.','then',0,1],
      ['colo_tent',139,460,'Inside the tent selling the best seats.','The seed did not land first.','never',3,0],
      ['colo_oracle',1010,460,'Near the keeper of prophecies.','Exactly one thing fell between the boat and the seed.','between',1,3],
    ],
    reveal:'Inside the seed is the original grove, folded like a map. The Warden has carried it through five hundred winters. Someone has packed him a new handkerchief.',
    chirp:'I’ll grow into this pocket.'
  },
  tangle:{
    bird:'Skip',ink:'#d64a76',title:'The other end of the line',
    question:'Your future self left you four instructions. When the clock strikes, follow them in the correct order.',
    order:['Duck','Wave','Jump','Catch'],
    notes:[
      ['tangle_square',2350,350,'On a perch overlooking today’s clocks.','Duck is not the second instruction.','never',0,1],
      ['tangle_shop',210,460,'Surrounded by clocks for sale.','Catch is not the third instruction.','never',3,2],
      ['tangle_quay',1280,160,'Above the boats moored in the present.','Duck before you catch.','before',0,3],
      ['tangle_market',1200,380,'Over a stall in Tick-Tock Lane.','Wave immediately after you duck.','then',0,1],
    ],
    reveal:'A paper airplane sails over your head and turns at your wave. You jump and catch it. The note inside reads “Your turn.” You know exactly what to write.',
    chirp:'Good to see you again tomorrow.'
  },
  crown:{
    bird:'Keepsake',ink:'#3267af',title:'The names on the pier',
    question:'Four boats answered the very first call for Corvina. Rebuild the rescue log in launch order.',
    order:['Tern','Kite','Puffin','Wren'],
    notes:[
      ['crown_pier',420,460,'Where the storm kite leaves the dock.','Kite and Puffin launched back to back.','neighbors',1,2],
      ['crown_loft',810,350,'Above the storm canvas in the loft.','Tern left before Puffin.','before',0,2],
      ['crown_atrium',1304,460,'Between the pressure valves and the mast stair.','Puffin launched before Wren.','before',2,3],
      ['crown_brig',580,460,'Where the signal keepers were locked up.','Puffin was not second.','never',2,1],
    ],
    reveal:'Wren was a little rowboat. The girl at the oars was too young to join the crew. She named herself after her boat the day they finally made her captain.',
    chirp:'I’ll keep the light on.'
  }
}
export function paperCheck(note:Feather, order:number[]) {
  const [,,,,,rule,a,b]=note
  const i=order.indexOf(a), j=order.indexOf(b)
  switch(rule){
    case 'neighbors':return Math.abs(i-j)===1
    case 'apart':return Math.abs(i-j)>1
    case 'between':return Math.abs(i-j)===2
    case 'before':return i<j
    case 'then':return j===i+1
    case 'never':return i!==b
    case 'slot':return i===b
  }
}

// Choose a different unsolved start for each trail, independent of travel order.
export function paperStart(id:string) {
  const a=[0,1,2,3]
  let seed=1
  for(const c of id)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0
  for(let i=3;i>0;i--){
    const j=seed%(i+1)
    ;[a[i],a[j]]=[a[j],a[i]]
    seed=Math.floor(seed/(i+1))
  }
  return a.every((v,i)=>v===i)?a.reverse():a
}
