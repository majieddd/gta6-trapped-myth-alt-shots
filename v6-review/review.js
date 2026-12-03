// V6 review notes, from the Dec 3 review call. Times point into that recording.
// Each note: n, tab, scene, who, title, change, ref, t (time ranges), said (quotes), and optional ai, wait, check.
const NOTES = [
  // Overall
  { n: 1, tab: 'overall', scene: 'Whole cut', who: 'Myth counter', title: 'Rebuild the myth counter on the T5G Easter egg graphic',
    change: 'Model the counter on the graphic in T5G\'s "30 Easter Eggs in GTA 6" video (the crab one), with two changes: a square instead of a circle, and the counter shows the name of the myth. The pink background stays off.',
    ref: 'Throughout V6, on every myth', t: [['4:11', '5:36']],
    said: ['Instead of a circle, it\'s a square. And then it says what the myth is. I think that would be a lot more interesting.'] },
  { n: 2, tab: 'overall', scene: 'Whole cut', who: 'Myth counter', title: 'Shrink the counter and run the timer around its edge',
    change: 'Make the counter smaller, like the resized version from the earlier cut, with the timer running around its outline.',
    ref: 'Throughout V6, on every myth', t: [['5:38', '6:26']],
    said: ['Smaller, yes. And it would potentially go up there, and then the timer goes around it.'] },
  { n: 3, tab: 'overall', scene: 'Whole cut', who: 'Myth counter', title: 'Put the counter bottom left, with room to breathe',
    change: 'Keep the counter out of the top left corner and give it some breathing room. After trying it live, bottom left is the spot. The old graphic underneath it can go.',
    ref: 'Throughout V6', t: [['6:27', '6:36'], ['7:30', '8:13']],
    said: ['My recommendation is don\'t put it on the top left corner. I would give it a little bit of breathing space.', 'I honestly like it there. I think right there is going to be the best.'] },
  { n: 4, tab: 'overall', scene: 'Whole cut', who: 'Reaction cam', title: 'Put the reaction cam on the right',
    change: 'Our face cam goes bottom right, because the top left has to stay clear for the health bars and wanted stars. On the call he asked to see both layouts (myth left with cam right, and flipped), then settled on this one (note 5).',
    ref: 'Throughout V6', t: [['8:13', '9:51']],
    said: ['Maybe bottom right. Top left, we need to see the stars.', 'And then how it would look if we flipped it, to where the myth is on the right and the cam reaction is on the left.'] },
  { n: 5, tab: 'overall', scene: 'Whole cut', who: 'Layout', title: 'Use this layout as the template for every myth',
    change: 'Myth counter bottom left, reaction cam on the right and a little smaller. This is the template for the whole video.',
    ref: 'Throughout V6', t: [['10:30', '10:57'], ['12:16', '12:30']],
    said: ['That could low key just be a template, right? Myth counter on the bottom left and then reaction cam on the right, except we can make it a little bit smaller.'] },
  { n: 6, tab: 'overall', scene: 'Whole cut', who: 'Layout', title: 'Keep the myth graphic on screen the whole time',
    change: 'The myth graphic and counter stay on screen for the whole myth, a tiny bit smaller. The face cam is the one that gives way: when it blocks the shot, move it, cut it, or zoom into the shot so it never pulls focus.',
    ref: 'Throughout V6', t: [['11:55', '12:16'], ['14:00', '14:44']],
    said: ['The myth graphic always needs to be on the screen, along with the counter.', 'Our face reactions, if it\'s ruining the shot, just move it out. You can either zoom into the shot or cut out our face.'] },
  { n: 7, tab: 'overall', scene: 'Whole cut', who: 'Myth counter', title: 'End the timer on the verdict',
    change: 'The outline timer runs down like in the T5G video and finishes when the myth is busted or confirmed.',
    ref: 'Throughout V6, on every myth', t: [['12:30', '13:00']],
    said: ['The timer should end when it gets busted or confirmed, right?'] },
  { n: 8, tab: 'overall', scene: 'Whole cut', who: 'Myth counter', title: 'Give the first myth the counter too',
    change: 'The first myth scene gets the counter like every other myth.',
    ref: 'First myth: sharks', t: [['13:00', '13:12']],
    said: ['And then the first scene should have it as well.'] },
  { n: 9, tab: 'overall', scene: 'Whole cut', who: 'Myth counter', title: 'Leave the counter over the minimap',
    change: 'The counter sitting over GTA\'s minimap in the bottom left is fine. The minimap is normally there anyway and nobody watches gameplay for it.',
    ref: 'Throughout V6', t: [['13:14', '14:00']],
    said: ['GTA already has that map graphic there anyway. No one\'s watching GTA 6 gameplay looking at the map graphic.'] },
  { n: 10, tab: 'overall', scene: 'Whole cut', who: 'Section graphic', title: 'Never let a section graphic play silent',
    change: 'The "44 myths" section graphic should never play over dead air. Put the "myth busted" sting on the line before it, then cut to the graphic on the verdict line. Note 21 is the shark example.',
    ref: 'Every cut to the section graphic', t: [['13:05', '13:15'], ['17:22', '17:39']],
    said: ['I don\'t like it when it cuts to a segmentation graphic and that\'s silent.'] },
  { n: 11, tab: 'overall', scene: 'Whole cut', who: 'Sound', title: 'Fill dead air with a short laugh track',
    change: 'For later cuts: a one-second laugh track is another way to fill a gap with no audio. The laugh track folder from the old videos is available.',
    ref: 'Later cuts', t: [['18:19', '19:15']],
    said: ['If you don\'t want dead space, we add a laugh track for like one second, so that way it doesn\'t sound silent.'] },
  { n: 12, tab: 'overall', scene: 'Whole cut', who: 'Watermarks', title: 'Clear every watermark',
    change: 'No watermarks anywhere in the video, including any B-roll pulled from YouTube.',
    ref: 'Throughout V6, B-roll included', t: [['26:44', '26:51']],
    said: ['You also got my note, making sure that there\'s no watermarks throughout the video, right?'] },

  // Intro
  { n: 13, tab: 'intro', scene: 'Intro', who: 'Opening line', title: 'Start the myth footage on the word "every"',
    change: 'Bring the first myth shot in sooner: the Red Hulk scene should already be on screen on the word "every" in "We\'re busting every myth in GTA 6". Keep the current order of the shots.',
    ref: 'Intro, "We\'re busting every myth in GTA 6"', t: [['0:41', '1:57'], ['2:26', '2:30']],
    said: ['On the word every, it should already start showing a shot.', 'We just start the Red Hulk scene on the word every.'] },
  { n: 14, tab: 'intro', scene: 'Intro', who: 'Coming-up shots', title: 'Drop the "coming up" text',
    change: 'The coming-up shot of the Hulk squeezing stays where it is, but no "coming up" words on any coming-up shot. It should play like real gameplay, with the health and stamina bars top left and the wanted stars top right.',
    ref: 'Intro, coming-up shots', t: [['2:00', '2:26']],
    said: ['I don\'t want any words coming up on any coming-up shots, so it still feels more GTA. So it feels like it\'s actually part of the gameplay.'] },
  { n: 15, tab: 'intro', scene: 'Intro', who: 'First shot', title: 'Open on the explosion and shooting shot',
    change: 'Replace the current opening shot with the explosion and shooting shot.',
    ref: 'Intro, first shot', t: [['2:26', '2:37']],
    said: ['And we replace the beginning shot with the explosion shooting shot instead.'] },
  { n: 16, tab: 'intro', scene: 'Intro', who: 'Portal', title: 'Show more of the portal',
    change: 'Let the portal shot run a little longer so more of the portal is visible. This repeats an earlier note.',
    ref: 'Intro, portal shot', t: [['2:37', '2:51']],
    said: ['I already told you to note for the portal shot, to show a little bit more of the portal.'] },
  { n: 17, tab: 'intro', scene: 'Intro', who: 'Possession', title: 'Bring back the original possession shot, with horns',
    change: 'Use the original shot of Jason from the previous version, keep the gameplay as it was, and just add horns to him. The current shot looks fake.',
    ref: 'Intro, possession shot', t: [['2:51', '3:26']], ai: true,
    said: ['If you just put horns on him, we keep the gameplay the same way it was. It just looks a little bit fake.'] },
  { n: 18, tab: 'intro', scene: 'Intro', who: 'Myth counter', title: 'No counter or timer in the intro',
    change: 'The intro teaser shots go without the myth counter and timer.',
    ref: 'Intro', t: [['14:44', '14:56']],
    said: ['And then obviously you would just remove the counter and the timer, right?'] },
  { n: 19, tab: 'intro', scene: 'Intro', who: 'UFO', title: 'Make the UFO shot a clear abduction',
    change: 'Make the UFO look like a real UFO and less white. Jason stays the same. The shot should read as a classic UFO abduction, clear and obvious. AI can do this.',
    ref: 'Intro, UFO shot', t: [['15:17', '15:59']], ai: true,
    said: ['It\'s the classic UFO and someone getting abducted, except way more clear and obvious. And I know AI is very capable of doing that.'] },
  { n: 20, tab: 'intro', scene: 'Intro', who: 'Mermaid', title: 'Keep the "+1 myth" off the mermaid',
    change: 'The "+1 myth" pop-up covers what we\'re looking at in the mermaid shot. Zoom the shot in or move the "+1" lower.',
    ref: 'Intro, mermaid shot', t: [['16:00', '16:25']],
    said: ['My only issue with the mermaid shot is the plus one myth. It kind of blocks what we\'re looking at.'] },

  // Scenes
  { n: 21, tab: 'scenes', scene: 'Sharks smell your blood', who: 'Alan', title: 'Put the sting on "still ignoring me"',
    change: 'Lay the "myth busted" sting under "and they are still ignoring me", then cut to the section graphic on "That\'s myth busted", so the graphic never sits in silence.',
    ref: 'Sharks myth, "and they are still ignoring me"', t: [['16:55', '18:15']],
    said: ['On the word ignoring me, we can already put the sting, which is like myth busted. And then when he says myth busted, that\'s when it can cut to the graphic. So there\'s no dead space in between.'] },
  { n: 22, tab: 'scenes', scene: 'Fall into water, no fall damage', who: 'Alex', title: 'Turn up the laugh track on the fall',
    change: 'Make the laugh track stronger and louder when Alex hits the water.',
    ref: 'Fall damage myth, the 10,000 foot fall', t: [['19:40', '19:52']],
    said: ['I would say to make that a stronger laugh track, a little bit louder when I fall.'] },
  { n: 23, tab: 'scenes', scene: 'Every NPC has a secret life', who: 'Shawn', title: 'Add the "few hours" voiceover',
    change: 'Use Alex\'s full voiceover line in place of the short check-back line, roughly: "Shawn\'s gonna be following them for a few hours, so we\'re gonna check back on this one later." There was a line before "check back later". The recording is on the website.',
    ref: 'NPC secret life, before "we\'ll check back on this one later"', t: [['21:28', '22:04'], ['23:22', '23:35']],
    said: ['We should include the line of me saying Shawn\'s gonna be following them for a few hours, so we\'re gonna check back on this one later.'] },
  { n: 24, tab: 'scenes', scene: 'Every NPC has a secret life', who: 'Shawn', title: 'Show Shawn picking who to follow',
    change: 'Bring back the establishing shot from the older cut where Shawn finds a group of people ("Okay, so I\'m gonna follow them", "Yo, what are they talking about?"), and let him follow them for two or three more seconds.',
    ref: 'NPC secret life, first segment', t: [['22:08', '23:20']],
    said: ['I want to show Shawn doing his full part. We need to show that establishing shot of him finding the people to follow.'] },
  { n: 25, tab: 'scenes', scene: 'Tame a wild animal', who: 'Tiger', title: 'Keep the tiger scene as it is',
    change: 'No change. The reactions land and the cut works as it is.',
    ref: 'Tame a wild animal', t: [['24:14', '25:42']],
    said: ['The way you have it is fine. I don\'t want to overcomplicate this thing for you. You did good.'] },
  { n: 26, tab: 'scenes', scene: 'Kill the Red Hulk', who: 'Tanner', title: 'Show who the Red Hulk is',
    change: 'As Tanner says the rumor, cut to close-up B-roll of the Red Hulk (search YouTube for "hugging Red Hulk GTA 6") so viewers know who he is. No watermark on it.',
    ref: '"There\'s a rumor you can kill the Red Hulk"', t: [['25:52', '26:44']],
    said: ['We would show that shot of the Red Hulk hugging, so you know who the Red Hulk is close up. And make sure there\'s no watermarks.'] },
  { n: 27, tab: 'scenes', scene: 'The Red Hulk crushes you', who: 'Tanner', title: 'Show Tanner saying the crush myth',
    change: 'Show Tanner on camera when he says "there\'s also a myth that if you pick up the Red Hulk...". The layout here is changing later anyway.',
    ref: '"There\'s also a myth that if you pick up the Red Hulk"', t: [['27:34', '28:09']],
    said: ['When we actually have the real performance, especially for an additional myth like this, it\'s weird that I don\'t see him saying that line.'] },
  { n: 28, tab: 'scenes', scene: 'Fly off the map in a jet', who: 'Alex', title: 'Cut the fly-off-the-map myth',
    change: 'Remove this myth. It was cut during the call: the replay goes from the jet straight to the dog on the jet ski. The mic audio is baked into this gameplay, so it can\'t be turned up cleanly.',
    ref: 'Between the jet and the dog on a jet ski', t: [['29:14', '29:37'], ['30:13', '30:43']],
    said: ['Let me think about that myth for a little bit.', 'I think that\'s fine, but we should take out this one here.'] },
  { n: 29, tab: 'scenes', scene: 'Stealing a jet gets you five stars', who: 'Alex', title: 'Swap in Alex\'s new jet voiceover',
    change: 'Alex will record and send a new voiceover of "Stealing a jet gets you five stars instantly."',
    ref: '"Stealing a jet gets you five stars instantly"', t: [['39:47', '40:25']],
    wait: { who: 'Alex', text: 'the re-recorded jet line' },
    said: ['For my scene of me stealing a jet in GTA 6, I\'m gonna voice that over too.'] },
  { n: 30, tab: 'scenes', scene: 'Feed bodies to alligators', who: 'Alex', title: 'Let the alligator scene play out',
    change: 'Use the original footage of the alligator running at the cop who is shooting at Alex and eating him, and let it play instead of cutting away. It had been cut because Alex\'s inventory was open; keep it anyway.',
    ref: 'Alligator myth, before he eats the cop', t: [['31:18', '33:43']],
    said: ['Just let that scene play out instead of it cutting, you know what I mean?'] },
  { n: 31, tab: 'scenes', scene: 'Sacrifice humans to summon the devil', who: 'Alex and Tanner', title: 'Add the ending where Alex burns the demon',
    change: 'Before Tanner\'s scare, let the scene play on with the ending from Alex\'s second take: back downstairs the demon comes alive, Alex throws fire at it, it dies, and he says "myth confirmed". The scene still ends on Tanner\'s scare. It is about five seconds and can stay raw. If the take can\'t be found, the current ending is fine.',
    ref: 'Summon the devil, just before Tanner\'s scare', t: [['34:37', '36:52']],
    wait: { who: 'Editor', text: 'find Alex\'s second take' },
    said: ['You would have to show the devil coming alive, and then me burning up the devil, and then me saying myth confirmed.', 'And if you can\'t find it, it\'s fine.'] },
  { n: 32, tab: 'scenes', scene: 'Sacrifice humans to summon the devil', who: 'Alex', title: 'Bleep Alex\'s swearing with a ding',
    change: 'Bleep "You motherf*ckers!" with a ding.',
    ref: 'Summon the devil, Alex\'s shout when Tanner scares him', t: [['37:43', '38:08']],
    said: ['You mother... ding!', 'That is funny.'] },
  { n: 33, tab: 'scenes', scene: 'Taking pictures makes people fight you', who: 'Kat', title: 'Add Kat\'s "myth confirmed"',
    change: 'Kat will record a "myth confirmed" voiceover for this scene.',
    ref: 'Taking pictures myth, on its "myth confirmed" graphic', t: [['39:35', '39:53']],
    wait: { who: 'Kat', text: 'the "myth confirmed" voiceover' },
    said: ['I\'m gonna mention myth confirmed. So Kat will say myth confirmed for that scene.'] },
  { n: 34, tab: 'scenes', scene: 'Tanks are indestructible', who: 'Alex', title: 'Start the tank a second earlier',
    change: 'Start on the wide shot of Alex running up to the tank, about a second before he jumps on.',
    ref: 'Tank myth, first shot', t: [['41:00', '42:05']],
    said: ['I like the wide shot of me getting in.', 'Start it like a second before that, to before I jump onto the tank, when I\'m running up to it.'] },
  { n: 35, tab: 'scenes', scene: 'Tanks are indestructible', who: 'Alex', title: 'Add Alex\'s "What?" when the tank blows up',
    change: 'When the tank is destroyed, add Alex\'s "What?" reaction, then laugh tracks.',
    ref: 'Tank myth, when the tank is destroyed', t: [['42:23', '43:15']],
    said: ['Add the reaction where I go, what? It\'d just be what? And then laugh tracks.'] },
  { n: 36, tab: 'scenes', scene: 'Save a real alien', who: 'Tanner', title: 'Add Tanner\'s research facility dub',
    change: 'Add Tanner\'s dub, "I\'m somewhere inside of a research facility". He sent it on Slack.',
    ref: 'Save a real alien, opening', t: [['43:52', '44:07']],
    said: ['It was like, I\'m somewhere inside of a research facility. That\'s a dub to add in as well. I sent that on Slack.'] },
  { n: 37, tab: 'scenes', scene: 'Kill Bigfoot', who: 'Alan', title: 'Generate Bigfoot at the corner',
    change: 'Make an AI shot of Bigfoot standing there as Alan turns the corner, then cut to the existing shot.',
    ref: 'Bigfoot, as Alan turns the corner', t: [['46:30', '47:05']], ai: true,
    said: ['What if you AI that shot of him standing there right when he turns the corner? Just AI it and then cut to the other shot.'] },
  { n: 38, tab: 'scenes', scene: 'Every NPC has a secret life', who: 'Shawn', title: 'Cut back to gameplay after "keep following her"',
    change: 'While Shawn says "You know what, I\'m just gonna keep following her", show the gameplay instead of the camera shot of him.',
    ref: 'NPC secret life, "I\'m just gonna keep following her"', t: [['47:28', '47:50']],
    said: ['It should cut back to the gameplay instead of this shot here.'] },
  { n: 39, tab: 'scenes', scene: 'Travel to other dimensions', who: 'Alan', title: 'Open the first container straight into the trippy place',
    change: 'Opening the first shipping container should go straight into the trippy place, with nothing in between.',
    ref: 'Other dimensions, first shipping container', t: [['50:06', '50:20']],
    said: ['When I open up the first shipping container, it should end up in that trippy place. I open it, and then it\'s the trippy place.'] },
  { n: 40, tab: 'scenes', scene: 'Break the mermaid out of her tank', who: '', title: 'Start with him already at the tank',
    change: 'Open the myth with the player already standing at the mermaid\'s tank.',
    ref: 'Mermaid tank myth, first shot', t: [['51:51', '52:01']],
    said: ['If you break the mermaid out of the tank, you should just have it to where he\'s already standing there.'] },
  { n: 41, tab: 'scenes', scene: 'Abducted by an alien, you turn into an alien', who: '', title: 'Use different abduction footage',
    change: 'This shot looks too much like another one in the cut. Use different footage, such as the reworked UFO abduction shot from note 19, so it looks different.',
    ref: 'Abducted by an alien myth', t: [['53:52', '54:40']], ai: true,
    said: ['For that shot I would want to use different footage, because it feels so similar to the other shot.', 'You know how in the intro I said to make it look more like a UFO? Just use that for this scene, because it\'ll look different.'] },
  { n: 42, tab: 'scenes', scene: 'Murman', who: '', title: 'Drop the "Bubba wants you" line',
    change: 'Cut the "Bubba wants you" line and go straight to "Hey, I\'m leaving, I\'m out of here."',
    ref: 'Murman, before "Hey, I\'m leaving"', t: [['55:26', '55:42']],
    check: 'Hard to hear in the recording. In V6 the line just before "Hey, I\'m leaving" (10:58) transcribes as "yeah, but once you show", most likely "Bubba wants you". Listen there before cutting it.',
    said: ['Without the Bubba wants you... yeah, that\'s it.'] },
  { n: 43, tab: 'scenes', scene: 'Hiding underwater makes the cops lose you', who: 'Alan', title: 'Have Alan die underwater',
    change: 'Alan dies back on land, which looks wrong for an underwater myth. Make him die underwater: the slow-motion death with the red tint can be placed there.',
    ref: 'Hiding underwater myth, Alan\'s death', t: [['57:14', '57:45']],
    said: ['Is there a way that we just make him die underwater instead of back on land? He\'s supposed to be busting a myth underwater.'] },
  { n: 44, tab: 'scenes', scene: 'The Stokes Twins house', who: 'Alex and Alan', title: 'Match Alex\'s hair to Alan\'s',
    change: 'Edit Alex\'s in-game character so the hair matches Alan\'s, with only a different shirt color, so the two read as twins.',
    ref: 'Stokes Twins house myth', t: [['59:06', '59:56']], ai: true,
    said: ['Can you make my hair look like Alan? We don\'t look like twins. If the hair looks identical and I\'m just in a different color shirt...'] },
  { n: 45, tab: 'scenes', scene: 'Ending', who: 'Alex and Alan', title: 'Cut to the real trampoline clip',
    change: 'On "just like how we do in real life", cut to the real-life clip of us asking the other kid "How long have you been subscribed for?", then "I\'m not subscribed, I don\'t have an account" and "Get the f*ck out of here now!" Show the question being asked. The link was sent and the video is on the website.',
    ref: 'Ending, "just like how we do in real life"', t: [['61:00', '62:33']],
    said: ['When I say just like how we do in real life, there was a shot where we shoved this kid out.', 'No, show us asking the question: how long have you been subscribed for?'] },
  { n: 46, tab: 'scenes', scene: 'Ending', who: 'Alan', title: 'End on Alan\'s subscribe line',
    change: 'After "Get out of here now!", cut to Alan saying "I think it\'s telling you guys to subscribe", and end the video there.',
    ref: 'Ending, last line', t: [['61:45', '61:58']],
    said: ['You should just cut to Alan saying, I think it\'s telling you guys to subscribe, and that\'s how the video ends.'] },
  { n: 47, tab: 'scenes', scene: 'It\'s impossible to like and subscribe at the same time', who: 'Alan', title: 'Add the missing like-and-subscribe myth',
    change: 'Add the scene of Alan driving: "We\'re on our way to bust the next myth, which is it\'s impossible to like and subscribe at the same time. Try it." Not the PS5 version, which was asked to be deleted.',
    ref: 'New scene, not in V6', t: [['63:07', '65:20']],
    wait: { who: 'Editor', text: 'find the driving clip in the selects' },
    said: ['There\'s one more scene that did not get added in: it\'s impossible to like and subscribe at the same time.', 'It\'s not the PS5 one.'] },
  { n: 48, tab: 'scenes', scene: 'Voiceover', who: '', title: 'Say "meeting ourselves", not "seeing"',
    change: 'In the line "...and that\'s nothing compared to the other myths, like being abducted by aliens and meeting ourselves in GTA 6", use "meeting ourselves".',
    ref: 'Voiceover line', t: [['65:58', '66:25']],
    said: ['And meeting ourselves in GTA 6.', 'Yes, meeting ourselves.'] },
];

const NO_CHANGE = 'Dog on a jet ski, WWE wrestler and Bubba mask, Mario block, call Lucia, cruise ship, ATM with a tow truck, Area 51 UFO, Mandy the serial killer, washed-up well, polar bear, knife kills a bear, bench press, orca, Vice City portal.';

const HOME = { overall: 'Overall', intro: 'Intro', scenes: 'Scene' };
const TABS = [
  { id: 'overall', label: 'Overall notes', sub: 'Changes that apply throughout V6.', pick: n => n.tab === 'overall' },
  { id: 'intro', label: 'Intro notes', sub: 'Changes to the opening teaser.', pick: n => n.tab === 'intro' },
  { id: 'scenes', label: 'Scene notes', sub: 'Changes myth by myth, in the order the cut plays.', pick: n => n.tab === 'scenes' },
  { id: 'ai', label: 'AI notes', sub: 'Shots that need an AI-made or AI-edited insert.', pick: n => n.ai },
  { id: 'waiting', label: 'Waiting on', sub: 'Notes that need a recording or a clip before they can be done.', pick: n => n.wait, group: n => n.wait.who },
];
const HAS_FIO = typeof FRAMEIO !== 'undefined';
if (HAS_FIO) {
  TABS.push({ id: 'frameio', label: 'Frame.io comments', sub: 'The comments proposed for the V6 cut on Frame.io, at the time each one would sit. Not posted yet.',
    count: () => FRAMEIO.length + FRAMEIO_GENERAL.length });
}

const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const secs = t => t.split(':').reduce((a, b) => a * 60 + Number(b), 0);
const HAS_CLIPS = typeof CLIPS !== 'undefined';
const dur = n => {
  const s = HAS_CLIPS && CLIPS[n.n] ? CLIPS[n.n] : n.t.reduce((a, [x, y]) => a + secs(y) - secs(x), 0);
  return s >= 60 ? `${Math.floor(s / 60)}m ${pad(s % 60)}s` : `${s}s`;
};
const audio = n => {
  if (!HAS_CLIPS || !CLIPS[n.n]) return '';
  const file = `clips/${pad(n.n)}.mp3`;
  const name = `V6 note ${pad(n.n)} - ${n.title.replace(/["\\/:*?<>|]/g, '')}.mp3`;
  return `<audio controls preload="none" src="${file}" aria-label="Audio of note ${pad(n.n)} from the review call"></audio>
      <div class="clip-links"><a href="${file}" download="${esc(name)}">Download clip</a></div>`;
};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
};

let tab = 'overall';
let view = store.get('v6-view') === 'list' ? 'list' : 'cards';

function tags(n) {
  let out = `<span>${esc(n.scene)}</span>`;
  if (n.who) out += `<span>${esc(n.who)}</span>`;
  if (n.ai) out += '<span class="tag ai">AI insert</span>';
  if (n.wait) out += `<span class="tag wait">Waiting on ${esc(n.wait.who)}</span>`;
  if (n.check) out += '<span class="tag check">Check by ear</span>';
  return out;
}

function body(n) {
  const times = n.t.map(([a, b]) => `${a}–${b}`).join(' · ');
  let status = '';
  if (n.wait) status += `<p class="action-status"><b>Waiting on ${esc(n.wait.who)}:</b> ${esc(n.wait.text)}.</p>`;
  if (n.check) status += `<p class="action-status check"><b>Check by ear:</b> ${esc(n.check)}</p>`;
  return `<div class="correction-body">
    <div class="correction-copy"><p class="copy-label">The change</p><p class="change-text">${esc(n.change)}</p><p class="scene-ref">${esc(n.ref)}</p>${status}</div>
    <div class="correction-media"><section class="clip-panel walkthrough" aria-label="What was said in the review">
      <header class="clip-heading"><div><h4>In the review</h4><p>Review call · ${times}</p></div><span class="duration">${dur(n)}</span></header>
      ${audio(n)}
      <blockquote class="said">${n.said.map(esc).join('<br><br>')}</blockquote>
      <p class="clip-foot">Auto transcript of the call, lightly cleaned</p>
    </section></div>
  </div>`;
}

function card(n, t) {
  const num = `<span class="correction-number"><small>${HOME[n.tab]}</small><b>${pad(n.n)}</b></span>`;
  const title = `<div class="correction-title"><div class="correction-meta">${tags(n)}</div><h3>${esc(n.title)}</h3></div>`;
  const id = `card-${t}-${pad(n.n)}`;
  if (view === 'list') {
    return `<article class="correction-card compact-card" id="${id}"><details><summary>${num}${title}<span class="expand-indicator" aria-hidden="true">+</span></summary>${body(n)}</details></article>`;
  }
  return `<article class="correction-card" id="${id}"><header class="correction-header">${num}${title}<a class="permalink" href="#${t}/${pad(n.n)}" aria-label="Link to note ${pad(n.n)}">#${pad(n.n)}</a></header>${body(n)}</article>`;
}

// Frame.io comments tab
const byN = k => NOTES.find(x => x.n === k);
const tc = s => {
  const w = Math.floor(s);
  const f = Math.min(29, Math.round((s - w) * 30));
  return `${pad(Math.floor(w / 3600))}:${pad(Math.floor(w / 60) % 60)}:${pad(w % 60)};${pad(f)}`;
};
const mss = s => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
const fioAll = () => HAS_FIO ? [...FRAMEIO, ...FRAMEIO_GENERAL] : [];
const fioWhere = c => c.at === undefined ? 'No timecode' : tc(c.at) + (c.to ? ` to ${tc(c.to)}` : '');

function fioCard(c, i) {
  const id = pad(i);
  const src = c.notes.map(byN);
  const lead = src[0];
  const place = lead.tab === 'scenes' ? lead.scene : HOME[lead.tab];
  let meta = `<span>${esc(place)}</span><span>From note${src.length > 1 ? 's' : ''} ${c.notes.map(pad).join(', ')}</span>`;
  if (src.some(n => n.ai)) meta += '<span class="tag ai">AI insert</span>';
  src.filter(n => n.wait).forEach(n => { meta += `<span class="tag wait">Waiting on ${esc(n.wait.who)}</span>`; });
  if (src.some(n => n.check)) meta += '<span class="tag check">Check by ear</span>';
  if (c.touch) meta += `<span class="tag touch">Near Frame.io #${c.touch.k}</span>`;
  if (c.reply) meta += `<span class="tag touch">Reply under Frame.io #${c.reply}</span>`;
  const num = c.at === undefined
    ? '<span class="correction-number fio-when"><small>Whole</small><b>cut</b></span>'
    : `<span class="correction-number fio-when"><small>V6 at</small><b>${mss(c.at)}</b></span>`;
  const title = `<div class="correction-title"><div class="correction-meta">${meta}</div><h3>${esc(c.title)}</h3></div>`;
  let status = '';
  if (c.reply) {
    const e = FRAME_EXISTING.find(x => x.k === c.reply);
    status += `<p class="action-status touch"><b>Post as a reply under #${c.reply}${e ? ` at ${e.tc}` : ''}</b>${e ? `, which says: ${esc(e.text)}` : ''}.</p>`;
  }
  if (c.touch) {
    const e = FRAME_EXISTING.find(x => x.k === c.touch.k);
    status += `<p class="action-status touch"><b>Frame.io #${c.touch.k}${e ? ` at ${e.tc}` : ''}:</b> ${esc(c.touch.how)}</p>`;
  }
  src.filter(n => n.wait).forEach(n => { status += `<p class="action-status"><b>Waiting on ${esc(n.wait.who)}:</b> ${esc(n.wait.text)}.</p>`; });
  src.filter(n => n.check).forEach(n => { status += `<p class="action-status check"><b>Check by ear (note ${pad(n.n)}):</b> ${esc(n.check)}</p>`; });
  const links = src.map(n => `<li><a href="#${n.tab}/${pad(n.n)}"><b>${pad(n.n)}</b>${esc(n.title)}</a></li>`).join('');
  const body = `<div class="correction-body">
    <div class="correction-copy"><p class="copy-label">Comment to post</p><p class="fio-text">${esc(c.text)}</p>
      <div class="fio-row"><code class="fio-tc">${c.reply ? `Reply under #${c.reply}` : fioWhere(c)}</code><button type="button" class="ctrl fio-copy" data-copy="${i - 1}">Copy comment</button></div>${status}</div>
    <div class="correction-media"><section class="clip-panel walkthrough" aria-label="Where this comes from in the review">
      <header class="clip-heading"><div><h4>From the review</h4><p>Audio of note ${pad(lead.n)}${src.length > 1 ? `, plus ${src.length - 1} more below` : ''}</p></div><span class="duration">${dur(lead)}</span></header>
      ${audio(lead)}
      <ul class="fio-src">${links}</ul>
    </section></div>
  </div>`;
  const cid = `card-frameio-${id}`;
  if (view === 'list') {
    return `<article class="correction-card compact-card" id="${cid}"><details><summary>${num}${title}<span class="expand-indicator" aria-hidden="true">+</span></summary>${body}</details></article>`;
  }
  return `<article class="correction-card" id="${cid}"><header class="correction-header">${num}${title}<a class="permalink" href="#frameio/${id}" aria-label="Link to comment ${id}">#${id}</a></header>${body}</article>`;
}

function fioText() {
  const lines = ['GTA 6 Myths V6: proposed Frame.io comments (not posted yet)', ''];
  FRAMEIO.forEach(c => lines.push(`${c.reply ? `Reply under #${c.reply}` : fioWhere(c)}  ${c.text}  [${c.notes.length > 1 ? 'notes' : 'note'} ${c.notes.join(', ')}]`));
  lines.push('', 'General, no timecode');
  FRAMEIO_GENERAL.forEach(c => lines.push(`- ${c.text}  [${c.notes.length > 1 ? 'notes' : 'note'} ${c.notes.join(', ')}]`));
  return lines.join('\n');
}

function renderFrameio(t) {
  const all = fioAll();
  const jump = `<label class="jump-label">Jump to a comment<select data-jump aria-label="Jump to a numbered comment"><option value="">Choose a comment</option>${all.map((c, i) => `<option value="#frameio/${pad(i + 1)}">${pad(i + 1)} · ${c.at === undefined ? 'whole cut' : mss(c.at)} · ${esc(c.title)}</option>`).join('')}</select></label>`;
  const intro = `<div class="fio-note"><b>Nothing has been posted to Frame.io yet.</b> ${FRAMEIO.length} comments sit at a point on the V6 timeline (shown as Frame.io's timecode) and ${FRAMEIO_GENERAL.length} are general, for the whole cut. Each one links back to its review note and the audio of it. ${FRAMEIO.filter(c => c.reply).length} go in as replies under comments already on the cut, and comments near one of the others say so.
    <div class="fio-tools"><button type="button" class="ctrl fio-copy" data-copy="all">Copy all comments</button></div></div>`;
  const existing = `<details class="parked fio-existing"><summary>Already on Frame.io (${FRAME_EXISTING.length})</summary><table class="fio-table"><tbody>${FRAME_EXISTING.map(e => `<tr><td>#${e.k}</td><td>${e.tc}</td><td>${esc(e.text)}</td></tr>`).join('')}</tbody></table></details>`;
  let cards = '<div class="section-divider"><span>On the timeline</span><strong>In the order V6 plays</strong></div>';
  FRAMEIO.forEach((c, i) => { cards += fioCard(c, i + 1); });
  cards += '<div class="section-divider"><span>General</span><strong>No timecode, for the whole cut</strong></div>';
  FRAMEIO_GENERAL.forEach((c, i) => { cards += fioCard(c, FRAMEIO.length + i + 1); });
  const skip = FRAMEIO_SKIP.map(s => `<li>Note${s.notes.length > 1 ? 's' : ''} ${s.notes.map(pad).join(', ')}: ${esc(s.why)}</li>`).join('');
  cards += `<div class="parked"><h3>No comment of their own</h3><ul class="fio-skip">${skip}<li>The myths watched with no change asked get no comment.</li></ul></div>`;
  $('#panel').innerHTML = `<header class="sec-head"><div><h2>${t.label}</h2><p>${t.sub}</p></div>${jump}</header>${intro}${existing}<div class="correction-list">${cards}</div>`;
}

function copyText(text, btn) {
  const done = () => { const was = btn.textContent; btn.textContent = 'Copied'; btn.classList.add('done'); setTimeout(() => { btn.textContent = was; btn.classList.remove('done'); }, 1500); };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { if (document.execCommand('copy')) done(); } catch (e) { /* copy blocked */ }
    ta.remove();
  };
  try {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  } catch (e) { fallback(); }
}

function renderTabs() {
  $('#tabs').innerHTML = TABS.map(t => `<button data-tab="${t.id}" aria-current="${t.id === tab ? 'page' : 'false'}" class="${t.id === tab ? 'chosen' : ''}">${t.label} <small>${t.count ? t.count() : NOTES.filter(t.pick).length}</small></button>`).join('');
}

function renderPanel() {
  const q = $('#query').value.trim().toLowerCase();
  if (q) return renderSearch(q);
  const t = TABS.find(x => x.id === tab);
  if (t.id === 'frameio') return renderFrameio(t);
  const list = NOTES.filter(t.pick);
  if (t.group) {
    const order = [...new Set(list.map(t.group))];
    list.sort((a, b) => order.indexOf(t.group(a)) - order.indexOf(t.group(b)));
  }
  const jump = `<label class="jump-label">Jump to a note<select data-jump aria-label="Jump to a numbered note"><option value="">Choose a note</option>${list.map(n => `<option value="#${t.id}/${pad(n.n)}">${pad(n.n)} · ${esc(n.title)}</option>`).join('')}</select></label>`;
  let cards = '';
  let last = null;
  for (const n of list) {
    if (t.group) {
      const g = t.group(n);
      if (g !== last) { cards += `<div class="section-divider"><span>Waiting on</span><strong>${esc(g)}</strong></div>`; last = g; }
    }
    cards += card(n, t.id);
  }
  if (t.id === 'scenes') cards += `<div class="parked"><h3>Watched with no change asked</h3><p class="hint">${esc(NO_CHANGE)}</p></div>`;
  $('#panel').innerHTML = `<header class="sec-head"><div><h2>${t.label}</h2><p>${t.sub}</p></div>${jump}</header><div class="correction-list">${cards}</div>`;
}

function renderSearch(q) {
  const hits = NOTES.filter(n => [n.title, n.change, n.scene, n.who, n.ref, n.said.join(' '), pad(n.n)].join(' ').toLowerCase().includes(q));
  let rows = hits.map(n => `<a class="correction-hit" href="#${n.tab}/${pad(n.n)}"><span class="hit-number">${pad(n.n)}</span><div><h3>${esc(n.title)}</h3><p>${esc(n.scene)}${n.who ? ' · ' + esc(n.who) : ''}</p></div><span class="hit-go">Open</span></a>`).join('');
  const fio = fioAll().map((c, i) => ({ c, i: i + 1 })).filter(({ c }) => [c.title, c.text].join(' ').toLowerCase().includes(q));
  rows += fio.map(({ c, i }) => `<a class="correction-hit" href="#frameio/${pad(i)}"><span class="hit-number">${c.at === undefined ? 'All' : mss(c.at)}</span><div><h3>${esc(c.title)}</h3><p>Frame.io comment ${pad(i)} · from note${c.notes.length > 1 ? 's' : ''} ${c.notes.map(pad).join(', ')}</p></div><span class="hit-go">Open</span></a>`).join('');
  const total = hits.length + fio.length;
  $('#panel').innerHTML = `<h2 class="result-heading">${total} ${total === 1 ? 'match' : 'matches'}</h2>${total ? `<div class="result-list">${rows}</div>` : '<p class="empty">Nothing matches that search.</p>'}`;
}

function renderViews() {
  document.querySelectorAll('[data-view]').forEach(b => {
    const on = b.dataset.view === view;
    b.classList.toggle('chosen', on);
    b.setAttribute('aria-pressed', on);
  });
}

function route() {
  const [t, n] = location.hash.replace('#', '').split('/');
  if (TABS.some(x => x.id === t)) tab = t;
  $('#query').value = '';
  renderTabs();
  renderPanel();
  if (n) {
    const el = document.getElementById(`card-${tab}-${n}`);
    if (el) {
      const d = el.querySelector('details');
      if (d) d.open = true;
      // jump, not glide: a smooth scroll that a later font load interrupts can stop short of the card
      const jump = () => {
        const root = document.documentElement;
        root.style.scrollBehavior = 'auto';
        el.scrollIntoView({ block: 'start' });
        root.style.scrollBehavior = '';
      };
      jump();
      if (document.fonts) document.fonts.ready.then(jump);
      el.classList.add('lit');
      setTimeout(() => el.classList.remove('lit'), 1600);
    }
  }
}

$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]');
  if (!b) return;
  history.replaceState(null, '', `#${b.dataset.tab}`);
  route();
});
$('#query').addEventListener('input', renderPanel);
$('#panel').addEventListener('change', e => {
  if (e.target.matches('[data-jump]') && e.target.value) location.hash = e.target.value;
});
$('#panel').addEventListener('click', e => {
  const b = e.target.closest('button[data-copy]');
  if (b) {
    const k = b.dataset.copy;
    copyText(k === 'all' ? fioText() : fioAll()[Number(k)].text, b);
    return;
  }
  const a = e.target.closest('a.correction-hit');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});
$('#views').addEventListener('click', e => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  view = b.dataset.view;
  store.set('v6-view', view);
  renderViews();
  renderPanel();
});
window.addEventListener('hashchange', route);
renderViews();
route();
