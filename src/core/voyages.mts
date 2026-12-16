// A place contains a playable mechanism and a finding. Each case is closed by
// presenting the two independent findings that establish its central claim.
type VoyagePlace = [import('./atlas.mts').AtlasKind, string, string]
type VoyageCase = [string, string, VoyagePlace[], string, number, string]
interface VoyageBook {
  title: string
  home: string
  cases: VoyageCase[]
  choices: [string, string][]
}
export const voyageBooks: Record<string, VoyageBook> = {
  cove: {
    title: 'The town that floated away', home: 'Return to the Tide Bells in the Clockworks.',
    cases: [
      ['An empty roll call', 'Nell finds a class photograph in a puddle. The children are standing on a street that ends at the edge of today’s map.', [
        ['trail','Trace the school run','All sixteen children walked from one end of Minnow Lane to the other.'],
        ['weave','Develop the photograph','A boy has his hand on a mooring post marked LANE • PORT.'],
        ['pour','Drain the chalk locker','The chalk is bone dry. Someone packed it in wax.'],
        ['cargo','Shift the quayside crates','A hull plate beneath the road reads MINNOW LANE • STARBOARD.']
      ],'Which two finds put opposite sides of a ship on the same street?',24,'The lane itself is a raft. Its houses left together on the last ebb.'],
      ['The lighthouse walks', 'A lamp on the loose street is leading fishing boats onto a sandbar. Nell has seen that lamp before.', [
        ['lamps','Relight the outer buoys','The lighthouse log records an uninterrupted beam from the stone tower.'],
        ['pipes','Mend the foghorn','An old man remembers two short hoots before supper.'],
        ['drift','Follow the stray light','A moving lamp passes you while the tower beam is still visible.'],
        ['dial','Crack the lens case','The spare lens has a crack down its middle.']
      ],'Prove there were two lights shining at once.',13,'A little copy of the lighthouse rides on Minnow Lane. Someone has mistaken the school pageant for a harbor signal.'],
      ['The painted sea', 'The lane is stuck. Someone painted a blue horizon across the whole channel. Up close the paint is still wet.', [
        ['sails','Place lookout skiffs','The lookouts spot a row of fresh red brush handles.'],
        ['towers','Sight the scenery flats','From above, the “horizon” is a row of sails with the ferry crest on the back.'],
        ['pairs','Evacuate the scaffold','The scene painter has been asleep all afternoon.'],
        ['press','Print the lost sail tags','The missing sails were checked out to the school drama club for tonight.']
      ],'Whose borrowed equipment blocks the channel? Link the object to its receipt.',24,'The whole backdrop is the missing ferry rig. Nell wants to take a bow before you take it down.'],
      ['A very small captain', 'The smallest child insists he has a contract to sail the lane home. It bears an adult’s enormous thumbprint.', [
        ['totals','Count the biscuit wages','The contract pays one biscuit per passenger, due to the captain.'],
        ['bridge','Bring the cast ashore','A captain’s coat has a child-sized stool sewn into it.'],
        ['scraps','Restore the signature','The “thumbprint” has four toe pads and a claw mark.'],
        ['leap','Follow the flour tracks','Four paw prints lead to the wheel. The terrier there has a mouth full of biscuits.']
      ],'Prove the animal at the wheel signed the contract.',34,'The captain is a terrier. The boy is his interpreter. Between them they know the way back.']
    ],
    choices: [['Make the lane a traveling school','The first lesson on deck is navigation. Captain Biscuit eats the homework.'],['Moor it beside the square','The school keeps its address. Every Friday the square becomes a stage.']]
  },
  moss: {
    title: 'A garden under your feet', home: 'Bring your findings to the Firefly Jar on Moonwatch Summit.',
    cases: [
      ['A very loud silence', 'At noon the frog choir goes quiet. Zip hands you a stethoscope made of two acorn cups.', [
        ['pipes','Join the listening roots','A low B-flat travels up the roots from below the pond.'],
        ['lamps','Search the water lilies','Every lily pad is empty, even the conductor’s.'],
        ['scraps','Copy the choir score','The frogs alone sing the low B-flat in today’s score.'],
        ['trail','Walk the reed maze','The tall reeds bend south at sunset.']
      ],'Place the missing singers underground using a note and its source.',13,'The frogs are rehearsing in a cave. A mud staircase spirals down through the pond.'],
      ['Someone laid a table', 'In the cave, hundreds of tiny cups hang from the ceiling. Gloomble is waiting with a napkin around his neck.', [
        ['weave','Examine the silk rims','The cups are stitched with unbroken cocoons.'],
        ['totals','Measure the nectar','The clear liquid is rain. Gloomble looks disappointed.'],
        ['sails','Mark the nursery plots','There is a neat patch under each mushroom cap.'],
        ['towers','Focus the spore lens','Each cup contains a pair of folded wings and a beating heart.']
      ],'Which observations show these cups are cradles?',14,'Gloomble folds his napkin into a blanket. The music makes the wings twitch.'],
      ['A thief with no pockets', 'After every rehearsal the nursery loses a cup. The conductor appoints you detective and refuses to stop singing.', [
        ['drift','Ride the underground stream','The water flows out of the cave.'],
        ['pairs','Match the eyes at dusk','A beetle clips a cup free, cradling it under her wing.'],
        ['cargo','Clear the nursery doors','The missing cups sit intact in the beetle’s dry tunnel.'],
        ['bridge','Move the choir across','The frogs are happy to sing on either bank.']
      ],'Show that the beetle has been moving the cups to shelter.',23,'The beetle is a midwife. She has been moving one cup per song before the cave floods.'],
      ['Encore for a flood', 'A leaf floats through the stage door. The conductor can lead one final piece before the band has to swim.', [
        ['dial','Tune the acorn radio','One high trill makes every beetle raise its wings.'],
        ['leap','Leap from horn to horn','The bass pipes reach the mushroom beds.'],
        ['press','Set the chorus pedals','A high trill followed by a rest sends the beetles to the cradles.'],
        ['pour','Fill the musical glasses','The finale ends with a long low note.']
      ],'Persuade the conductor which high sound wakes the carriers and sends them out.',13,'A hundred beetles rise together. The smallest frog keeps conducting from a walnut shell.']
    ],
    choices: [['Move the choir upstairs','The chorus nests in the branches. Every new arrival gets a lullaby.'],['Leave the cave to the frogs','The beetles get a bell rope. One pull brings a choir and a fleet.']]
  },
  frost: {
    title: 'The avalanche that barked', home: 'Return to the Tuning Console in the Control Room.',
    cases: [
      ['Three barks', 'Every hour, an avalanche barks three times. Minna offers you the services of a retired rescue dog. He is extremely retired.', [
        ['drift','Cross the frozen tarn','The sound starts on the far side of the ice.'],
        ['dial','Tune the weather band','Three barks repeat every sixty minutes, including the same hiccup.'],
        ['leap','Trace the sled tracks','A dog sled left the kennels at six.'],
        ['pipes','Join the buried speaker wires','A clock motor turns a record labeled MARMALADE • TAKE 3.']
      ],'Prove the noise is a recording on a timer.',24,'Marmalade wakes at the sound of his younger self and leads you to a snowed-in freight platform.'],
      ['The parcel that breathes', 'The stationmaster ordered a box of scarves. The box on the platform has just sneezed.', [
        ['cargo','Clear the freight shed','A nail has torn a hole. White fur pokes out.'],
        ['towers','Survey the luggage piles','The highest stack leans against a clock.'],
        ['weave','Develop the heat plate','There are six warm little noses inside the box.'],
        ['pour','Thaw the latch','The padlock drops into the water and sinks.']
      ],'Give the stationmaster two physical signs of furry passengers.',13,'Six pups tumble out wearing scarves. Marmalade sits down very hard.'],
      ['A kennel in the sky', 'A label around one puppy’s neck says RETURN TO CLOUD NINE. Nobody at the expensive new hotel admits to knowing that address.', [
        ['bridge','Take the pups across','One pup carries the key to locker nine in her collar.'],
        ['sails','Set the search beacons','Every dog turns toward the old observatory when the dinner bell rings.'],
        ['lamps','Light the old dome','A photograph shows the same six collars inside the observatory kennel.'],
        ['scraps','Stamp the kennel register','The observatory keeper has signed every delivery as Cloud Nine.']
      ],'Connect the collars and the delivery name to one building.',34,'The old observatory trained dogs to locate people under snow. The hotel turned the training yard into a skating rink.'],
      ['The last trial', 'The keeper says Marmalade failed his last exam. He ignored the buried dummy and dug up a lunch bag. Minna wants an appeal.', [
        ['pairs','Light the exam field','The bag lay beyond the red competition flags.'],
        ['trail','Follow his paw prints','Marmalade dragged the bag out from under the avalanche shelter.'],
        ['press','Restore the recorder keys','A child says “I’m under the shelter. My red lunch bag is stuck.”'],
        ['totals','Lift the shelter roof','A brass medal rolls down the hill.']
      ],'Match the caller’s location with the route Marmalade took.',23,'The examiners stopped the clock as soon as he left the course. Nobody timed the rescue.']
    ],
    choices: [['Reopen the training yard','The hotel lends skates to the pups. This works exactly once.'],['Train aboard the railway','Marmalade earns a conductor’s cap and a nap between every station.']]
  },
  comet: {
    title: 'The passenger in seat zero', home: 'Take your evidence to Bellweather in the lounge.',
    cases: [
      ['A dinner for nobody', 'The dining car sends a bowl of soup to Seat Zero. An empty bowl comes back with a generous tip. There is no Seat Zero.', [
        ['cargo','Shift the serving carts','A hot bowl rolls out through a hatch under the floor.'],
        ['pour','Measure the soup portions','The bowls hold exactly the same amount.'],
        ['pipes','Repair the dumbwaiter','The lower end of the hatch opens into a tiny furnished cabin.'],
        ['towers','Count the dining stacks','Two spoons are missing. The chef blames the moon.']
      ],'Trace the food from the dining car to a room below it.',13,'A cabin hangs under the train. A child inside it asks if you are the new moon.'],
      ['The paper sky', 'The child’s name is Fen. She has watched the same cloud go past her window fourteen times.', [
        ['trail','Walk the inspection rail','The carriage really is moving. The wheels are hot.'],
        ['scraps','Unroll the painted cloud','The signature in the cloud is printed on canvas.'],
        ['dial','Set the music box','The lullaby ends after fourteen bars.'],
        ['press','Align the rollers','Two rollers draw the painted canvas past Fen’s window.']
      ],'Show Fen what makes the cloud repeat.',24,'The cabin is a nursery for long journeys. Fen draws a door in the landscape, then opens a real one behind it.'],
      ['A familiar stranger', 'An old woman in the next car claims she has never met Fen. They both carry half of a tin bird.', [
        ['bridge','Escort the sleeper crew','The porter saw the two arrive on different platforms.'],
        ['lamps','Read the tin feathers','The bird’s left wing says “For Fen, from Gran.”'],
        ['weave','Examine the embroidered trunk','A photograph shows the old woman signing the wing with a nail.'],
        ['sails','Reserve the empty seats','Both travelers booked window seats, a month apart.']
      ],'Prove who gave Fen the bird.',23,'Gran is a stage magician. Fen volunteered to disappear at the matinee. She missed the part where she was supposed to come back.'],
      ['A spectacular return', 'Gran’s trick needs a blackout, a clock chime and a clear stage. A freight exchange is due at exactly the same moment.', [
        ['pairs','Set the platform sightlines','Only the rear platform has a view of the trapdoor.'],
        ['leap','Ride the mail chute','A red sack arrives a minute before the chime.'],
        ['totals','Balance the footlight circuits','The footlights go out on a double tap.'],
        ['drift','Coast down the porter’s ramp','The porter’s route leaves the rear platform clear during the chime.']
      ],'Find a place with a view of the trick that will be empty at the chime.',14,'Gran counts to three. The hat coughs. Fen has learned the trick and makes her grandmother disappear first.']
    ],
    choices: [['Give Fen top billing','The posters show two hats. Neither magician appears in the photograph.'],['Turn the cabin into a library','Every book has a door in the final illustration. One actually opens.']]
  },
  hollow: {
    title: 'A wake for the living', home: 'Meet Ivy in the Great Hall before climbing the tower.',
    cases: [
      ['Tomorrow’s funeral', 'Aunt Sybil is furious. She just received an invitation to her own funeral. They have spelled her name wrong.', [
        ['press','Align the mourning press','Every invitation spells the guest of honor SYBILL.'],
        ['towers','Sort the memorial plaques','A family portrait is missing a brass plate.'],
        ['trail','Follow the black ribbons','The ribbons lead to the old servants’ stairs.'],
        ['scraps','Restore the doll label','The maker named a porcelain double of Aunt Sybil “Sybill”, with two Ls.']
      ],'Prove the invitations refer to a doll.',14,'A doll in a little black dress has left a little black dress behind. No sign of the doll.'],
      ['The mirror keeps a guest', 'There is someone at the dollhouse window, visible only in the dressing mirror. When Ivy turns around it is gone.', [
        ['pairs','Light the glass corridor','The reflected window glows when the wardrobe lamp is on.'],
        ['dial','Wind the portrait clock','The hands are set to half past yesterday.'],
        ['pipes','Follow the lamp cable','The wardrobe lamp is wired inside a second dollhouse behind the mirror.'],
        ['cargo','Clear the linen cupboard','The original house has never had a back wall.']
      ],'Link the light in the reflection to a hidden building.',13,'Two dollhouses share the same mirror. Every night their tenants swap places. Tonight one refused.'],
      ['An argument in wax', 'A wax cylinder has a tiny voice on it. “If she buries me I’ll never turn sixty.” The doll has been six for fifty-three years.', [
        ['pour','Cast the record in wax','A second voice says “We bury the old costume every birthday.”'],
        ['sails','Seat the birthday guests','The invitations place the dolls at the head table.'],
        ['totals','Carry over the candles','Sixty candles arrive. A spare is shaped like a frog.'],
        ['weave','Read the dress pattern','A pocket in the dress contains a burial permit for CLOTHING ONLY.']
      ],'Reassure Sybill about what goes into the ground.',14,'Her birthday is tomorrow. She would like to grow old, acquire spectacles and have a proper opinion about soup.'],
      ['The right to grow old', 'The portrait painter insists dolls never change. Sybill asks you to check the oldest portraits with the lights off.', [
        ['drift','Slide the gallery mirrors','A moonbeam lands on a canvas dated 1890.'],
        ['lamps','Expose the underpainting','A portrait of a silver-haired doll is painted over a younger version with the same chipped ear.'],
        ['bridge','Ferry the restoration team','The artist’s note says “Sitter requested my first grey hair today.”'],
        ['leap','Trace the family tree','The painter appears in both branches of the family.']
      ],'Find a changed face and proof that the sitter asked for it.',23,'The painter takes out a second brush. Sybill orders one magnificent grey streak and the expensive glasses.']
    ],
    choices: [['Give the doll a proper wake','Sybill delivers her own eulogy. The soup gets a very bad review.'],['Stage a birthday instead','The portrait ages a year every birthday, even if nobody remembers to paint it.']]
  },
  volt: {
    title: 'The league of ordinary heroes', home: 'Bring the report to the Warden’s case board.',
    cases: [
      ['The invisible save', 'Every camera saw a cape catch the falling tram. A bus driver insists the tram had already stopped.', [
        ['trail','Rebuild the tram route','The speed strip hits zero at the third bridge.'],
        ['towers','Reopen the skyline cameras','The cape lands on the fourth bridge, after the zero reading.'],
        ['press','Print the race bibs','Three different heroes signed up under the same number.'],
        ['bridge','Get the fans home','The driver catches the last bus in the rain.']
      ],'Which records put the stop before the hero’s entrance?',12,'Somebody else stopped the tram. The driver remembers a yellow glove through the window.'],
      ['Yellow gloves', 'The hero agency sells a pair for ninety coins. The city laundry throws away a hundred pairs a day.', [
        ['pairs','Dispatch the laundry vans','A van was parked under the third bridge.'],
        ['cargo','Unload the wash bins','A yellow glove is stained with brake grease and stamped CITY 6.'],
        ['dial','Unlock the duty roster','The only person issued CITY 6 was a crossing guard named Dot.'],
        ['lamps','Search the footbridge','A single gold sequin is caught in the rail.']
      ],'Match the grease-stained glove to its owner.',23,'Dot says she waved her flag. “The person who stopped the tram was three blocks away.”'],
      ['A city-sized machine', 'Dot marks a route across a folded napkin. An open umbrella here, a whistle there, a dropped bag of oranges at the end.', [
        ['pipes','Reconnect the call tubes','A whistle beside Dot travels straight to the fruit stall.'],
        ['weave','Read the napkin folds','There is a jam stain in the shape of the mayor.'],
        ['drift','Follow a rolling orange','The nearest fruit rolls into a grate, far from the brake.'],
        ['totals','Test the market scales','One full sack on the fruit scale pulls the emergency brake cable.']
      ],'How could a whistle at the bridge trigger a brake three blocks away?',14,'Dot warned the grocer and the grocer dropped the sack. The cape wants to buy the story. The grocer wants his oranges back.'],
      ['The credit roll', 'The award podium has room for one hero. The rules on the back of the ticket are printed in lemon juice.', [
        ['scraps','Warm the rule sheet','Rule 8 allows the winners to nominate a whole city service.'],
        ['sails','Seat the witnesses','Everyone agrees the cape looked beautiful.'],
        ['leap','Follow the red uniforms','Dot and the grocer both wear red on Thursdays.'],
        ['pour','Mix the archive developer','Dot and the grocer are both volunteers in the Night Watch.']
      ],'Find a rule and an organization that let them share the honor.',14,'The officials have to read out the names of all 613 volunteers. The cape gets a folding chair.']
    ],
    choices: [['Turn the prize into a public alarm','Every fruit stall gets an emergency bell. Oranges are safe again.'],['Start a volunteer academy','Dot teaches traffic. The grocer teaches catching. The cape teaches landings.']]
  },
  colossus: {
    title: 'The village in the footprint', home: 'Return to Kelavo’s Drum with the village charter.',
    cases: [
      ['Smaller than a sandal', 'A cartographer insists the Warden stepped on a town yesterday. Kip says the town opened this morning.', [
        ['sails','Survey the rooftops','All twenty roofs fit inside a single heel mark.'],
        ['weave','Read the clay impression','A shell dated yesterday lies under the print, pressed flat.'],
        ['towers','Sight the heel ridge','The ridges of the print continue under the new foundations.'],
        ['cargo','Move the market stalls','Each merchant brought a little folding table.']
      ],'Prove the order of events using a dated object and the foundations.',23,'The town follows the giant. Every new footprint provides shelter from the wind.'],
      ['A landlord with a shovel', 'A clerk has been selling permanent addresses in the footprints. The next high tide will erase every one.', [
        ['pour','Fill a model bay','High water covers the entire heel mark.'],
        ['trail','Pace the boundary','There are sixteen paces from the market to the gate.'],
        ['scraps','Reprint the lease','The clerk guarantees a dry cellar through every tide.'],
        ['bridge','Cross the heel fissure','The tenants have a portable bakery.']
      ],'Show that a specific promise in the lease is impossible.',13,'The clerk gives back the rent, mostly in small change. A baker offers you an address that travels.'],
      ['The loaf that knows north', 'Cut the village bread in half and the seeds spiral toward the sea. The baker says the recipe was written for giants.', [
        ['pipes','Run water under the mill','The mill turns in both directions.'],
        ['lamps','Inspect the oven stones','The oven floor is a compass rose with a narrow groove pointing to the harbor.'],
        ['drift','Float the seed husks','The husks drift with the current, even inland.'],
        ['press','Restore the baking stencil','The stencil locks into the groove. Its seed holes form an arrow.']
      ],'Which two objects put the same direction in every loaf?',24,'A village map baked into bread can leave with its owner. The baker is short one giant delivery address.'],
      ['Room for a thousand', 'An old drawing shows a neighborhood riding on the Warden. Kip wants to ring the bell and ask permission first.', [
        ['pairs','Pair the shoulder terraces','A flat sheltered saddle is wide enough for all twenty roofs.'],
        ['dial','Translate the giant’s answer','Two low notes mean “yes, on my shoulder.”'],
        ['totals','Mark the orchard rows','The orchard lies beyond the reach of the high tide.'],
        ['leap','Pack the public fountain','The fountain folds into a surprisingly small box.']
      ],'Check both permission and space for a move onto the giant.',12,'The Warden lowers a hand. The baker holds out an entire street on a tray.']
    ],
    choices: [['Ride on the shoulder','The village wakes to a new view every day. The first law bans tickling.'],['Settle above the high tide','Every morning the Warden makes one fresh footprint for the traveling market.']]
  },
  tangle: {
    title: 'The Tuesday that wrote back', home: 'Speak to Ottilie in her clock shop.',
    cases: [
      ['A missing birthday', 'An envelope addressed to you arrives in your own handwriting. Inside is a birthday card for a day this town never had.', [
        ['dial','Wind the date wheel','The wheel goes directly from Monday the 6th to Wednesday the 8th.'],
        ['scraps','Recover the envelope stamp','The postmark says Tuesday the 7th, ACCEPTED IN PERSON.'],
        ['towers','Sort the clock faces','Every minute hand is two teeth short.'],
        ['trail','Trace the parade','The band marched for an hour and a half.']
      ],'Prove someone was here on a date the calendar skipped.',12,'On the back you have written “I am still in Tuesday. Send a sandwich.”'],
      ['Lunch at both ends', 'A baker wants you to explain why a sandwich he hasn’t made yet is sitting on his counter with a bite out of it.', [
        ['leap','Cross the minute hand','The minute hand has a door at each end.'],
        ['weave','Read the wrapper pattern','The paper carries an ink stamp that the baker carved this morning.'],
        ['drift','Send a crumb upstream','Anything dropped down the delivery slot comes out the previous evening.'],
        ['totals','Calibrate the kitchen clock','The counter photograph is from last night. The new ink stamp is already on the sandwich.']
      ],'Demonstrate which route put tomorrow’s lunch in last night’s photograph.',34,'One slot runs backward by a day. You send two sandwiches. Only the crusts return.'],
      ['A witness at both doors', 'The clock shop has two doormen. Each claims to be the other one at a different age. Both are missing the same front tooth.', [
        ['lamps','Light the portrait cases','A portrait shows a child with a gap between his teeth.'],
        ['cargo','Clear the hat check','The older doorman carries a hat with a mended blue lining.'],
        ['pairs','Assign the time booths','One booth ages a traveler sixty years in one step.'],
        ['bridge','Escort the two doormen','The younger doorman mends a blue lining, enters that booth and emerges grey-haired in the same hat.']
      ],'Find the older man’s possession and follow it through the booth.',24,'The older doorman remembers letting you in tomorrow. He gives you the key you will lend him.'],
      ['An unsigned apology', 'On Tuesday the whole town rehearsed apologizing for things that had not happened yet. A girl named Tilly signed the register twice.', [
        ['pipes','Reconnect the speaking clock','One voice at both signing desks asks for the same dance.'],
        ['sails','Arrange the birthday tables','The two signatures list the same birthday exactly sixty years apart in age.'],
        ['press','Overlay the signatures','Both signatures share a single continuous ink stroke across the fold.'],
        ['pour','Fill the punch bowls','The dance is a waltz for three.']
      ],'Link the age gap to a signature that never left the paper.',23,'The girl grew up between the first half of her name and the second. She left Tuesday open so the next person could finish their letter.']
    ],
    choices: [['Return Tuesday to the calendar','For one year every Tuesday has two lunches. The baker has been expecting you.'],['Keep it as a day between days','Post a letter without a stamp and the clock will wait until you finish it.']]
  },
  crown: {
    title: 'Six red lights', home: 'Take the Crown Lift to the Storm Deck.',
    cases: [
      ['The wreck without a name', 'Six red lamps call every boat to a wreck. The harbor master has a list of ships but no name for the one in trouble.', [
        ['lamps','Check the signal lanterns','The six beams originate high above the water on the winch deck.'],
        ['drift','Ride the lookout balloon','The storm is moving inland.'],
        ['bridge','Bring the skippers across','Every vessel in the register answers. All eight hulls are intact.'],
        ['towers','Read the mast heights','The shortest mast belongs to the hospital launch.']
      ],'Locate the signal and prove no registered boat sent it from a wreck.',13,'The fortress is broadcasting a distress call to itself. Someone has laid out eight empty cradles below it.'],
      ['A coat on the rail', 'An empty yellow coat is tied to the hospital launch. Its whistle keeps blowing twice. Pearl says a nurse is on duty tonight.', [
        ['trail','Follow the deck prints','Bare feet cross the hospital deck toward the covered stretcher.'],
        ['pipes','Patch the speaking tubes','A nurse answers from the cabin. She has a patient who cannot climb.'],
        ['totals','Test the ballast','The launch is heavy enough to pull a hook sideways.'],
        ['scraps','Read the whistle book','Two whistles mean PEOPLE STILL ABOARD. Do not raise the hook.']
      ],'Find two independent warnings against lifting the launch.',24,'The coat tugs twice more. It is tied to a fishing line running up to the brig. Somebody on board is trying to help.'],
      ['A convenient extra ton', 'The hoist is rated for eight. The closer you look, the more the eight looks like a snowman.', [
        ['press','Take a brass rubbing','Under the paint the manufacturer stamped a seven.'],
        ['cargo','Free the spare cradle','An eighth cradle has been bolted to the original seven.'],
        ['leap','Move the riggers to safety','Three riggers heard a loud crack. Nobody saw where it came from.'],
        ['weave','Inspect the sailcloth','The canvas is good for another five years.']
      ],'Compare the original limit to the number of cradles fitted today.',12,'One too many. The load is bending the keel. A red lamp swings low enough to read the name inside its hood.'],
      ['A question for a dockhand', 'PIM TUMBLE. The lamp is older than the ship. The glass has a small chip in the shape of a star.', [
        ['dial','Tune the storm recorder','The day after the Great Squall, a dockhand signed out lamp 19 at dawn.'],
        ['pairs','Identify the glass chip','The lamp with the star-shaped chip carries serial number 19.'],
        ['sails','Position the search boats','The search boats followed a widening spiral.'],
        ['pour','Balance the lamp oil','“Number nineteen, star chip, issued every morning for a year to P. Tumble for the Kestrel search.”']
      ],'Identify this exact lamp and prove how long Pim used it.',24,'All this time Vex has been signaling with the lamp somebody carried out to find her.']
    ],
    choices: [['Put the lamp beside the wheel','A search light will burn through the next storm. Pearl takes the first watch.'],['Give the lamp back to Pim','Pim trims the wick. The glass still casts a star on the ceiling.']]
  }
}

// Messages arrive at natural breaks in each island's story. The player can
// investigate ahead of the messenger, or leave a message waiting in Leads.
export const voyageMail:Record<string, [string, string][]> = {
  cove:[
    ['cove_met_quayle','Nell · Has anyone seen our street?'],
    ['cove_caught','Nell · There’s a second lighthouse out there.'],
    ['cove_school_run','Nell · Somebody painted over the sea!'],
    ['cove_hoisted','Nell · Our new captain is paid in biscuits.'],
  ],
  moss:[
    ['moss_hook','Zip · Can you hear frogs under the floor?'],
    ['moss_met_wick','Zip · Somebody set a table for a hundred.'],
    ['moss_census','Zip · The thief came back for one more cup.'],
    ['moss_rite','Zip · We’ve got time for one last song.'],
  ],
  frost:[
    ['frost_met_prof','Minna · The mountain just barked at me.'],
    ['frost_ledger','Minna · My parcel has a cold.'],
    ['frost_relay','Minna · Who delivers to Cloud Nine?'],
    ['frost_ws_met','Minna · I want to appeal a very old exam.'],
  ],
  comet:[
    ['comet_departed','The chef · Who ordered soup for Seat Zero?'],
    ['comet_saw_cradle','Fen · My cloud has a seam in it.'],
    ['comet_boarders_done','Fen · Someone has the other half of my bird.'],
    ['comet_morse_done','Fen · Watch the hat at the next chime.'],
  ],
  hollow:[
    ['hollow_met_ivy','Ivy · Aunt Sybil got invited to her own funeral.'],
    ['hollow_casebook','Ivy · Do mirrors usually have tenants?'],
    ['hollow_exposed','Ivy · Listen to this little voice in the wax.'],
    ['hollow_play','Ivy · Sybill wants to grow old. Can we help?'],
  ],
  volt:[
    ['volt_speech','Dot · Watch the tram before the cape arrives.'],
    ['volt_bell','Dot · Someone left a yellow glove on the rail.'],
    ['volt_twist','Dot · Follow the oranges. I mean it.'],
    ['volt_press_done','Dot · Bring a lemon to the awards.'],
  ],
  colossus:[
    ['colo_kip_free','Kip · A village just opened in a footprint!'],
    ['colo_oracle_awake','Kip · They’re selling cellars below sea level.'],
    ['colo_twist','Kip · This loaf of bread points north.'],
    ['colo_trials_open','Kip · How many roofs can one shoulder hold?'],
  ],
  tangle:[
    ['tangle_bell','A letter from you · I’m trapped in Tuesday.'],
    ['tangle_hopped','The baker · Who ate tomorrow’s sandwich?'],
    ['tangle_twist','Ottilie · Both doormen lost the same tooth.'],
    ['tangle_post_choice','Tilly · Please let me finish writing my name.'],
  ],
  crown:[
    ['crown_met_wren','Wren · Name one boat that called for help.'],
    ['crown_boarded','Wren · A yellow coat is whistling at us.'],
    ['crown_atrium_met','Wren · Check the paint on that eight.'],
    ['crown_bb_free','Pim · Look for a little chip shaped like a star.'],
  ],
}

export interface VoyageProgress {
  signal?: boolean
  read?: boolean
  chapter: number
  solved: number[]
  moves: number[][]
  ending?: number
  called?: boolean
}
export function voyageStart():VoyageProgress {
  return {chapter:0,solved:[],moves:[[],[],[],[]]}
}
export function voyageProof(id:string, state:VoyageProgress, pair:number[]) {
  const chapter=voyageBooks[id].cases[state.chapter]
  return Boolean(chapter && [0,1,2,3].every(i=>state.solved.includes(i)) &&
    pair.length===2 && pair[0]!==pair[1] && pair.every(i=>state.solved.includes(i)) &&
    Number(pair.map(i=>i+1).sort().join(''))===chapter[4])
}
export function voyageNext(id:string,state:VoyageProgress,pair:number[]){
  if(!voyageProof(id,state,pair))return state
  return {...voyageStart(),chapter:state.chapter+1,called:state.called}
}
