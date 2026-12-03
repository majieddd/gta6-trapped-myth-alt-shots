// Comments proposed for the V6 cut on Frame.io, drawn from the Dec 3 review notes. Nothing here has been posted.
// Each entry: at (seconds into V6), optional to (end of a range), notes (source note numbers), title, text (the comment
// to post), optional reply (post it as a reply under that existing Frame.io comment), optional touch: { k, how } when
// an existing Frame.io comment sits on the same moment.
// Times come from a word-level transcript of the V6 audio and contact sheets of the cut, checked frame by frame on
// 2026-12-03; Frame.io shows them as HH:MM:SS;FF at 29.97 fps drop frame, which tracks real time.
// The Frame.io share link stays off this page: the site is public and a share link opens the unreleased cut.

const FRAME_EXISTING = [
  { k: 8, tc: '00:00:01;25', text: 'A montage on every word of the opening line (Every: dog jet ski, Myth: pineapple Tanner, In: wrestler elbow, G: alligator, T: tiger, A: polar bear)' },
  { k: 7, tc: '00:00:22;04', text: 'Make the timer like the linked video (MrDalekJD, "50 INSANE GTA 6 Easter Eggs & Secrets"), keep it off the UI' },
  { k: 3, tc: '00:02:09;15', text: 'Teaser 1 here' },
  { k: 1, tc: '00:03:58;24', text: 'Tanner\'s scare' },
  { k: 4, tc: '00:04:32;17', text: 'Teaser 2, house' },
  { k: 2, tc: '00:06:30;01', text: 'Start Bigfoot on the second gunshot' },
  { k: 5, tc: '00:07:23;23', text: 'Teaser 3, bingo board' },
  { k: 6, tc: '00:10:07;11', text: 'Teaser 4, teasing the portal' },
];

const FRAMEIO = [
  { at: 0, to: 19.3, notes: [18], title: 'Keep the new counter off the intro',
    text: 'When the new myth counter and timer go in, keep them off the intro teaser, up to the first myth at 0:19.' },
  { at: 0.8, notes: [13, 15], reply: 8, title: 'Alex\'s note on the opening words',
    text: 'From Alex on the review call, which differs from the montage above: start the Red Hulk scene on the word "every", so a shot is already up as Alan says it; replace the beginning shot with the explosion and shooting shot; keep the current order of the shots.' },
  { at: 2.5, notes: [14], title: 'Drop the "coming up" text',
    text: 'Keep this Hulk squeeze shot where it is, but drop the "coming up" text, here and on every coming-up shot, so it feels like real gameplay: health and stamina bars top left, wanted stars top right.' },
  { at: 4.0, notes: [17], title: 'Original possession shot, with horns',
    text: 'Go back to the original possession shot of Jason from the last version, keep the gameplay as it was, and just add horns. This one looks fake.' },
  { at: 6.5, notes: [16], title: 'Show more of the portal',
    text: 'Let the portal shot run a little longer so we see more of the portal (repeat of an earlier note).' },
  { at: 12.5, notes: [19], title: 'Make the UFO a clear abduction',
    text: 'Make this a clear, classic UFO abduction: a UFO that looks like a real UFO and less white. Jason stays the same. AI can do this.' },
  { at: 15.0, notes: [20], title: 'Keep the "+1 myth" off the mermaid',
    text: 'The "+1 myth" covers the mermaid. Zoom the shot in or move the "+1" lower.' },
  { at: 19.5, notes: [1, 2, 3, 7, 8, 9], reply: 7, title: 'Myth counter, every myth',
    text: 'From Alex on the review call, for every myth from here on, this first one included: model the counter on T5G\'s "30 Easter Eggs in GTA 6" video (the crab one), but as a square that names the myth. Make it smaller, run the timer around its edge (the timer reference is the video linked above), and end the timer on the busted or confirmed verdict. Put it bottom left with some breathing room; sitting over the minimap is fine. The old graphic underneath can go.' },
  { at: 20.0, notes: [4, 5, 6], title: 'Layout template for every myth',
    text: 'Layout template for every myth, as settled on the call: myth counter bottom left, our reaction cam bottom right and a little smaller, so the game HUD in the top left stays clear. The myth graphic and counter stay on screen for the whole myth; if our cam blocks the shot, move it, cut it or zoom into the shot.' },
  { at: 29.4, notes: [21, 10, 11], title: 'Sting on "still ignoring me"',
    text: 'Put the "myth busted" sting under "and they are still ignoring me", then cut to the section graphic on "that\'s myth busted". The section graphic should never play over silence, here or at any other cut to it. Another way to fill a silent gap anywhere: a one-second laugh track.' },
  { at: 42.5, notes: [22], title: 'Louder laugh track on the fall',
    text: 'Stronger, louder laugh track on Alex\'s fall, as he hits the water.' },
  { at: 52.0, notes: [24], title: 'Show Shawn picking who to follow',
    text: 'Before Shawn starts following here, bring back the establishing shot from the older cut where he finds the group ("Okay, so I\'m following them", "Yo, what are they talking about?"), then show him following them two or three seconds longer.' },
  { at: 62.0, notes: [23], title: 'Alex\'s full "few hours" voiceover',
    text: 'Use Alex\'s full voiceover line here instead of just "we\'re going to check back on this myth later": "Shawn\'s gonna be following them for a few hours, so we\'re gonna check back on this one later." The recording is on the website.' },
  { at: 86.3, notes: [26], title: 'Show who the Red Hulk is',
    text: 'As Tanner says the rumor, cut to close-up B-roll of the Red Hulk (YouTube: "hugging Red Hulk GTA 6") so people know who he is. No watermark on it.' },
  { at: 114.8, notes: [27], title: 'Show Tanner saying the crush myth',
    text: 'Show Tanner on camera saying this line ("apparently there\'s another myth, if you pick up the Red Hulk he\'ll crush you"): it\'s his real performance of an extra myth. The layout here changes later anyway.' },
  { at: 129.7, notes: [29], title: 'New jet voiceover from Alex',
    text: 'Alex is re-recording "Stealing a jet gets you five stars instantly". Swap it in here when it comes.',
    touch: { k: 3, how: 'Same spot as #3 (Teaser 1 here). Check the new line and the teaser fit together.' } },
  { at: 148.0, to: 160.6, notes: [28], title: 'Cut the fly-off-the-map myth',
    text: 'Cut the fly-off-the-map myth (to 2:40): go from the jet straight to the dog on the jet ski. Its mic audio is baked into the gameplay, so it can\'t be turned up cleanly.' },
  { at: 188.0, to: 194.0, notes: [30], title: 'Let the alligator scene play out',
    text: 'Let the alligator scene play out: use the original footage of the alligator running at the cop who\'s shooting at Alex and eating him, instead of cutting to the aftermath at 3:14. Keep it even with the inventory open for a moment.' },
  { at: 238.0, notes: [31], title: 'Ending where Alex burns the demon',
    text: 'Before Tanner\'s scare, let the scene play on with the ending from Alex\'s second take: back downstairs the demon comes alive, Alex throws fire at it, it dies, and he says "myth confirmed". About five seconds, can stay raw. The scene still ends on Tanner\'s scare. If the take can\'t be found, keep it as it is.',
    touch: { k: 1, how: 'Lands just before #1 (Tanner\'s scare), which stays as the end of the scene.' } },
  { at: 240.0, notes: [32], title: 'Bleep Alex with a ding',
    text: 'Bleep Alex\'s "you motherf***ers" with a ding: keep "you mother-", ding over the rest.' },
  { at: 305.0, notes: [33], title: 'Kat\'s "myth confirmed"',
    text: 'Add Kat\'s "myth confirmed" voiceover on this "myth confirmed" graphic. Kat is recording it.' },
  { at: 323.5, notes: [34], title: 'Start the tank a second earlier',
    text: 'Start the tank myth on the wide shot of Alex getting into the tank, from about a second before he jumps on, while he\'s running up to it (the spot picked on the call).' },
  { at: 337.0, notes: [35], title: 'Alex\'s "What?" when the tank blows up',
    text: 'When the tank blows up and Alex dies here, add his "What?" reaction, then laugh tracks.' },
  { at: 342.5, notes: [36], title: 'Tanner\'s research facility dub',
    text: 'Add Tanner\'s dub around here: "I\'m somewhere inside of a research facility." He sent it on Slack.' },
  { at: 386.0, notes: [37], title: 'AI Bigfoot at the corner',
    text: 'AI shot: Bigfoot standing there as Alan turns the corner, then cut to the existing shot.',
    touch: { k: 2, how: 'Same shot as #2 (start on the second gunshot). They fit: the AI reveal at the corner, then cut to the second gunshot.' } },
  { at: 405.8, notes: [38], title: 'Gameplay under "keep following her"',
    text: 'On Shawn\'s "You know what, I\'m just gonna keep following her", show the gameplay instead of this camera shot.' },
  { at: 509.0, to: 515.5, notes: [39], title: 'Straight into the trippy place',
    text: 'Opening the first shipping container should go straight into the trippy place (about 8:35), with nothing in between.' },
  { at: 540.7, notes: [40], title: 'Start already at the mermaid tank',
    text: 'Open this myth with Alan already standing at the mermaid\'s tank, as at 9:03, instead of walking up to it.' },
  { at: 609.3, to: 612.5, notes: [41], title: 'Different abduction footage',
    text: 'This UFO shot is the same footage as the UFO shot in the intro (0:12). Use different footage here: Alex suggested the reworked, clearer UFO abduction asked for in the intro.' },
  { at: 658.3, notes: [42], title: 'Drop "Bubba wants you"',
    text: 'Cut this line ("Yeah, Bubba wants you...", right after "I wonder what for?") and go straight to "Hey, I\'m leaving, I\'m out of here."' },
  { at: 686.0, notes: [43], title: 'Alan dies underwater',
    text: 'Alan dies here, back out of the water on the boat, which looks wrong for an underwater myth. Make him die underwater instead (around 11:18 to 11:24); the slow-motion death with the red tint can go there.' },
  { at: 740.6, notes: [44], title: 'Alex\'s hair like Alan\'s',
    text: 'Edit Alex\'s in-game character (blue shirt) so his hair matches Alan\'s, with only a different shirt color, so they read as twins.' },
  { at: 755.1, notes: [45, 46], title: 'Real trampoline clip, then end',
    text: 'On "just like how we do in real life", cut to the real trampoline clip of us asking the kid "How long have you been subscribed for?", then "I\'m not subscribed, I don\'t have an account" and "Get the f*** out of here now!" Show the question being asked. Then cut back to Alan\'s "I think it\'s telling you guys to subscribe" and end the video there. The link was sent and the video is on the website.' },
];

// No single spot in V6: post as general comments (Frame.io lets a comment go in without a timecode).
const FRAMEIO_GENERAL = [
  { notes: [12], title: 'Clear every watermark',
    text: 'No watermarks anywhere in the video, B-roll pulled from YouTube included.' },
  { notes: [47], title: 'Add the like-and-subscribe myth',
    text: 'Missing scene: Alan driving, "We\'re on our way to bust the next myth, which is it\'s impossible to like and subscribe at the same time. Try it." Not the PS5 version, which was asked to be deleted.' },
];

// Notes that get no comment of their own.
const FRAMEIO_SKIP = [
  { notes: [9, 10, 11], why: 'Folded into the counter comment (9) and the sting comment (10 and 11).' },
  { notes: [25], why: 'The tiger scene stays as it is: nothing to change.' },
  { notes: [48], why: 'A wording choice ("meeting ourselves") for a voiceover line that is still to be recorded; nothing in V6 for the editor to change.' },
];
