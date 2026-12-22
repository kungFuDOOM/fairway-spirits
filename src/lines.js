// Dialogue. Spirit = the Course, ren = AI golfer, hana = player golfer.
export const LINES = {
  spirit: {
    greet: { sakura: ['Welcome. Mind the grass. It minds you.'], storm: ['The sea is hungry today.'], neon: ['New shrine, same old grudge.'] },
    gale: ['Lean on this!', 'The wind changed its mind.', 'Breathe in. My turn.'], bunker: ['Bloom, little desert!', 'Sand. You looked thirsty.', 'I grew you a gift.'], warp: ['Was it always that steep?', 'The green is a wave. Ride it.', 'Oops. I shrugged.'], growth: ['Trees grow fast when I am cross.', 'Too open. Let me decorate.'], tempest: ['Rain! Beautiful rain!', 'Drown your nerve!'],
    good: ['Hmph. Lucky blade of grass.', 'You read me well.', 'Do not get comfortable.'], bad: ['I felt that. It was delicious.', 'The course remembers.', 'Down you go.'], countered: ['You pushed BACK?', 'Rude!'], lose: ['Fine. Take your little flag.'], win: ['The turf always wins.'],
  },
  ren: {
    think: ['Let me read this one...', 'Wind, slope, nerve.', 'Quiet. I am listening to the grass.'], driver: ['Full send.', 'Down the middle.'], iron: ['Smooth and high.', 'Pin hunting.'], wedge: ['Soft hands.', 'Drop and stop.'], putter: ['Straight in the heart.', 'Just roll it.'],
    replan: ['Hm! Change of plan.', 'Saw that. New line.', 'Not falling for it.'], gale: ['The flag just flipped!', 'What is with this wind?!'], bunker: ['That was NOT there before!', 'Did the ground just open?!'], warp: ['Is the green... moving?!', 'Hey! HEY!'], growth: ['Trees?! Since when?!', 'It is growing at me!'], tempest: ['Now it rains. Of course.', 'My grip is slipping...'],
    good: ['Clean!', 'That is the one.', 'Felt perfect.'], bad: ['No no no...', 'Ugh. Come on.', 'This place hates me.'], low: ['Breathe. Just breathe...', 'Is the course laughing?'], cup: ['Let us go!', 'Read it all the way.'], broke: ['I... need to sit down.'],
  },
  hana: { perfect: ['Nailed it!'], good: ['Yes! Go go go!'], bad: ['Eek!', 'Sorry, ball!'], spirit: ['With everything I have!'], counter: ['Not today!'], cup: ['In the hole!'] },
};
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
