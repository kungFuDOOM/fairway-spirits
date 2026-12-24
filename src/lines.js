// Dialogue. Spirit = the Course, ren = AI golfer, hana / daichi = player golfers.
// The golfers a player can pick. Cosmetic only: both swing with identical physics.
export const HEROES = ['hana', 'daichi'];
export const CAST = {
  hana: { name: 'Hana Kazemori', short: 'Hana', tag: 'Light feet, loud heart', drive: 'SPIRIT DRIVE', col: '#ff4f8b', bio: 'Hana Kazemori takes on the Course.' },
  daichi: { name: 'Daichi Homura', short: 'Daichi', tag: 'Big swing, good manners', drive: 'QUAKE DRIVE', col: '#f0622a', talks: 1, bio: "Daichi Homura takes on the Course. A groundskeeper's son, he greets the turf before he hits it." },
};
export const LINES = {
  spirit: {
    greet: { sakura: ['Welcome. Mind the grass. It minds you.'], storm: ['The sea is hungry today.'], neon: ['New shrine, same old grudge.'], maple: ['Every leaf here fell on purpose.', 'Mind the gap. It minds you back.'], marsh: ['Follow the lights. Some of them are honest.', 'The toad is watching. The toad is always watching.'], frost: ['Hush. You will wake the ice.', 'Cold hands? What a shame.'], dune: ['That fairway? Are you sure it is there?', 'I have more sand than you have patience.'], ember: ['Careful. I am in a mood.', 'Lost balls here do not come back. They melt.'], crown: ['No more masks, little golfer. Play ME.', 'You climbed all this way to fall.'],
      koi: ['Swim up, little fish. I dare you.', 'The falls make dragons. Mostly they make wet golf balls.'], raijin: ['One drum for every shot you will lose.', 'Do hold that metal stick up high.'], coral: ['Mind the pressure. I mean mine.', 'The clams are laughing. Listen.'], clock: ['Tick. Tock. Shank.', 'I had your slice scheduled for noon.'], castle: ['Kneel, or at least bend your knees.', 'My guards have seen your swing. They wept.'], glow: ['Shh. The mushrooms are gossiping about you.', 'Follow the glow. It is probably fine.'], bone: ['He was a great golfer too. Look at him now.', 'Everything here was someone\'s second shot.'], eclipse: ['I turned off the sun. Can you still putt?', 'Which sky are you aiming at?'], root: ['This is where I began. This is where you stop.', 'Eighteen masks, little golfer. This is my face.'] },
    gale: ['Lean on this!', 'The wind changed its mind.', 'Breathe in. My turn.'], bunker: ['Bloom, little desert!', 'Sand. You looked thirsty.', 'I grew you a gift.'], warp: ['Was it always that steep?', 'The green is a wave. Ride it.', 'Oops. I shrugged.'], growth: ['Trees grow fast when I am cross.', 'Too open. Let me decorate.'], tempest: ['Rain! Beautiful rain!', 'Drown your nerve!'],
    good: ['Hmph. Lucky blade of grass.', 'You read me well.', 'Do not get comfortable.'], bad: ['I felt that. It was delicious.', 'The course remembers.', 'Down you go.'], countered: ['You pushed BACK?', 'Rude!'], lose: ['Fine. Take your little flag.'], win: ['The turf always wins.'],
  },
  ren: {
    think: ['Let me read this one...', 'Wind, slope, nerve.', 'Quiet. I am listening to the grass.'], driver: ['Full send.', 'Down the middle.'], iron: ['Smooth and high.', 'Pin hunting.'], wedge: ['Soft hands.', 'Drop and stop.'], putter: ['Straight in the heart.', 'Just roll it.'],
    replan: ['Hm! Change of plan.', 'Saw that. New line.', 'Not falling for it.'], gale: ['The flag just flipped!', 'What is with this wind?!'], bunker: ['That was NOT there before!', 'Did the ground just open?!'], warp: ['Is the green... moving?!', 'Hey! HEY!'], growth: ['Trees?! Since when?!', 'It is growing at me!'], tempest: ['Now it rains. Of course.', 'My grip is slipping...'],
    good: ['Clean!', 'That is the one.', 'Felt perfect.'], bad: ['No no no...', 'Ugh. Come on.', 'This place hates me.'], low: ['Breathe. Just breathe...', 'Is the course laughing?'], cup: ["LET'S GO!", 'Read it ALL the way!'], par: ['Par. I will take it.'], over: ['We never speak of this.'], broke: ['I... need to sit down.'],
  },
  hana: { perfect: ['Nailed it!'], good: ['Yes! Go go go!'], bad: ['Eek!', 'Sorry, ball!'], spirit: ['With everything I have!'], counter: ['Not today!'], cup: ['In the hole!', 'Did you SEE that?!'], par: ['Steady does it!', 'Par feels good!'], over: ['Still counts!', 'Next one. Promise.'],
    calls: { perfect: 'PERFECT!', pure: 'PURE!', good: 'NICE SHOT!', roll: 'GOOD ROLL' },
    hole: { under: (q) => `"${q}" Shibahime is sulking.`, par: () => 'An honest fight with the ground.', over: (q) => `Shibahime: "${q}"` },
    round: { under: 'You played against the golf course, and the golf course blinked.', even: 'The Course respects you. Slightly.', over: 'The Course would love a rematch.' },
  },
  daichi: {
    greet: { sakura: ['Good morning, turf! Pardon my spikes.'], storm: ['Big wind! Good. I brought big shoulders.'], neon: ['Even the grass glows! Beautiful!'], maple: ['Look at those maples! Who rakes all this?'], marsh: ['Evening, toad! Lovely pond you keep!'], frost: ['Brr! Grass under a blanket. Sleep well!'], dune: ['That is the biggest bunker I ever saw!'], ember: ['Hot ground! Warm feet, cool head!'], crown: ['Dad, I am mowing the SKY! Well. Golfing it.'],
      koi: ['Good climbing, dragon fish! Room for one more?'], raijin: ['Nice drums, sir! Can you do a waltz?'], coral: ['Grass! Under the SEA! Who waters it?!'], clock: ['I oiled my knees for this one!'], castle: ['Permission to replace my divots, my lord!'], glow: ['Hello, big deer! Your lawn is glowing!'], bone: ['Rest easy, old dragon. I will putt quietly.'], eclipse: ['Who turned the lights off? I like it!'], root: ['Biggest tree in the world. Dad is going to cry.'] },
    perfect: ['HA! Right in the bones!', 'Dad would frame that one.', 'Felt that in my boots!'], good: ['Go on, big fella!', 'That will do nicely!', 'Fly, you little rock!'], bad: ['Sorry, grass! My fault!', 'Oof. All elbow.', 'I will fix that divot!'],
    gale: ['Whoa! Hold on to your hats!', 'That breeze has muscles!'], bunker: ['Hey! I just raked there!', 'Who ordered a beach?!'], warp: ['The floor is moving! Politely stop!', 'Greens should sit STILL!'], growth: ['I am NOT mowing that!', 'That tree was not on the map!'], tempest: ['Good for the roots. Bad for me!', 'Rain? I work in rain!'],
    spirit: ['Stand back! Heavy lifting!', 'Shake the ground, not the hands!'], counter: ['I do not budge!', 'Heels in. Not today!'], cup: ['BOOM! STRAIGHT TO THE CUP!', 'FEEL THE EARTH ROAR!'], par: ['Par! Solid as bedrock!', 'HA! Held my ground!'], over: ['The hole moved. I saw it.', 'I will mow in apology.'], land: ['Lovely spot. Thank you, turf!', 'See? We can be friends!'], miss: ['Fair play, Course. Fair play.', 'Okay. Deep breath. Bigger smile.'],
    calls: { perfect: 'ROCK SOLID!', pure: 'TRUE ROLL!', good: 'BIG HIT!', roll: 'STEADY ROLL' },
    hole: { under: (q) => `"${q}" Daichi bows to the green anyway.`, par: () => 'Daichi and the ground shake on it.', over: (q) => `Shibahime: "${q}" Daichi laughs and fixes a divot.` },
    round: { under: 'Daichi beat the golf course, then thanked every hole by name.', even: 'The Course offers a nod. Daichi offers to mow.', over: 'Daichi is already asking the Course for a rematch.' },
  },
};
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
