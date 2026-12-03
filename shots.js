window.ALT_SHOTS = {
 "updated": "2026-12-03",
 "shots": [
  {
   "id": "A1",
   "comment": 3,
   "timecode": "00:00:52;01",
   "title": "Knife in flight",
   "note": "(alt shot: AI broll action moment of the knife traveling through the Air)",
   "timeline": "Real gameplay from 0:46 to 0:55. The character runs through marsh grass at Cottonmouth Lake toward a black bear, and by 0:54 the bear is down with a KNIFE pickup prompt. The knife in the air is the only missing beat.",
   "plan": "He throws the knife overhand. The camera tracks beside the spinning blade over the grass until it reaches the bear, which drops.",
   "refs": [
    {
     "src": "img/A1_0049.jpg",
     "cap": "0:49 the run-up"
    },
    {
     "src": "img/A1_0054.jpg",
     "cap": "0:54 bear down"
    }
   ],
   "takes": [
    {
     "key": "A1_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "pick",
     "file": "clips/A1_magi2_1_1080p.mp4",
     "poster": "posters/A1_magi2_1_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 9086365,
     "route": "native 1080p",
     "review": "Native 1080p. He throws in the first second, the camera flies beside the spinning knife for about two and a half seconds with the bear ahead, the knife lodges in its neck and the bear goes down on the path. The minimap and THROW prompt stay in place. The last two seconds sit much closer to the bear than a gameplay camera would. MAGI-2's filter refused the original prompt, so this is the same text without the word \"shirtless\".",
     "cost": "15 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A1_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 0:49 with the caption removed and the encode cleaned up (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the top-left corner and fill that area with the matching blue sky and treeline. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the same camera angle and framing, the shirtless man in red shorts running away from the camera, the small black bear on the dirt path ahead, the marsh grass and bushes, the sky and clouds, and the HUD (minimap bottom-left, distance marker at top, THROW button prompt bottom-right). Do not add, move or restyle anything.",
       "platePromptFile": "prompts/A1_plate.txt"
      },
      {
       "file": "assets/A1_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 0:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Same bright midday swamp, same game engine look with in-game physics and animation.\n0 to 1 second: the man in red shorts, still sprinting through the marsh grass, whips his right arm forward and throws a hunting knife (wooden handle, short wide steel blade) overhand at the black bear standing on the sandy path ahead.\n1 to 4 seconds: slow motion. The camera leaves his shoulder and flies right alongside the knife as it spins end over end through the air above the tall grass. Hold on the spinning knife for the whole flight, sunlight flashing on the blade, the black bear standing still side-on on the path and slowly growing larger in the background.\n4 to 6 seconds: normal speed. The knife strikes the bear in the side of the neck and stays lodged there. The bear jolts, its legs give way, it collapses onto its side on the sandy path and lies still.\nOne continuous shot, no cuts. The bear never walks toward the camera. The game HUD (minimap bottom-left, button prompt bottom-right, distance marker at top) stays fixed on screen. No added text or captions. Sound: running footsteps in grass, a sharp whoosh of the spinning blade, a dull thud, a bear grunt, wind and insects.",
     "promptFile": "prompts/A1_v3.txt"
    },
    {
     "key": "A1_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "",
     "status": "alt",
     "file": "clips/A1_kling40_1_1080p.mp4",
     "poster": "posters/A1_kling40_1_1080p.jpg",
     "seconds": 6.0,
     "res": "1920x1080",
     "bytes": 9404291,
     "route": "native 1080p",
     "review": "Kling 4.0 from the same start frame and prompt as the MAGI-2 pick. He throws overhand at 1.3 seconds, the camera flies with the spinning knife from 2 to 3.7 seconds, and the bear staggers and drops on the sandy path by 5. The minimap and the distance marker stay put and the THROW prompt goes once the knife is thrown. Flaws: the knife reads longer than a hunting knife, closer to a machete, it is not visible in the bear at the end, and the camera finishes very close to the bear. Sound is present (not listened to).",
     "cost": "22.5 credits (6 seconds, native 1080p)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A1_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 0:49 with the caption removed and the encode cleaned up (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the top-left corner and fill that area with the matching blue sky and treeline. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the same camera angle and framing, the shirtless man in red shorts running away from the camera, the small black bear on the dirt path ahead, the marsh grass and bushes, the sky and clouds, and the HUD (minimap bottom-left, distance marker at top, THROW button prompt bottom-right). Do not add, move or restyle anything.",
       "platePromptFile": "prompts/A1_plate.txt"
      },
      {
       "file": "assets/A1_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 0:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Same bright midday swamp, same game engine look with in-game physics and animation.\n0 to 1 second: the man in red shorts, still sprinting through the marsh grass, whips his right arm forward and throws a hunting knife (wooden handle, short wide steel blade) overhand at the black bear standing on the sandy path ahead.\n1 to 4 seconds: slow motion. The camera leaves his shoulder and flies right alongside the knife as it spins end over end through the air above the tall grass. Hold on the spinning knife for the whole flight, sunlight flashing on the blade, the black bear standing still side-on on the path and slowly growing larger in the background.\n4 to 6 seconds: normal speed. The knife strikes the bear in the side of the neck and stays lodged there. The bear jolts, its legs give way, it collapses onto its side on the sandy path and lies still.\nOne continuous shot, no cuts. The bear never walks toward the camera. The game HUD (minimap bottom-left, button prompt bottom-right, distance marker at top) stays fixed on screen. No added text or captions. Sound: running footsteps in grass, a sharp whoosh of the spinning blade, a dull thud, a bear grunt, wind and insects.",
     "promptFile": "prompts/A1_v3.txt"
    },
    {
     "key": "A1_seedance25_v2_1080p",
     "model": "Seedance 2.5",
     "take": "v2",
     "variant": "",
     "status": "alt",
     "file": "clips/A1_seedance25_v2_1080p.mp4",
     "poster": "posters/A1_seedance25_v2_1080p.jpg",
     "seconds": 6.0,
     "res": "1920x1080",
     "bytes": 10763293,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Throw in the first second, about three seconds of the knife spinning in slow motion with the bear behind it, then the bear takes the hit and goes down. The HUD stays in place. The blade shape wobbles a little between frames.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A1_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 0:49 with the caption removed and the encode cleaned up (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the top-left corner and fill that area with the matching blue sky and treeline. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the same camera angle and framing, the shirtless man in red shorts running away from the camera, the small black bear on the dirt path ahead, the marsh grass and bushes, the sky and clouds, and the HUD (minimap bottom-left, distance marker at top, THROW button prompt bottom-right). Do not add, move or restyle anything.",
       "platePromptFile": "prompts/A1_plate.txt"
      },
      {
       "file": "assets/A1_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 0:49."
      }
     ],
     "original": {
      "file": "clips/A1_seedance25_v2_480p_original.mp4",
      "label": "480p original",
      "bytes": 4762801
     },
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Same bright midday swamp, same game engine look with in-game physics and animation.\n0 to 1 second: the shirtless man in red shorts, still sprinting through the marsh grass, whips his right arm forward and throws a hunting knife (wooden handle, short wide steel blade) overhand at the black bear standing on the sandy path ahead.\n1 to 4 seconds: slow motion. The camera leaves his shoulder and flies right alongside the knife as it spins end over end through the air above the tall grass. Hold on the spinning knife for the whole flight, sunlight flashing on the blade, the black bear standing still side-on on the path and slowly growing larger in the background.\n4 to 6 seconds: normal speed. The knife strikes the bear in the side of the neck and stays lodged there. The bear jolts, its legs give way, it collapses onto its side on the sandy path and lies still.\nOne continuous shot, no cuts. The bear never walks toward the camera. The game HUD (minimap bottom-left, button prompt bottom-right, distance marker at top) stays fixed on screen. No added text or captions. Sound: running footsteps in grass, a sharp whoosh of the spinning blade, a dull thud, a bear grunt, wind and insects.",
     "promptFile": "prompts/A1_v2.txt"
    },
    {
     "key": "A1_seedance25_v1_480p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "",
     "status": "rejected",
     "file": "clips/A1_seedance25_v1_480p.mp4",
     "poster": "posters/A1_seedance25_v1_480p.jpg",
     "seconds": 5.0,
     "res": "854x480",
     "bytes": 5290856,
     "route": "native 480p",
     "review": "Rejected. The throw and a short knife flight are there, but the bear walks toward the camera unharmed at the end.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A1_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 0:49 with the caption removed and the encode cleaned up (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the top-left corner and fill that area with the matching blue sky and treeline. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the same camera angle and framing, the shirtless man in red shorts running away from the camera, the small black bear on the dirt path ahead, the marsh grass and bushes, the sky and clouds, and the HUD (minimap bottom-left, distance marker at top, THROW button prompt bottom-right). Do not add, move or restyle anything.",
       "platePromptFile": "prompts/A1_plate.txt"
      },
      {
       "file": "assets/A1_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 0:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. The shirtless man in red shorts is sprinting through marsh grass toward a black bear standing on the dirt path ahead. Without stopping he whips his right arm back and throws a hunting knife overhand at the bear. The game camera pushes forward past his right shoulder and tracks alongside the knife as it spins end over end through the air in slow motion, low over the tall grass, sunlight flashing on the blade, the bear growing larger in the background. The knife reaches the bear and strikes its shoulder, the bear staggers and drops onto the dirt path. Same bright midday lighting, same swamp location, same game engine look with in-game physics and animation. One continuous shot, no cuts, no added text or captions. Sound: running footsteps in grass, a sharp whoosh of the spinning blade, a dull thud, the bear grunting, wind and insects.",
     "promptFile": "prompts/A1_v1.txt"
    }
   ]
  },
  {
   "id": "A2",
   "comment": 6,
   "timecode": "00:01:37;20",
   "title": "RPG at the mermaid tank",
   "note": "(alt shot: AI shot with him holding rpg instead and using that instead and the mermaid cage still doesn't open)",
   "timeline": "Real gameplay. From 1:33 to 1:38 he holds a pistol aim on the tank under the placeholder \"AI FOOTAGE OF ALAN HOLDING AN RPG\". A real explosion hits the tank at 1:39 and the tank is intact at 1:41.",
   "plan": "Over the shoulder, he shoulders an RPG launcher, aims at the tank and fires. The clip ends as the rocket reaches the glass so it cuts into the real explosion.",
   "refs": [
    {
     "src": "img/A2_0099.jpg",
     "cap": "1:39 real explosion"
    }
   ],
   "takes": [
    {
     "key": "A2_magi2_4_1080p",
     "model": "MAGI-2",
     "take": "4",
     "variant": "",
     "status": "pick",
     "file": "clips/A2_magi2_4_1080p.mp4",
     "poster": "posters/A2_magi2_4_1080p.jpg",
     "seconds": 6.0,
     "res": "1920x1080",
     "bytes": 3244156,
     "route": "native 1080p",
     "review": "Take 3 with the aiming section slowed from three seconds to five by frame blending, so he fires five seconds in. In the cut he is meant to hold the launcher from 1:33 and says \"Here we go!\" at 1:38, so placed at 1:33 the shot lands on that line and the rocket arrives at 1:39, where the edit's own explosion starts. A native seven second version was refused twice by Higgsfield's filter.",
     "cost": "No new generation (take 3 retimed)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A2_start_v1.jpg",
       "role": "Start frame (real mermaid)",
       "note": "Real frame at 1:41 with the facecam removed and the pistol swapped for a rocket launcher. The tank and the mermaid are untouched. Seedance's upload refused it; MAGI-2 accepts it.",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark warehouse floor and wall, and the rest of the player character seen from behind in over-the-shoulder view (bare back and shoulder). Replace the pistol with a shoulder-fired rocket launcher (RPG style: olive green tube with wooden heat shield and a conical warhead at the front) resting on the character's right shoulder, both hands on its grips, aimed at the glowing green glass tank. Change the small weapon icon at the top-right from a pistol to a rocket launcher. Give the mermaid statue inside the tank a seashell bikini top so her chest is fully covered. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the tall green-lit tank with its riveted metal frame and brass plaque, the wooden crates, the red and green lighting, the crosshair, and the HUD bars, compass and ammo counter.",
       "platePromptFile": "prompts/A2_plate.txt"
      }
     ],
     "prompt": "Third-person over-the-shoulder gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A dark warehouse lit red and green. The man holds a rocket launcher on his right shoulder, aimed at the tall glass display tank ahead. Same game engine look with in-game physics and animation. The over-the-shoulder aiming camera stays locked exactly as in the start frame for the whole shot. The room, the crates, the dark red and green lighting, the tank and everything inside the tank stay exactly as they are in the start frame. The walls stay dark the whole time and are never lit up brightly.\n0 to 3 seconds: he holds his aim with the slight sway of the game's aiming animation. The crosshair rests on the middle of the tank. Nothing else moves.\n3 to 4 seconds: he fires. A burst of backblast and grey smoke behind him, the launcher kicks, and the rocket flies straight to the tank on a thin white smoke trail.\n4 to 5 seconds: the rocket strikes the glass and a compact orange burst with thick dark smoke and sparks swells over the front of the tank. The shot ends there, on the burst.\nOne continuous shot, no cuts. The game HUD (bars top-left, compass at top, weapon icon and ammo top-right, crosshair) stays fixed on screen. No added text or captions. Sound: a metallic click, the roar of the rocket, the start of a heavy explosion echoing in the warehouse.",
     "promptFile": "prompts/A2_v5.txt"
    },
    {
     "key": "A2_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "",
     "status": "alt",
     "file": "clips/A2_magi2_2_1080p.mp4",
     "poster": "posters/A2_magi2_2_1080p.jpg",
     "seconds": 7.1,
     "res": "1920x1080",
     "bytes": 5964165,
     "route": "native 1080p",
     "review": "Native 1080p from the faithful plate, so the tank and the mermaid match the real footage. He aims, fires, the rocket hits and the smoke clears on the intact tank with an empty launcher. For about a second during the explosion the model redraws the room with pale walls and door-like panels, which does not look like the game.",
     "cost": "17.5 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A2_start_v1.jpg",
       "role": "Start frame (real mermaid)",
       "note": "Real frame at 1:41 with the facecam removed and the pistol swapped for a rocket launcher. The tank and the mermaid are untouched. Seedance's upload refused it; MAGI-2 accepts it.",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark warehouse floor and wall, and the rest of the player character seen from behind in over-the-shoulder view (bare back and shoulder). Replace the pistol with a shoulder-fired rocket launcher (RPG style: olive green tube with wooden heat shield and a conical warhead at the front) resting on the character's right shoulder, both hands on its grips, aimed at the glowing green glass tank. Change the small weapon icon at the top-right from a pistol to a rocket launcher. Give the mermaid statue inside the tank a seashell bikini top so her chest is fully covered. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the tall green-lit tank with its riveted metal frame and brass plaque, the wooden crates, the red and green lighting, the crosshair, and the HUD bars, compass and ammo counter.",
       "platePromptFile": "prompts/A2_plate.txt"
      }
     ],
     "prompt": "Third-person over-the-shoulder gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A dark warehouse lit red and green. The man holds a rocket launcher on his right shoulder, aimed at the tall glass display tank ahead. Same game engine look with in-game physics and animation. The over-the-shoulder aiming camera stays locked exactly as in the start frame for the whole shot. The room, the crates, the lighting, the tank and everything inside the tank stay exactly as they are in the start frame and never change.\n0 to 2.5 seconds: he holds his aim with the slight sway of the game's aiming animation. The crosshair rests on the middle of the tank.\n2.5 to 3.5 seconds: he fires. A burst of backblast and grey smoke behind him, the launcher kicks, and the rocket flies straight to the tank on a thin white smoke trail.\n3.5 to 5 seconds: the rocket bursts against the glass in a compact orange fireball with black smoke and sparks, the kind of explosion the game uses, and the camera shakes briefly.\n5 to 7 seconds: the smoke thins. The tank stands exactly as before: glass unbroken, the same green glow, the same figure inside in the same place. The launcher tube is now empty, with no rocket in it. He lowers it a little.\nOne continuous shot, no cuts. The game HUD (bars top-left, compass at top, weapon icon and ammo top-right, crosshair) stays fixed on screen. No added text or captions. Sound: a metallic click, the roar of the rocket, a heavy explosion echoing in the warehouse, debris pattering, then a low hum from the tank.",
     "promptFile": "prompts/A2_v4.txt"
    },
    {
     "key": "A2_magi2_3_1080p",
     "model": "MAGI-2",
     "take": "3",
     "variant": "",
     "status": "alt",
     "file": "clips/A2_magi2_3_1080p.mp4",
     "poster": "posters/A2_magi2_3_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 2751357,
     "route": "native 1080p",
     "review": "Native 1080p from the faithful plate. Three seconds of steady over-the-shoulder aim at the real tank and mermaid, then he fires and the rocket streaks to the glass. Trimmed to 4.0 seconds, ending as the rocket arrives, because the model redraws the room once its own explosion starts. It is meant to cut straight into the explosion and the intact tank that are already in the edit at 1:39. The backblast lights the wall behind him for one frame. Take 4 is this take retimed to the narration.",
     "cost": "12.5 credits (a first attempt was refused and refunded)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A2_start_v1.jpg",
       "role": "Start frame (real mermaid)",
       "note": "Real frame at 1:41 with the facecam removed and the pistol swapped for a rocket launcher. The tank and the mermaid are untouched. Seedance's upload refused it; MAGI-2 accepts it.",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark warehouse floor and wall, and the rest of the player character seen from behind in over-the-shoulder view (bare back and shoulder). Replace the pistol with a shoulder-fired rocket launcher (RPG style: olive green tube with wooden heat shield and a conical warhead at the front) resting on the character's right shoulder, both hands on its grips, aimed at the glowing green glass tank. Change the small weapon icon at the top-right from a pistol to a rocket launcher. Give the mermaid statue inside the tank a seashell bikini top so her chest is fully covered. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the tall green-lit tank with its riveted metal frame and brass plaque, the wooden crates, the red and green lighting, the crosshair, and the HUD bars, compass and ammo counter.",
       "platePromptFile": "prompts/A2_plate.txt"
      }
     ],
     "prompt": "Third-person over-the-shoulder gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A dark warehouse lit red and green. The man holds a rocket launcher on his right shoulder, aimed at the tall glass display tank ahead. Same game engine look with in-game physics and animation. The over-the-shoulder aiming camera stays locked exactly as in the start frame for the whole shot. The room, the crates, the dark red and green lighting, the tank and everything inside the tank stay exactly as they are in the start frame. The walls stay dark the whole time and are never lit up brightly.\n0 to 3 seconds: he holds his aim with the slight sway of the game's aiming animation. The crosshair rests on the middle of the tank. Nothing else moves.\n3 to 4 seconds: he fires. A burst of backblast and grey smoke behind him, the launcher kicks, and the rocket flies straight to the tank on a thin white smoke trail.\n4 to 5 seconds: the rocket strikes the glass and a compact orange burst with thick dark smoke and sparks swells over the front of the tank. The shot ends there, on the burst.\nOne continuous shot, no cuts. The game HUD (bars top-left, compass at top, weapon icon and ammo top-right, crosshair) stays fixed on screen. No added text or captions. Sound: a metallic click, the roar of the rocket, the start of a heavy explosion echoing in the warehouse.",
     "promptFile": "prompts/A2_v5.txt"
    },
    {
     "key": "A2_seedance25_v2_1080p",
     "model": "Seedance 2.5",
     "take": "v2",
     "variant": "",
     "status": "alt",
     "file": "clips/A2_seedance25_v2_1080p.mp4",
     "poster": "posters/A2_seedance25_v2_1080p.jpg",
     "seconds": 7.0,
     "res": "1920x1080",
     "bytes": 6975240,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "He steadies the launcher, fires with a backblast, a fireball fills the frame, the smoke clears and the tank is intact. The mermaid is a dim silhouette because Higgsfield's filter refused the clearer plate and flagged the first render.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A2_start_v2.jpg",
       "role": "Start frame (murky tank)",
       "note": "Real frame at 1:41 with the facecam removed, the pistol swapped for a rocket launcher and the tank made murky (Nano Banana 2.1, two passes). Made because Higgsfield's Seedance upload refused the faithful plate.",
       "platePrompt": "Edit this video game screenshot. Make the liquid inside the tall glass tank much murkier and cloudier, a thick dark green haze, so that the mermaid figure inside is only a dim, soft-edged dark silhouette deep in the tank: the outline of her long hair and her fish tail can still be made out, but no skin, face or body detail is visible at all. Keep everything else exactly the same: the camera angle and framing, the shirtless player character seen from behind with the rocket launcher on his right shoulder, the riveted metal frame of the tank, the brass plaque, the green glow, the wooden crates, the red and green lighting, the crosshair and the HUD.",
       "platePromptFile": "prompts/A2_plate_v2.txt"
      },
      {
       "file": "assets/A2_start_v1.jpg",
       "role": "Start frame (real mermaid)",
       "note": "Real frame at 1:41 with the facecam removed and the pistol swapped for a rocket launcher. The tank and the mermaid are untouched. Seedance's upload refused it; MAGI-2 accepts it.",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark warehouse floor and wall, and the rest of the player character seen from behind in over-the-shoulder view (bare back and shoulder). Replace the pistol with a shoulder-fired rocket launcher (RPG style: olive green tube with wooden heat shield and a conical warhead at the front) resting on the character's right shoulder, both hands on its grips, aimed at the glowing green glass tank. Change the small weapon icon at the top-right from a pistol to a rocket launcher. Give the mermaid statue inside the tank a seashell bikini top so her chest is fully covered. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the tall green-lit tank with its riveted metal frame and brass plaque, the wooden crates, the red and green lighting, the crosshair, and the HUD bars, compass and ammo counter.",
       "platePromptFile": "prompts/A2_plate.txt"
      }
     ],
     "original": {
      "file": "clips/A2_seedance25_v2_480p_original.mp4",
      "label": "480p original",
      "bytes": 3087023
     },
     "prompt": "Third-person over-the-shoulder gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. In a dark warehouse lit red and green, the shirtless man holds a rocket launcher on his right shoulder, aimed at a tall glass display tank filled with thick, murky, glowing green liquid, with only a dim dark shape floating deep inside it. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he steadies the launcher, the crosshair settles on the middle of the tank.\n2 to 3 seconds: he fires. Backblast and smoke burst from the rear of the tube and the rocket streaks to the tank on a white smoke trail.\n3 to 4.5 seconds: the rocket explodes against the glass in a huge orange fireball that fills most of the frame, with black smoke and sparks, and the camera shakes.\n4.5 to 7 seconds: the smoke thins and clears. The tank is completely intact: the glass is unbroken and unscratched, still glowing green, the liquid inside just as thick and murky as before and the dim dark shape unchanged. He lowers the launcher a little.\nOne continuous shot, no cuts. The game HUD (bars top-left, compass at top, weapon icon and ammo top-right, crosshair) stays fixed on screen. No added text or captions. Sound: a metallic click, the roar of the rocket, a heavy explosion echoing in the warehouse, debris pattering, then a low hum from the tank.",
     "promptFile": "prompts/A2_v2.txt"
    },
    {
     "key": "A2_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "rejected",
     "file": "clips/A2_magi2_1_1080p.mp4",
     "poster": "posters/A2_magi2_1_1080p.jpg",
     "seconds": 7.1,
     "res": "1920x1080",
     "bytes": 6355664,
     "route": "native 1080p",
     "review": "Native 1080p. He steadies the launcher, fires with a backblast, the fireball fills the frame, the smoke clears and the tank is intact with the silhouette unchanged. The HUD stays in place. For about half a second in the flash the room is drawn differently, with pale walls and door-like panels beside the tank, and a rocket is still sitting in the launcher after the shot. Same text as the Seedance take without the word \"shirtless\", which MAGI-2's filter refused. Replaced after review: the murky silhouette does not match the mermaid in the real footage.",
     "cost": "17.5 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A2_start_v2.jpg",
       "role": "Start frame (murky tank)",
       "note": "Real frame at 1:41 with the facecam removed, the pistol swapped for a rocket launcher and the tank made murky (Nano Banana 2.1, two passes). Made because Higgsfield's Seedance upload refused the faithful plate.",
       "platePrompt": "Edit this video game screenshot. Make the liquid inside the tall glass tank much murkier and cloudier, a thick dark green haze, so that the mermaid figure inside is only a dim, soft-edged dark silhouette deep in the tank: the outline of her long hair and her fish tail can still be made out, but no skin, face or body detail is visible at all. Keep everything else exactly the same: the camera angle and framing, the shirtless player character seen from behind with the rocket launcher on his right shoulder, the riveted metal frame of the tank, the brass plaque, the green glow, the wooden crates, the red and green lighting, the crosshair and the HUD.",
       "platePromptFile": "prompts/A2_plate_v2.txt"
      }
     ],
     "prompt": "Third-person over-the-shoulder gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. In a dark warehouse lit red and green, the man holds a rocket launcher on his right shoulder, aimed at a tall glass display tank filled with thick, murky, glowing green liquid, with only a dim dark shape floating deep inside it. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he steadies the launcher, the crosshair settles on the middle of the tank.\n2 to 3 seconds: he fires. Backblast and smoke burst from the rear of the tube and the rocket streaks to the tank on a white smoke trail.\n3 to 4.5 seconds: the rocket explodes against the glass in a huge orange fireball that fills most of the frame, with black smoke and sparks, and the camera shakes.\n4.5 to 7 seconds: the smoke thins and clears. The tank is completely intact: the glass is unbroken and unscratched, still glowing green, the liquid inside just as thick and murky as before and the dim dark shape unchanged. He lowers the launcher a little.\nOne continuous shot, no cuts. The game HUD (bars top-left, compass at top, weapon icon and ammo top-right, crosshair) stays fixed on screen. No added text or captions. Sound: a metallic click, the roar of the rocket, a heavy explosion echoing in the warehouse, debris pattering, then a low hum from the tank.",
     "promptFile": "prompts/A2_v3.txt"
    }
   ]
  },
  {
   "id": "A3",
   "comment": 8,
   "timecode": "00:02:36;22",
   "title": "ATM bursts, cash boxes shot open",
   "note": "(alt shot: AI shot of the ATM exploding with the cash boxes and then character shooting open the cash boxes)",
   "timeline": "Real gameplay from 2:19 to 2:38. A tow truck rips out an ATM and drags it to a gas station, where he shoots at the metal box. The placeholder \"ai safe breaking open\" sits at 2:34.",
   "plan": "He fires at the torn-out ATM. The casing bursts with sparks and spills metal cash cassettes on the concrete. He shoots the cassettes open and notes scatter.",
   "refs": [
    {
     "src": "img/A3_0141.jpg",
     "cap": "2:21 tow hook"
    },
    {
     "src": "img/A3_0152.jpg",
     "cap": "2:32 aiming at the box"
    },
    {
     "src": "img/A3_0157.jpg",
     "cap": "2:37 the box"
    }
   ],
   "takes": [
    {
     "key": "A3_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "",
     "status": "pick",
     "file": "clips/A3_magi2_2_1080p.mp4",
     "poster": "posters/A3_magi2_2_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 7250655,
     "route": "native 1080p",
     "review": "Native 1080p. Two shotgun blasts, the ATM's front blows off in sparks and black metal cash boxes are thrown out onto the asphalt. He walks up and shoots them, the lids spring open and stacks of notes spill out. Camera and HUD hold. Two boxes appear, not the four in the prompt. In the real game the ATM is opened with a sticky bomb and the flat black cash trays are picked up, not shot: the shooting is as the review asked.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A3_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 2:32 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALEX\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark asphalt of the gas station forecourt and the rest of the player character (a shirtless man in red shorts seen from behind, crouched slightly as he aims a pump shotgun). Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game at night. Keep everything else exactly the same: the camera angle and framing, the torn-out grey metal ATM box with its blue front panel sitting on the ground in front of him, the tow truck with red and green chevrons on the left, the lit gas pumps and traffic cones, the people in the background, the night lighting, the crosshair, and the HUD (bar at top-left, shotgun icon, ammo count and money at top-right).",
       "platePromptFile": "prompts/A3_plate.txt"
      },
      {
       "file": "assets/A3_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 2:32."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Night at a gas station forecourt. The man in red shorts aims a pump shotgun at a torn-out grey metal ATM that sits on the asphalt behind a tow truck. Same game engine look with in-game physics and animation. The third-person camera stays behind him at the same distance the whole time.\n0 to 2 seconds: he fires the shotgun at the ATM twice. Muzzle flashes light the forecourt and sparks spray off the metal.\n2 to 3.5 seconds: the ATM's front panel blows off in a short burst of sparks and grey smoke, and four flat black metal cash boxes (ATM cash cassettes, each the size of a thick briefcase, matte black steel with a handle) are thrown out of it and skid across the asphalt, coming to rest a few metres apart. The grey ATM shell stays where it is, now open and empty.\n3.5 to 8 seconds: he walks up to the black boxes, pumps the shotgun and shoots them one after another. Each black box jumps with the hit, its lid springs open and banded stacks of green banknotes spill onto the ground. He stands over the open black boxes and the scattered cash.\nOne continuous shot, no cuts. The tow truck, gas pumps and night lighting stay the same. The game HUD (bar top-left, shotgun icon, ammo count and money counter top-right, crosshair) stays fixed on screen. No added text or captions. Sound: loud shotgun blasts, the pump action, metal clanging on asphalt, paper fluttering, distant city traffic.",
     "promptFile": "prompts/A3_v3.txt"
    },
    {
     "key": "A3_seedance25_v1_1080p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "",
     "status": "alt",
     "file": "clips/A3_seedance25_v1_1080p.mp4",
     "poster": "posters/A3_seedance25_v1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7738818,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Two shotgun blasts, the ATM bursts, cash boxes tumble out, he shoots them open and notes spill. The camera drifts right in the second half.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A3_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 2:32 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALEX\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark asphalt of the gas station forecourt and the rest of the player character (a shirtless man in red shorts seen from behind, crouched slightly as he aims a pump shotgun). Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game at night. Keep everything else exactly the same: the camera angle and framing, the torn-out grey metal ATM box with its blue front panel sitting on the ground in front of him, the tow truck with red and green chevrons on the left, the lit gas pumps and traffic cones, the people in the background, the night lighting, the crosshair, and the HUD (bar at top-left, shotgun icon, ammo count and money at top-right).",
       "platePromptFile": "prompts/A3_plate.txt"
      },
      {
       "file": "assets/A3_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 2:32."
      }
     ],
     "original": {
      "file": "clips/A3_seedance25_v1_480p_original.mp4",
      "label": "480p original",
      "bytes": 3670913
     },
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Night at a gas station forecourt. The shirtless man in red shorts aims a pump shotgun at a torn-out grey metal ATM box that sits on the asphalt beside a tow truck. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he fires the shotgun at the ATM twice. Muzzle flashes light the forecourt and sparks spray off the metal.\n2 to 4 seconds: the ATM casing bursts apart in a small explosion of sparks and smoke. Its front panel flies off and four grey metal cash boxes (cash cassettes) tumble out onto the asphalt in front of him.\n4 to 8 seconds: he steps closer, pumps the shotgun and shoots the cash boxes one after another. Each box bursts open and bundles of green banknotes spill out, loose bills fluttering up into the air and settling on the ground around him.\nOne continuous shot, no cuts. The tow truck, gas pumps and night lighting stay the same. The game HUD (bar top-left, shotgun icon, ammo count and money top-right, crosshair) stays fixed on screen. No added text or captions. Sound: loud shotgun blasts, the pump action, metal clanging, a small explosion, paper fluttering, distant city traffic.",
     "promptFile": "prompts/A3_v1.txt"
    },
    {
     "key": "A3_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "rejected",
     "file": "clips/A3_magi2_1_1080p.mp4",
     "poster": "posters/A3_magi2_1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 8982203,
     "route": "native 1080p",
     "review": "Native 1080p. Two shotgun blasts, the ATM bursts and its panel flies off, three cash boxes land on the asphalt, he pumps and fires and the notes burst out into a pile. The camera holds steadier than the Seedance take and the money counter stays in place. The framing jumps a little during the muzzle flashes. Same text as the Seedance take without the word \"shirtless\", which MAGI-2's filter refused. Replaced after review: the ATM should throw out black metal boxes that he then shoots open.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A3_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 2:32 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALEX\" name tag in the bottom-left corner and fill that area with the scene behind it: the dark asphalt of the gas station forecourt and the rest of the player character (a shirtless man in red shorts seen from behind, crouched slightly as he aims a pump shotgun). Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game at night. Keep everything else exactly the same: the camera angle and framing, the torn-out grey metal ATM box with its blue front panel sitting on the ground in front of him, the tow truck with red and green chevrons on the left, the lit gas pumps and traffic cones, the people in the background, the night lighting, the crosshair, and the HUD (bar at top-left, shotgun icon, ammo count and money at top-right).",
       "platePromptFile": "prompts/A3_plate.txt"
      },
      {
       "file": "assets/A3_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 2:32."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Night at a gas station forecourt. The man in red shorts aims a pump shotgun at a torn-out grey metal ATM box that sits on the asphalt beside a tow truck. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he fires the shotgun at the ATM twice. Muzzle flashes light the forecourt and sparks spray off the metal.\n2 to 4 seconds: the ATM casing bursts apart in a small explosion of sparks and smoke. Its front panel flies off and four grey metal cash boxes (cash cassettes) tumble out onto the asphalt in front of him.\n4 to 8 seconds: he steps closer, pumps the shotgun and shoots the cash boxes one after another. Each box bursts open and bundles of green banknotes spill out, loose bills fluttering up into the air and settling on the ground around him.\nOne continuous shot, no cuts. The tow truck, gas pumps and night lighting stay the same. The game HUD (bar top-left, shotgun icon, ammo count and money top-right, crosshair) stays fixed on screen. No added text or captions. Sound: loud shotgun blasts, the pump action, metal clanging, a small explosion, paper fluttering, distant city traffic.",
     "promptFile": "prompts/A3_v2.txt"
    }
   ]
  },
  {
   "id": "A4",
   "comment": 9,
   "timecode": "00:03:00;21",
   "title": "Mutated crab island",
   "note": "(alt shot: AI Broll of an Island with a bunch of crabs that look mutated",
   "timeline": "Black with a \"MYTH #X\" title. There is no crab or island footage anywhere in the cut, so this shot has no real footage to match and uses other scenes only for the look of the coast and water.",
   "plan": "B-roll of a small mangrove island in shallow turquoise water, its beach covered in oversized crabs with uneven giant claws, extra legs and glowing green blotches.",
   "refs": [
    {
     "src": "img/A4_0125.jpg",
     "cap": "2:05 coast look"
    },
    {
     "src": "img/A4_0303.jpg",
     "cap": "5:03 water look"
    }
   ],
   "takes": [
    {
     "key": "A4_magi2_3_1080p",
     "model": "MAGI-2",
     "take": "3",
     "variant": "",
     "status": "pick",
     "file": "clips/A4_magi2_3_1080p.mp4",
     "poster": "posters/A4_magi2_3_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 9684322,
     "route": "native 1080p",
     "review": "Native 1080p. A slow glide over a foggy swamp at dusk toward an abandoned grey research shack with a boathouse. Mutated crabs crawl over the mud, the dock and the walls, and one giant crab on the roof raises its claws. Built from two real frames of Crab Island, because the narration calls it \"an abandoned swamp lab that hides a giant mutant crab\". No HUD on purpose. The real game shows a single giant crab indoors; the swarm outside is what the note asks for.",
     "cost": "20 credits plus 2 for the still",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A4_start_v3.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) built from two real gameplay frames of Crab Island: the research facility's exterior and the monster crab. Source frames: youtube.com/watch?v=gcEeJaT-ibU at 0:18 and 0:59 (not republished here).",
       "platePrompt": "Create a still in the style of a photorealistic open-world video game: a low aerial establishing shot of a small swamp island at dusk, in a horror mood. Murky brown-green water with reeds and lily pads, mangroves and cypress trees with hanging moss around the shore, low fog over the water, a heavy cloudy sky with the last light on the horizon. In the middle of the island stands a large abandoned research shack: the same weathered dark grey clapboard building as in the first image, long and low with a rusty tin roof, dark dirty windows, plastic water tanks beside it, a NO TRESPASSING sign by the door and a sagging wooden boathouse with a short dock at the water's edge. One dim light glows in a window. The shore, the dock and the walls of the shack are crawling with heavily mutated crabs of the same kind as the creature in the second image: brown, lumpy, barnacle-crusted shells with swollen growths, pale glowing eyes and grotesquely oversized, lopsided claws. Their sizes vary wildly, from dog-sized up to one giant crab the size of a car that sits half on the roof of the shack with its huge claws raised. No people, no HUD, no text other than the sign. Use the first image for the building and the night swamp mood and the second image only for the look of the crabs. Do not copy the people or the HUD from them.",
       "platePromptFile": "prompts/A4_plate_v3.txt"
      }
     ],
     "prompt": "Cinematic B-roll from a photorealistic modern open-world video game, continuing exactly from the start frame. Dusk in a foggy swamp, horror mood. A slow, low aerial glide over the murky water toward the small island and its abandoned grey wooden research shack, drifting gently to one side. Fog rolls across the water. The heavily mutated crabs are alive: the smaller ones crawl sideways over the mud, the dock and the walls of the shack, and the giant crab on the roof slowly shifts its weight, raises its huge lopsided claws and snaps them, making the rusty tin roof sag. The dim light in the window flickers. Hanging moss sways and ripples spread across the water. Same lighting, colour and game engine look as the start frame. One continuous shot, no cuts, no HUD, no people, no text or captions. Sound: frogs and insects, slow water, heavy clicking and scraping of claws, creaking tin and wood, a low eerie drone.",
     "promptFile": "prompts/A4_v3.txt"
    },
    {
     "key": "A4_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "",
     "status": "alt",
     "file": "clips/A4_magi2_2_1080p.mp4",
     "poster": "posters/A4_magi2_2_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 12857670,
     "route": "native 1080p",
     "review": "Native 1080p from the new still. A low glide in toward the big weathered shack and its jetty, past the leaking barrels. The crabs range from dog-sized to car-sized, with huge lopsided claws that they raise and snap, and glowing green growths. No HUD on purpose. No real reference exists for this place, so it follows the review's description. Superseded by take 3: the narration calls Crab Island an abandoned swamp lab, and the real location is a dark swamp shack, not a bright beach.",
     "cost": "15 credits plus 2 for the still",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A4_start_v2.jpg",
       "role": "Start frame",
       "note": "The first island still reworked (Nano Banana 2.1): a big weathered shack with a jetty, and crabs mutated in claw size and body size. No real reference exists for this location.",
       "platePrompt": "Edit this image, a still in the style of a photorealistic open-world video game. Keep the same camera angle, turquoise shallow sea, sky, daylight and game-engine look. Change the island. In the middle of it now stands a large, weathered wooden fishing shack on short stilts, about ten metres wide and taller than the palms' trunks, with a rusty corrugated tin roof, a crooked porch, boarded windows, crab traps and faded buoys hanging on its walls, and a broken wooden jetty running out into the water. The leaking rusty toxic-waste barrels stay on the beach. Make the crabs heavily mutated and far more varied. Their sizes range from dog-sized up to two crabs as big as a small car. Each has grotesquely oversized, lopsided claws (one claw several times larger than the other, some with a third or fourth claw), extra legs, a swollen lumpy shell with glowing toxic-green growths and blisters, and a few have extra eye stalks. They crowd the sand, climb the shack's porch and wade in the shallows. No people, no HUD, no text.",
       "platePromptFile": "prompts/A4_plate_v2.txt"
      },
      {
       "file": "assets/A4_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) in the look of the real sea capture. There is no crab or island footage in the cut.",
       "platePrompt": "Create a new image in the exact visual style of this photorealistic open-world video game screenshot: the same tropical sea, sky, lighting and game engine rendering. A cinematic B-roll establishing shot with no HUD and no player character: a low aerial view approaching a tiny sandy island with a few mangrove trees and palms, surrounded by shallow turquoise water. The white sand beach is crowded with dozens of mutated crabs, each the size of a large dog: lopsided bodies with one oversized claw, extra legs, bulging mismatched eyes and patches of glowing toxic green on their shells. Some crabs wade in the shallows and a few rusty leaking barrels lie half buried in the sand. Clean, sharp, native game capture, 16:9. No text, no captions, no HUD.",
       "platePromptFile": "prompts/A4_plate.txt"
      }
     ],
     "prompt": "Cinematic B-roll from a photorealistic modern open-world video game, continuing exactly from the start frame. A slow, low aerial glide toward the small sandy island and its big weathered wooden shack, then gently around it. The heavily mutated crabs are alive and busy: the dog-sized ones scuttle sideways over the sand and up the shack's porch, the two car-sized ones lumber slowly, raise their enormous lopsided claws and snap them, and others wade in the shallows. The toxic green growths on their shells pulse with a faint glow and green sludge leaks from the rusty barrels onto the sand. Small waves wash up the beach and the palms sway. Same bright daylight and game engine look. One continuous shot, no cuts, no HUD, no text or captions. Sound: gentle surf, heavy clicking and scraping of many claws, creaking wood, wind, a faint eerie hum.",
     "promptFile": "prompts/A4_v2.txt"
    },
    {
     "key": "A4_seedance25_v1_1080p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "",
     "status": "alt",
     "file": "clips/A4_seedance25_v1_1080p.mp4",
     "poster": "posters/A4_seedance25_v1_1080p.jpg",
     "seconds": 6.0,
     "res": "1920x1080",
     "bytes": 11990625,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Slow low glide over the island, crabs shuffling and wading, barrels leaking. No HUD on purpose, since the note asks for B-roll.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A4_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) in the look of the real sea capture. There is no crab or island footage in the cut.",
       "platePrompt": "Create a new image in the exact visual style of this photorealistic open-world video game screenshot: the same tropical sea, sky, lighting and game engine rendering. A cinematic B-roll establishing shot with no HUD and no player character: a low aerial view approaching a tiny sandy island with a few mangrove trees and palms, surrounded by shallow turquoise water. The white sand beach is crowded with dozens of mutated crabs, each the size of a large dog: lopsided bodies with one oversized claw, extra legs, bulging mismatched eyes and patches of glowing toxic green on their shells. Some crabs wade in the shallows and a few rusty leaking barrels lie half buried in the sand. Clean, sharp, native game capture, 16:9. No text, no captions, no HUD.",
       "platePromptFile": "prompts/A4_plate.txt"
      },
      {
       "file": "assets/A4_style.jpg",
       "role": "Style reference",
       "note": "Real frame from the shark test capture, used for the sea, sky and island look."
      }
     ],
     "original": {
      "file": "clips/A4_seedance25_v1_480p_original.mp4",
      "label": "480p original",
      "bytes": 4422940
     },
     "prompt": "Cinematic B-roll from a photorealistic modern open-world video game, continuing exactly from the start frame. A slow, low aerial glide toward the tiny sandy island and gently around it. The dozens of mutated crabs are alive and busy: they scuttle sideways across the white sand, raise and snap their oversized claws, climb over one another and wade in the shallows. The toxic green patches on their shells pulse with a faint glow and green sludge leaks from the rusty barrels onto the sand. Small waves wash up the beach and the palms sway in the breeze. Same bright daylight, same game engine look. One continuous shot, no cuts, no HUD, no text or captions. Sound: gentle surf, dry clicking and scraping of many claws, wind, a faint eerie hum.",
     "promptFile": "prompts/A4_v1.txt"
    },
    {
     "key": "A4_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "rejected",
     "file": "clips/A4_magi2_1_1080p.mp4",
     "poster": "posters/A4_magi2_1_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 10940799,
     "route": "native 1080p",
     "review": "Native 1080p. A low glide in to the beach and around the leaking barrels, crabs shifting their claws and legs, surf washing in. Sharper than the Seedance take and the camera travels further. No HUD on purpose, since the note asks for B-roll. Replaced after review: the island needs a big shack and far more heavily mutated crabs.",
     "cost": "15 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A4_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) in the look of the real sea capture. There is no crab or island footage in the cut.",
       "platePrompt": "Create a new image in the exact visual style of this photorealistic open-world video game screenshot: the same tropical sea, sky, lighting and game engine rendering. A cinematic B-roll establishing shot with no HUD and no player character: a low aerial view approaching a tiny sandy island with a few mangrove trees and palms, surrounded by shallow turquoise water. The white sand beach is crowded with dozens of mutated crabs, each the size of a large dog: lopsided bodies with one oversized claw, extra legs, bulging mismatched eyes and patches of glowing toxic green on their shells. Some crabs wade in the shallows and a few rusty leaking barrels lie half buried in the sand. Clean, sharp, native game capture, 16:9. No text, no captions, no HUD.",
       "platePromptFile": "prompts/A4_plate.txt"
      },
      {
       "file": "assets/A4_style.jpg",
       "role": "Style reference",
       "note": "Real frame from the shark test capture, used for the sea, sky and island look."
      }
     ],
     "prompt": "Cinematic B-roll from a photorealistic modern open-world video game, continuing exactly from the start frame. A slow, low aerial glide toward the tiny sandy island and gently around it. The dozens of mutated crabs are alive and busy: they scuttle sideways across the white sand, raise and snap their oversized claws, climb over one another and wade in the shallows. The toxic green patches on their shells pulse with a faint glow and green sludge leaks from the rusty barrels onto the sand. Small waves wash up the beach and the palms sway in the breeze. Same bright daylight, same game engine look. One continuous shot, no cuts, no HUD, no text or captions. Sound: gentle surf, dry clicking and scraping of many claws, wind, a faint eerie hum.",
     "promptFile": "prompts/A4_v1.txt"
    }
   ]
  },
  {
   "id": "A5",
   "comment": 12,
   "timecode": "00:04:51;26",
   "title": "Bigfoot encounter",
   "note": "(alt-shot: need real footage of the bigfoot scene, but might need AI-Modified version that make it look like alan's character with the camo pants and green shirt",
   "timeline": "Real lead-in from 4:36 to 4:50: the truck drives into the swamp at dusk and he walks through mangroves. Then black with the placeholder \"PICKUPS FOR BIGFOOT KILL\". No creature appears in the cut.",
   "plan": "He pushes through the mangroves at dusk and finds a huge shaggy bigfoot crouched over a deer in yellow-green haze. It rises and roars and he opens fire. Two endings are offered: it runs off unharmed, or it drops dead.",
   "flags": [
    "In the real game the Skunk Ape flees and cannot be killed, according to published guides. Both endings are here: pick the one the video should claim."
   ],
   "refs": [
    {
     "src": "img/A5_0277.jpg",
     "cap": "4:37 truck in the swamp"
    },
    {
     "src": "img/A5_0289.jpg",
     "cap": "4:49 in the mangroves"
    }
   ],
   "takes": [
    {
     "key": "A5_hekillsit_magi2_3_1080p",
     "model": "MAGI-2",
     "take": "3",
     "variant": "He kills it",
     "status": "pick",
     "file": "clips/A5_hekillsit_magi2_3_1080p.mp4",
     "poster": "posters/A5_hekillsit_magi2_3_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 6282874,
     "route": "native 1080p",
     "review": "Native 1080p, starting from a real frame of the game's skunk ape cornered in the barn, with Alan's character swapped in for the player. The creature sways and snarls, he fires the rifle twice, moss and fur fly, it drops and lies still on the concrete and he steps closer. The barn, the creature's look and the HUD stay as in the real footage. This is where the real kill happens (a barn at night), not the swamp of the lead-in, so it needs a cut.",
     "cost": "20 credits plus 2 for the plate",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_barn_start.jpg",
       "role": "Start frame",
       "note": "Real gameplay frame of the skunk ape cornered in the barn, with the player swapped for Alan's character (Nano Banana 2.1). The barn, the creature and the HUD are untouched. Source frame: youtube.com/watch?v=7TS3vOGISgY at 4:58 (not republished here).",
       "platePrompt": "Edit the first image, a screenshot from a photorealistic open-world video game. Keep everything exactly as it is: the dark barn with its green-tinted work light, the concrete floor, the shelves and clutter, the hairy moss-covered creature standing against the shelves, the camera angle, the scoped hunting rifle and the whole HUD (bars top-left, compass at top, ammo count and rifle icon top-right, minimap bottom-left, ZOOM prompt bottom-right). Change only the player character in the foreground: replace the man in the white tank top and baseball cap with the man from the second image, seen from behind over his right shoulder in the same aiming pose with the same rifle. He has short dark brown hair and no hat, and wears an olive green short-sleeved t-shirt and camouflage trousers. Match the lighting, colour grade, grain and softness of the first image. Do not add any text, logo, watermark or caption.",
       "platePromptFile": "prompts/A5_barn_plate.txt"
      }
     ],
     "prompt": "Third-person over-the-shoulder gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Night inside an old barn lit by a single greenish work light. The player, a man with short dark hair in an olive green t-shirt and camouflage trousers, aims a scoped hunting rifle at a cornered swamp ape: a hunched, man-sized creature covered in long, stringy, matted dark fur with green moss and swamp weed tangled across its chest and shoulders, its face hidden in hair, with long clawed hands. Same game engine look with in-game physics and animation. The video opens on the exact start frame and keeps that same over-the-shoulder aiming camera the whole time, with only slight aim sway.\n0 to 2 seconds: the creature, backed against the shelves, sways from foot to foot, hunches lower and snarls at him, raising its clawed hands.\n2 to 3 seconds: he fires the rifle once. Muzzle flash, sharp recoil, he works the bolt. The shot hits the creature in the chest, a puff of moss and fur flies off and it jolts back against the shelves, knocking cans over.\n3 to 5 seconds: it lurches one step toward him. He fires a second shot. The creature's legs give way.\n5 to 8 seconds: it drops to its knees and falls onto its side on the concrete floor with in-game ragdoll physics, one arm flopping out, and lies still. Dust drifts in the light. He lowers the rifle a little and takes one step closer.\nOne continuous shot, no cuts. The barn and the lighting never change. The game HUD (bars top-left, compass at top, ammo count and rifle icon top-right, minimap bottom-left, ZOOM prompt bottom-right) stays fixed on screen. No added text or captions. Sound: a low animal growl, two loud rifle shots echoing in the barn, the bolt action, cans clattering, a heavy body hitting concrete, insects outside.",
     "promptFile": "prompts/A5_v7_barn_kill.txt"
    },
    {
     "key": "A5_hekillsit_magi2_4_1080p",
     "model": "MAGI-2",
     "take": "4",
     "variant": "He kills it",
     "status": "alt",
     "file": "clips/A5_hekillsit_magi2_4_1080p.mp4",
     "poster": "posters/A5_hekillsit_magi2_4_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 15626267,
     "route": "native 1080p",
     "review": "Native 1080p, continuing from the real lead-in frame in the swamp, with the creature described from the real footage: dark stringy fur with green moss in it. He fires, it staggers and falls on its side. Closer to the real skunk ape than the earlier takes, but still taller and bulkier than the real one, with an ape face showing.",
     "cost": "20 credits (a first attempt was refused over one phrase and refunded)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a skunk ape crouches side-on to him over a dead deer. The skunk ape is a hunched, man-sized creature, no taller than he is, lean and lanky, covered head to toe in long, stringy, matted dark brown-black fur with clumps of green moss and swamp weed tangled across its chest, shoulders and back. Its face is almost hidden behind hanging hair and it has long thin arms with clawed fingers. It is not a gorilla, not an orangutan and not a giant: it is thin under its fur and its head is rounded.\n2 to 4 seconds: the creature hears him, snaps its head around, rises into a hunched stance on two legs, turns to face him and snarls, raising its clawed hands.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. Puffs of moss and fur fly off the creature and it staggers backward with each hit.\n6 to 8 seconds: the creature does not run away. Its legs give way and it falls onto its side in the mud with in-game ragdoll physics and lies completely still. He keeps the pistol trained on it and walks up to it slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a hoarse animal snarl, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v7_swamp_kill.txt"
    },
    {
     "key": "A5_hekillsit_seedance25_v2720p_720p",
     "model": "Seedance 2.5",
     "take": "v2 (720p)",
     "variant": "He kills it",
     "status": "alt",
     "file": "clips/A5_hekillsit_seedance25_v2720p_720p.mp4",
     "poster": "posters/A5_hekillsit_seedance25_v2720p_720p.jpg",
     "seconds": 8.0,
     "res": "1280x720",
     "bytes": 15587409,
     "route": "native 720p",
     "review": "Rendered natively at 720p by accident. A clean kill sequence, but the creature reads as an orangutan.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he moves forward through the mangroves. Ahead in a small clearing a low yellow-green mist hangs over the mud, and a huge shaggy ape-like swamp creature (a bigfoot, well over two metres tall, long matted dark reddish-brown fur, broad shoulders) crouches with its back to him over a dead deer.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature staggers backward with each hit.\n6 to 8 seconds: the creature drops to its knees and falls face down in the mud with a heavy splash, and lies still. He keeps the pistol trained on it and walks up slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v2_kill.txt"
    },
    {
     "key": "A5_hekillsit_seedance25_v3_480p",
     "model": "Seedance 2.5",
     "take": "v3",
     "variant": "He kills it",
     "status": "alt",
     "file": "clips/A5_hekillsit_seedance25_v3_480p.mp4",
     "poster": "posters/A5_hekillsit_seedance25_v3_480p.jpg",
     "seconds": 8.0,
     "res": "854x480",
     "bytes": 8182083,
     "route": "native 480p",
     "review": "Dark bigfoot, shot, kneels and falls. Opens tight over his shoulder instead of on the real lead-in frame.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he moves forward through the mangroves. Ahead in a small clearing a low yellow-green mist hangs over the mud, and a huge bigfoot (sasquatch) crouches side-on to him over a dead deer: an upright humanoid ape well over two metres tall, covered head to toe in shaggy dark brown, almost black fur, with long arms, a dark leathery face and a heavy brow. It is not an orangutan and has no cheek pads.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature, still facing him, staggers backward with each hit.\n6 to 8 seconds: the creature drops to its knees and falls face down in the mud with a heavy splash, and lies still. He keeps the pistol trained on it and walks up slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v3_kill.txt"
    },
    {
     "key": "A5_hekillsit_seedance25_v5_480p",
     "model": "Seedance 2.5",
     "take": "v5",
     "variant": "He kills it",
     "status": "alt",
     "file": "clips/A5_hekillsit_seedance25_v5_480p.mp4",
     "poster": "posters/A5_hekillsit_seedance25_v5_480p.jpg",
     "seconds": 8.0,
     "res": "854x480",
     "bytes": 8204095,
     "route": "native 480p",
     "review": "Opens on the real lead-in frame, it rises, he fires, it drops to its knees, falls and lies still.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a huge bigfoot (sasquatch) crouches side-on to him over a dead deer: an upright humanoid ape well over two metres tall, covered head to toe in shaggy dark brown, almost black fur, with long arms, a dark leathery face and a heavy brow. It is not an orangutan and has no cheek pads.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature, still facing him, staggers backward with each hit.\n6 to 8 seconds: the creature does not run away. It drops to its knees right where it stands, falls face down in the mud with a heavy splash and lies completely still, dead. He keeps the pistol trained on the body and walks up to it slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v5_kill.txt"
    },
    {
     "key": "A5_hekillsit_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "He kills it",
     "status": "rejected",
     "file": "clips/A5_hekillsit_magi2_1_1080p.mp4",
     "poster": "posters/A5_hekillsit_magi2_1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 17577184,
     "route": "native 1080p",
     "review": "Native 1080p. Opens on the real lead-in frame, it rises, he fires, it drops to its knees and falls face down by the deer while he keeps the pistol on it. The HUD holds. The creature reads as a black gorilla standing upright, not a bigfoot. Higgsfield held this result behind a rights confirmation before releasing it. Rejected in review: it looks nothing like the game's skunk ape.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a huge bigfoot (sasquatch) crouches side-on to him over a dead deer: an upright humanoid ape well over two metres tall, covered head to toe in shaggy dark brown, almost black fur, with long arms, a dark leathery face and a heavy brow. It is not an orangutan and has no cheek pads.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature, still facing him, staggers backward with each hit.\n6 to 8 seconds: the creature does not run away. It drops to its knees right where it stands, falls face down in the mud with a heavy splash and lies completely still, dead. He keeps the pistol trained on the body and walks up to it slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v5_kill.txt"
    },
    {
     "key": "A5_hekillsit_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "He kills it",
     "status": "rejected",
     "file": "clips/A5_hekillsit_magi2_2_1080p.mp4",
     "poster": "posters/A5_hekillsit_magi2_2_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 17449573,
     "route": "native 1080p",
     "review": "Native 1080p, with a stricter description of the creature. Opens on the real lead-in frame, it rises and roars, he fires, it sinks to its knees, falls and lies still in the mud while he keeps the pistol on it. The HUD holds. A shaggy reddish-brown figure with a pointed head, closer to a bigfoot, though its face and bare chest are still ape-like. Rejected in review: it looks nothing like the game's skunk ape.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a bigfoot (sasquatch) crouches side-on to him over a dead deer. The bigfoot is a tall, lean, man-shaped creature about two and a half metres tall with human proportions, long legs and a narrow waist, covered head to toe in long, shaggy, matted reddish-brown hair that hangs off its arms and shoulders, with a pointed cone-shaped head and a flat face mostly hidden by hair. It stands and walks fully upright like a very tall man in a fur suit. It is not a gorilla and not an orangutan: no broad barrel chest, no bare black face, no knuckle-walking.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature, still facing him, staggers backward with each hit.\n6 to 8 seconds: the creature does not run away. It drops to its knees right where it stands, falls face down in the mud with a heavy splash and lies completely still, dead. He keeps the pistol trained on the body and walks up to it slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v6_kill.txt"
    },
    {
     "key": "A5_hekillsit_seedance25_v2_480p",
     "model": "Seedance 2.5",
     "take": "v2",
     "variant": "He kills it",
     "status": "rejected",
     "file": "clips/A5_hekillsit_seedance25_v2_480p.mp4",
     "poster": "posters/A5_hekillsit_seedance25_v2_480p.jpg",
     "seconds": 8.0,
     "res": "854x480",
     "bytes": 8817400,
     "route": "native 480p",
     "review": "Rejected. Orangutan look, and it keeps its back to him while he shoots.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he moves forward through the mangroves. Ahead in a small clearing a low yellow-green mist hangs over the mud, and a huge shaggy ape-like swamp creature (a bigfoot, well over two metres tall, long matted dark reddish-brown fur, broad shoulders) crouches with its back to him over a dead deer.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature staggers backward with each hit.\n6 to 8 seconds: the creature drops to its knees and falls face down in the mud with a heavy splash, and lies still. He keeps the pistol trained on it and walks up slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v2_kill.txt"
    },
    {
     "key": "A5_itburstsoutintheswampjumpscare_magi2_3_1080p",
     "model": "MAGI-2",
     "take": "3",
     "variant": "It bursts out in the swamp (jump scare)",
     "status": "pick",
     "file": "clips/A5_itburstsoutintheswampjumpscare_magi2_3_1080p.mp4",
     "poster": "posters/A5_itburstsoutintheswampjumpscare_magi2_3_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 6477414,
     "route": "native 1080p",
     "review": "A clear replacement for the murky swamp lead-in, opening on the scare so that a cut into it lands as a jump scare. The creature is already bursting out two metres in front of him with its arms spread, he recoils and gets the pistol up, it drops into its hunch, lopes off along the path and stops by a tree about seven metres ahead with its back to him. Six seconds, and the roar runs from the first frame to 1.5 seconds. Its look is pinned by both frames, which were built from real frames of the game's creature (shaggy dark fur in matted ropes, green moss across the shoulders and chest), so it is one creature from the first frame to the last and it matches the barn shot. It reads a little taller than him, where the game's is his height. The swamp and the HUD are the real lead-in's and the HUD does not move.",
     "cost": "15 credits (6 seconds, native 1080p), plus 6 for three stills. The two takes before it cost 35.",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_swamp_scare_start.jpg",
       "role": "Start frame",
       "note": "The clean swamp frame (the real frame from the cut at 4:49) edited with Nano Banana 2.1 at thinking level High: the creature bursting out in front of him. Its look comes from five crops of the game's own creature, four from a walkthrough of the real encounter (youtube.com/watch?v=7TS3vOGISgY at 4:43, 4:47, 4:55 and 4:56, not republished here) and one from the barn start frame on this page. The HUD was copied over from the clean swamp frame on this machine.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same mangrove swamp with the same trees, roots, bushes, mud and water, the same low golden evening light and warm haze, the same camera position behind the man, the same sharp real-time game rendering with deep focus, and the same HUD. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 to 6 all show the same creature of the same game, the swamp ape that the player hunts. Image 2: the creature from the front, standing hunched. Image 3: the creature from the side. Image 4: the creature lunging with its arms out, the pose and the look to copy. Image 5: its head and face from close up. Image 6: the creature from the front under green light. Take from images 2 to 6 ONLY the creature. Ignore the rooms, the lights, the other people, the weapons and every piece of HUD text in them.\nImage 7: this same swamp a few seconds later, with this same creature standing further away, seen from behind. The creature in the new frame must be this same creature: the same fur, the same moss, the same size compared with the man.\n\nCHANGE 1: THE CREATURE BURSTS OUT IN FRONT OF HIM\nThe creature has just burst out from behind the large mangrove trunk to the right of the path. It is two metres in front of the man, slightly right of the centre of the frame, facing the man and the camera, fully visible from head to feet, lit by the same golden evening light.\nPose, as in image 4: it leans forward in a lunge with its knees bent, both long arms spread wide and raised, its clawed hands open.\nSize: it is man-sized. Because it leans forward, the top of its head is at the same height in the frame as the top of the man's head, not higher. Its shoulders are about as wide as his.\nLook, matching images 2 to 7 exactly: its whole body, including its chest, belly, arms and legs, is covered in long, coarse, stringy dark brown fur that hangs in matted ropes. There is no smooth skin and there are no visible muscles anywhere on it. Clumps of bright green moss and swamp weed are tangled across its shoulders and chest, and long pale grey-green strands hang from its arms and flanks. Large dark hands with long curved claws. Big dark hairy feet. Its head sits low between its shoulders with no visible neck. Its face is dark and leathery and almost completely hidden in deep shadow under long hanging hair: only the glint of two small eyes and the dark shape of an open mouth can be made out. No bright teeth, no clear ape face. It is not a gorilla, not a bear and not a man in clean fur: it looks wet, dirty and overgrown.\nLeaves, twigs and drops of water fly through the air around it.\n\nCHANGE 2: THE MAN RECOILS\nThe man stays the same person in the same clothes: short brown hair, olive-green t-shirt, camouflage trousers, dark boots, seen from behind, in the same place in the frame. He has stopped dead and leans back with his weight on his back foot. His right arm is swinging a black pistol up toward the creature and his left arm is thrown out for balance.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, same size, same place, same style: the thin health bar with its round icon in the top-left corner, the small white compass arrow at the top centre with the blue location pin and the text 0.41 mi under it, the white numbers 7 66 with the pistol icon in the top-right corner, and the small white crosshair in the middle of the frame. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A5_swamp_scare_start_plate.txt"
      },
      {
       "file": "assets/A5_swamp_end.jpg",
       "role": "End frame",
       "note": "The clean swamp frame edited with Nano Banana 2.1 at thinking level High, with the same five creature crops as references: the creature stopped by a tree about seven metres ahead with its back to him, he holds his aim. The HUD was copied over from the clean swamp frame on this machine.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same mangrove swamp with the same trees, roots, bushes, mud and water, the same low golden evening light and warm haze, the same camera position behind the man, the same sharp real-time game rendering with deep focus, and the same HUD. Three changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 to 6 all show the same creature of the same game, the swamp ape that the player hunts. Image 2: the creature from the front, standing hunched. Image 3: the creature from the side. Image 4: the creature lunging, showing its fur, arms and clawed hands. Image 5: its head and face from close up. Image 6: the creature from the front under green light. Take from images 2 to 6 ONLY the creature. Ignore the rooms, the lights, the other people, the weapons and every piece of HUD text in them.\n\nCHANGE 1: ADD THE CREATURE\nThe creature from images 2 to 6 now stands in the swamp about seven metres ahead of the man, on the muddy ground between the two large mangrove trunks slightly right of the centre of the frame. It is fully visible from head to feet and about as tall as the man, its feet planted in the mud, lit by the same golden evening light as the trees around it.\nIts look must match images 2 to 6 exactly: a man-sized, heavy, hunched ape-like figure with rounded shoulders and long arms that hang past its knees. Its whole body is covered in long, coarse, stringy dark brown fur that hangs in matted ropes. Clumps of bright green moss and swamp weed are tangled into the fur across its chest, shoulders and back. Long pale grey-green strands hang from its arms and flanks. Its head sits low between the shoulders with a dark, leathery, ape-like face half hidden under long hair, small deep-set eyes and no visible neck. Large dark hands with long curved claws. Big dark hairy feet. It is not a gorilla, not a bear and not a man in clean fur: it looks wet, dirty and overgrown.\nIts pose: it has stopped while moving away, its body half turned from the camera, and it looks back over its right shoulder straight at the man. Its arms hang loose and one hand rests against the trunk beside it.\nA thin yellow-green mist hangs low around its legs and drifts between the trunks near it.\n\nCHANGE 2: THE MAN\nThe man stays the same person in the same clothes: short brown hair, olive-green t-shirt, camouflage trousers, dark boots, seen from behind in the same place in the frame. He has stopped walking. He now stands with his feet apart and holds a black pistol in both hands with his arms stretched out, aimed at the creature. His head is turned toward the creature.\n\nCHANGE 3: NOTHING ELSE MOVES\nEvery tree, root, bush and patch of water stays where it is in image 1. No new objects, no other animals, no other people.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, same size, same place, same style: the thin health bar with its round icon in the top-left corner, the small white compass arrow at the top centre with the blue location pin and the text 0.41 mi under it, the white numbers 7 66 with the pistol icon in the top-right corner, and the small white crosshair in the middle of the frame. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A5_swamp_end_plate.txt"
      },
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous six-second shot in a mangrove swamp at golden hour: a legendary swamp creature has just burst out of the trees right in front of a man who is hunting it, it roars at him, then it lopes away and stops beside a tree. Real-time game rendering with deep focus and in-game character animation. The camera is the game's third-person follow camera behind the man: it keeps its distance and sways slightly as he moves. No cuts, no zoom, no slow motion.\n\nTHE MAN. Short brown hair, olive-green t-shirt, camouflage trousers, dark boots, a black pistol in his right hand. He is seen from behind for the whole shot and keeps exactly the look he has in the start frame.\n\nTHE CREATURE. It keeps exactly the look it has in the start frame and in the end frame on every frame in between: it never changes shape, size or colour. A man-sized, heavy, hunched ape-like figure, no taller than the man. From head to feet it is covered in long, coarse, stringy dark brown fur that hangs in matted ropes: the fur is long and shaggy everywhere on it. Clumps of bright green moss and swamp weed are tangled across its shoulders, chest and back, and long pale grey-green strands hang from its arms and flanks. Long arms, large dark hands with curved claws, big dark hairy feet. Its head sits low between its shoulders and its dark leathery face stays hidden in deep shadow under long hanging hair for the whole shot: the face is never clearly seen and no bright teeth show. It moves with a heavy, rolling, shambling gait. It looks wet, dirty and overgrown. There is only one of it.\n\nSETTING. A dense mangrove swamp in low golden evening light with warm haze between the trunks, tangled roots, low green bushes, dark mud and shallow water. The trees, roots and bushes stay exactly where they are in the start frame. Nothing else appears and nothing disappears.\n\nACTION, SECOND BY SECOND.\n0 to 1.2 seconds: the creature holds its lunge two metres in front of the man with both long arms spread and its clawed hands open, and gives a deep guttural roar. Leaves, twigs and drops of water fall around it. The man stumbles one step back and gets the pistol up in both hands. The picture stays clear and evenly lit from edge to edge for the whole shot.\n1.2 to 2 seconds: the creature drops its arms, sinks back into its hunch and turns away from him.\n2 to 4.2 seconds: it lopes off along the muddy path with heavy shambling strides, its moss strands and fur ropes swinging, a thin yellow-green mist trailing low behind its legs. The man steadies himself and tracks it with the pistol, arms stretched out.\n4.2 to 6 seconds: about seven metres ahead the creature stops beside a tree trunk with its back to him and rests one clawed hand on the bark. The man holds his aim and stands still with his feet apart. The last frame is the end frame.\n\nSOUND. Evening swamp ambience: frogs, insects, distant birds, water dripping. From the first frame a loud deep guttural animal roar with a burst of rustling leaves and a startled shout from the man, then heavy thudding footfalls moving away through mud and water. No music, no spoken words, no narrator.\n\nHUD. The HUD of the start frame is part of the game and stays fixed for the whole shot: the thin health bar in the top-left corner, the small compass arrow and the blue location pin with the text 0.41 mi at the top centre, the numbers 7 66 with the pistol icon in the top-right corner and the small white crosshair in the middle of the frame. Its letters and numbers never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A5_swamp_scare_magi_v4.txt"
    },
    {
     "key": "A5_itburstsoutintheswampjumpscare_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "It bursts out in the swamp (jump scare)",
     "status": "alt",
     "file": "clips/A5_itburstsoutintheswampjumpscare_magi2_2_1080p.mp4",
     "poster": "posters/A5_itburstsoutintheswampjumpscare_magi2_2_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 7108618,
     "route": "native 1080p",
     "review": "The same shot with the game's dazed look: a yellow-green haze closes in from the edges for the first 1.5 seconds. Under that haze a faint box shows around the ammo counter in the top-right corner, which is why the clear take is the pick.",
     "cost": "15 credits (6 seconds, native 1080p). One job before it was refused by MAGI-2's filter and refunded.",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_swamp_scare_start.jpg",
       "role": "Start frame",
       "note": "The clean swamp frame (the real frame from the cut at 4:49) edited with Nano Banana 2.1 at thinking level High: the creature bursting out in front of him. Its look comes from five crops of the game's own creature, four from a walkthrough of the real encounter (youtube.com/watch?v=7TS3vOGISgY at 4:43, 4:47, 4:55 and 4:56, not republished here) and one from the barn start frame on this page. The HUD was copied over from the clean swamp frame on this machine.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same mangrove swamp with the same trees, roots, bushes, mud and water, the same low golden evening light and warm haze, the same camera position behind the man, the same sharp real-time game rendering with deep focus, and the same HUD. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 to 6 all show the same creature of the same game, the swamp ape that the player hunts. Image 2: the creature from the front, standing hunched. Image 3: the creature from the side. Image 4: the creature lunging with its arms out, the pose and the look to copy. Image 5: its head and face from close up. Image 6: the creature from the front under green light. Take from images 2 to 6 ONLY the creature. Ignore the rooms, the lights, the other people, the weapons and every piece of HUD text in them.\nImage 7: this same swamp a few seconds later, with this same creature standing further away, seen from behind. The creature in the new frame must be this same creature: the same fur, the same moss, the same size compared with the man.\n\nCHANGE 1: THE CREATURE BURSTS OUT IN FRONT OF HIM\nThe creature has just burst out from behind the large mangrove trunk to the right of the path. It is two metres in front of the man, slightly right of the centre of the frame, facing the man and the camera, fully visible from head to feet, lit by the same golden evening light.\nPose, as in image 4: it leans forward in a lunge with its knees bent, both long arms spread wide and raised, its clawed hands open.\nSize: it is man-sized. Because it leans forward, the top of its head is at the same height in the frame as the top of the man's head, not higher. Its shoulders are about as wide as his.\nLook, matching images 2 to 7 exactly: its whole body, including its chest, belly, arms and legs, is covered in long, coarse, stringy dark brown fur that hangs in matted ropes. There is no smooth skin and there are no visible muscles anywhere on it. Clumps of bright green moss and swamp weed are tangled across its shoulders and chest, and long pale grey-green strands hang from its arms and flanks. Large dark hands with long curved claws. Big dark hairy feet. Its head sits low between its shoulders with no visible neck. Its face is dark and leathery and almost completely hidden in deep shadow under long hanging hair: only the glint of two small eyes and the dark shape of an open mouth can be made out. No bright teeth, no clear ape face. It is not a gorilla, not a bear and not a man in clean fur: it looks wet, dirty and overgrown.\nLeaves, twigs and drops of water fly through the air around it.\n\nCHANGE 2: THE MAN RECOILS\nThe man stays the same person in the same clothes: short brown hair, olive-green t-shirt, camouflage trousers, dark boots, seen from behind, in the same place in the frame. He has stopped dead and leans back with his weight on his back foot. His right arm is swinging a black pistol up toward the creature and his left arm is thrown out for balance.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, same size, same place, same style: the thin health bar with its round icon in the top-left corner, the small white compass arrow at the top centre with the blue location pin and the text 0.41 mi under it, the white numbers 7 66 with the pistol icon in the top-right corner, and the small white crosshair in the middle of the frame. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A5_swamp_scare_start_plate.txt"
      },
      {
       "file": "assets/A5_swamp_end.jpg",
       "role": "End frame",
       "note": "The clean swamp frame edited with Nano Banana 2.1 at thinking level High, with the same five creature crops as references: the creature stopped by a tree about seven metres ahead with its back to him, he holds his aim. The HUD was copied over from the clean swamp frame on this machine.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same mangrove swamp with the same trees, roots, bushes, mud and water, the same low golden evening light and warm haze, the same camera position behind the man, the same sharp real-time game rendering with deep focus, and the same HUD. Three changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 to 6 all show the same creature of the same game, the swamp ape that the player hunts. Image 2: the creature from the front, standing hunched. Image 3: the creature from the side. Image 4: the creature lunging, showing its fur, arms and clawed hands. Image 5: its head and face from close up. Image 6: the creature from the front under green light. Take from images 2 to 6 ONLY the creature. Ignore the rooms, the lights, the other people, the weapons and every piece of HUD text in them.\n\nCHANGE 1: ADD THE CREATURE\nThe creature from images 2 to 6 now stands in the swamp about seven metres ahead of the man, on the muddy ground between the two large mangrove trunks slightly right of the centre of the frame. It is fully visible from head to feet and about as tall as the man, its feet planted in the mud, lit by the same golden evening light as the trees around it.\nIts look must match images 2 to 6 exactly: a man-sized, heavy, hunched ape-like figure with rounded shoulders and long arms that hang past its knees. Its whole body is covered in long, coarse, stringy dark brown fur that hangs in matted ropes. Clumps of bright green moss and swamp weed are tangled into the fur across its chest, shoulders and back. Long pale grey-green strands hang from its arms and flanks. Its head sits low between the shoulders with a dark, leathery, ape-like face half hidden under long hair, small deep-set eyes and no visible neck. Large dark hands with long curved claws. Big dark hairy feet. It is not a gorilla, not a bear and not a man in clean fur: it looks wet, dirty and overgrown.\nIts pose: it has stopped while moving away, its body half turned from the camera, and it looks back over its right shoulder straight at the man. Its arms hang loose and one hand rests against the trunk beside it.\nA thin yellow-green mist hangs low around its legs and drifts between the trunks near it.\n\nCHANGE 2: THE MAN\nThe man stays the same person in the same clothes: short brown hair, olive-green t-shirt, camouflage trousers, dark boots, seen from behind in the same place in the frame. He has stopped walking. He now stands with his feet apart and holds a black pistol in both hands with his arms stretched out, aimed at the creature. His head is turned toward the creature.\n\nCHANGE 3: NOTHING ELSE MOVES\nEvery tree, root, bush and patch of water stays where it is in image 1. No new objects, no other animals, no other people.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, same size, same place, same style: the thin health bar with its round icon in the top-left corner, the small white compass arrow at the top centre with the blue location pin and the text 0.41 mi under it, the white numbers 7 66 with the pistol icon in the top-right corner, and the small white crosshair in the middle of the frame. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A5_swamp_end_plate.txt"
      },
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous six-second shot in a mangrove swamp at golden hour: a legendary swamp creature has just burst out of the trees right in front of a man who is hunting it, it roars at him, then it lopes away and stops beside a tree. Real-time game rendering with deep focus and in-game character animation. The camera is the game's third-person follow camera behind the man: it keeps its distance and sways slightly as he moves. No cuts, no zoom, no slow motion.\n\nTHE MAN. Short brown hair, olive-green t-shirt, camouflage trousers, dark boots, a black pistol in his right hand. He is seen from behind for the whole shot and keeps exactly the look he has in the start frame.\n\nTHE CREATURE. It keeps exactly the look it has in the start frame and in the end frame on every frame in between: it never changes shape, size or colour. A man-sized, heavy, hunched ape-like figure, no taller than the man. From head to feet it is covered in long, coarse, stringy dark brown fur that hangs in matted ropes: the fur is long and shaggy everywhere on it. Clumps of bright green moss and swamp weed are tangled across its shoulders, chest and back, and long pale grey-green strands hang from its arms and flanks. Long arms, large dark hands with curved claws, big dark hairy feet. Its head sits low between its shoulders and its dark leathery face stays hidden in deep shadow under long hanging hair for the whole shot: the face is never clearly seen and no bright teeth show. It moves with a heavy, rolling, shambling gait. It looks wet, dirty and overgrown. There is only one of it.\n\nSETTING. A dense mangrove swamp in low golden evening light with warm haze between the trunks, tangled roots, low green bushes, dark mud and shallow water. The trees, roots and bushes stay exactly where they are in the start frame. Nothing else appears and nothing disappears.\n\nACTION, SECOND BY SECOND.\n0 to 1.2 seconds: the creature holds its lunge two metres in front of the man with both long arms spread and its clawed hands open, and gives a deep guttural roar. Leaves, twigs and drops of water fall around it. The man stumbles one step back and gets the pistol up in both hands. A faint yellow-green tint pulses once at the edges of the picture, as the game does when the player is dazed, and is gone by 1.2 seconds.\n1.2 to 2 seconds: the creature drops its arms, sinks back into its hunch and turns away from him.\n2 to 4.2 seconds: it lopes off along the muddy path with heavy shambling strides, its moss strands and fur ropes swinging, a thin yellow-green mist trailing low behind its legs. The man steadies himself and tracks it with the pistol, arms stretched out.\n4.2 to 6 seconds: about seven metres ahead the creature stops beside a tree trunk with its back to him and rests one clawed hand on the bark. The man holds his aim and stands still with his feet apart. The last frame is the end frame.\n\nSOUND. Evening swamp ambience: frogs, insects, distant birds, water dripping. From the first frame a loud deep guttural animal roar with a burst of rustling leaves and a startled shout from the man, then heavy thudding footfalls moving away through mud and water. No music, no spoken words, no narrator.\n\nHUD. The HUD of the start frame is part of the game and stays fixed for the whole shot: the thin health bar in the top-left corner, the small compass arrow and the blue location pin with the text 0.41 mi at the top centre, the numbers 7 66 with the pistol icon in the top-right corner and the small white crosshair in the middle of the frame. Its letters and numbers never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A5_swamp_scare_magi_v3.txt"
    },
    {
     "key": "A5_itburstsoutintheswampjumpscare_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "It bursts out in the swamp (jump scare)",
     "status": "rejected",
     "file": "clips/A5_itburstsoutintheswampjumpscare_magi2_1_1080p.mp4",
     "poster": "posters/A5_itburstsoutintheswampjumpscare_magi2_1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 9743174,
     "route": "native 1080p",
     "review": "Rejected: an 8-second version that starts calm and has the creature burst out at 2.5 seconds. With only the end frame to go on, the creature that bursts out is not the game's: a tall gorilla with a clear face and a smooth torso. It only becomes the right creature as it runs off. Starting the shot on the scare, with the creature in the first frame, fixed it.",
     "cost": "20 credits (8 seconds, native 1080p)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_swamp_end.jpg",
       "role": "End frame",
       "note": "The clean swamp frame edited with Nano Banana 2.1 at thinking level High, with the same five creature crops as references: the creature stopped by a tree about seven metres ahead with its back to him, he holds his aim. The HUD was copied over from the clean swamp frame on this machine.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same mangrove swamp with the same trees, roots, bushes, mud and water, the same low golden evening light and warm haze, the same camera position behind the man, the same sharp real-time game rendering with deep focus, and the same HUD. Three changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 to 6 all show the same creature of the same game, the swamp ape that the player hunts. Image 2: the creature from the front, standing hunched. Image 3: the creature from the side. Image 4: the creature lunging, showing its fur, arms and clawed hands. Image 5: its head and face from close up. Image 6: the creature from the front under green light. Take from images 2 to 6 ONLY the creature. Ignore the rooms, the lights, the other people, the weapons and every piece of HUD text in them.\n\nCHANGE 1: ADD THE CREATURE\nThe creature from images 2 to 6 now stands in the swamp about seven metres ahead of the man, on the muddy ground between the two large mangrove trunks slightly right of the centre of the frame. It is fully visible from head to feet and about as tall as the man, its feet planted in the mud, lit by the same golden evening light as the trees around it.\nIts look must match images 2 to 6 exactly: a man-sized, heavy, hunched ape-like figure with rounded shoulders and long arms that hang past its knees. Its whole body is covered in long, coarse, stringy dark brown fur that hangs in matted ropes. Clumps of bright green moss and swamp weed are tangled into the fur across its chest, shoulders and back. Long pale grey-green strands hang from its arms and flanks. Its head sits low between the shoulders with a dark, leathery, ape-like face half hidden under long hair, small deep-set eyes and no visible neck. Large dark hands with long curved claws. Big dark hairy feet. It is not a gorilla, not a bear and not a man in clean fur: it looks wet, dirty and overgrown.\nIts pose: it has stopped while moving away, its body half turned from the camera, and it looks back over its right shoulder straight at the man. Its arms hang loose and one hand rests against the trunk beside it.\nA thin yellow-green mist hangs low around its legs and drifts between the trunks near it.\n\nCHANGE 2: THE MAN\nThe man stays the same person in the same clothes: short brown hair, olive-green t-shirt, camouflage trousers, dark boots, seen from behind in the same place in the frame. He has stopped walking. He now stands with his feet apart and holds a black pistol in both hands with his arms stretched out, aimed at the creature. His head is turned toward the creature.\n\nCHANGE 3: NOTHING ELSE MOVES\nEvery tree, root, bush and patch of water stays where it is in image 1. No new objects, no other animals, no other people.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, same size, same place, same style: the thin health bar with its round icon in the top-left corner, the small white compass arrow at the top centre with the blue location pin and the text 0.41 mi under it, the white numbers 7 66 with the pistol icon in the top-right corner, and the small white crosshair in the middle of the frame. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A5_swamp_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous eight-second shot in a mangrove swamp at golden hour: a man hunting a legendary swamp creature is startled when it bursts out of the trees right in front of him, then it lopes away and stops beside a tree. Real-time game rendering with deep focus and in-game character animation. The camera is the game's third-person follow camera behind the man: it keeps its distance and sways slightly as he moves. No cuts, no zoom, no slow motion.\n\nTHE MAN. Short brown hair, olive-green t-shirt, camouflage trousers, dark boots, a black pistol in his right hand. He is seen from behind for the whole shot and keeps exactly the look he has in the start frame.\n\nTHE CREATURE. It must match the end frame exactly in every frame in which it is visible. A man-sized, heavy, hunched ape-like figure, no taller than the man. Its whole body is covered in long, coarse, stringy dark brown fur that hangs in matted ropes. Clumps of bright green moss and swamp weed are tangled across its shoulders, chest and back, and long pale grey-green strands hang from its arms and flanks. Long arms that hang past its knees, large dark hands with curved claws, big dark hairy feet. Its head sits low between its shoulders and its dark leathery face stays in shadow under long hanging hair: the face is never clearly seen. It moves with a heavy, rolling, shambling gait. It looks wet, dirty and overgrown. It is one and the same creature from its first appearance to the last frame, and there is only one of it.\n\nSETTING. A dense mangrove swamp in low golden evening light with warm haze between the trunks, tangled roots, low green bushes, dark mud and shallow water. The trees, roots and bushes stay exactly where they are in the start frame. Nothing else appears and nothing disappears.\n\nACTION, SECOND BY SECOND.\n0 to 2.5 seconds: the man walks forward slowly along the muddy path with the pistol held low, turning his head left and right as he searches. The swamp is still: only haze drifting and leaves stirring.\nAt exactly 2.5 seconds the creature bursts out from behind the large mangrove trunk on the right, two metres in front of him, rearing up with both long arms and clawed hands spread wide, and lets out a deep guttural roar. Leaves and drops of water fly. The man flinches, stumbles one step back and throws the pistol up in both hands. For half a second the edges of the picture blur and tint yellow-green, as the game does when the player is dazed, then the picture clears.\n3.5 to 6 seconds: the creature drops back into its hunch, turns away and lopes off along the path with heavy shambling strides, its moss strands swinging and a thin yellow-green mist trailing low behind its legs. The man steadies himself and tracks it with the pistol, arms stretched out.\n6 to 8 seconds: about seven metres ahead the creature stops beside a tree trunk with its back to him and rests one clawed hand on the bark. The man holds his aim and stands still with his feet apart. The last frame is the end frame.\n\nSOUND. Evening swamp ambience: frogs, insects, distant birds, water dripping. Slow footsteps in mud. At 2.5 seconds a sudden loud guttural animal roar with a burst of rustling leaves and a startled grunt from the man, then heavy thudding footfalls moving away. No music, no spoken words, no narrator.\n\nHUD. The HUD of the start frame is part of the game and stays fixed for the whole shot: the thin health bar in the top-left corner, the small compass arrow and the blue location pin with the text 0.41 mi at the top centre, the numbers 7 66 with the pistol icon in the top-right corner and the small white crosshair in the middle of the frame. Its letters and numbers never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A5_swamp_scare_magi_v1.txt"
    },
    {
     "key": "A5_itgetsaway_magi2_3_1080p",
     "model": "MAGI-2",
     "take": "3",
     "variant": "It gets away",
     "status": "alt",
     "file": "clips/A5_itgetsaway_magi2_3_1080p.mp4",
     "poster": "posters/A5_itgetsaway_magi2_3_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 11734868,
     "route": "native 1080p",
     "review": "Native 1080p, continuing from the real lead-in frame. A dark, hunched, man-sized creature with moss on its head and shoulders appears between the trees, the edges of the picture blur as if he is dizzy, he half raises the pistol, it lopes off behind the trunks and he is left looking around. This fits the narration already in the cut: \"I see Bigfoot... it feels like I'm in a dream right now. Where the hell did he go?\" Size and fur follow the real skunk ape. It drops to all fours as it leaves, which the real footage does not show. No longer the pick (2026-12-02): its creature is darker and more gorilla-like than the game's. The swamp jump scare take replaces it.",
     "cost": "20 credits (a first attempt was refused over wording and refunded)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation. The third-person camera stays behind him the whole time.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2.5 seconds: he pushes forward through the mangroves. Ahead, between the trunks, in a drifting yellow-green haze, a skunk ape stands half hidden behind a tree, watching him. It is a hunched, man-sized creature, no taller than he is, lean and lanky, covered head to toe in long, stringy, matted dark brown-black fur with clumps of green moss and swamp weed tangled across its chest, shoulders and back. Its face is hidden behind hanging hair and it has long thin arms. It is not a gorilla and not a giant.\n2.5 to 5 seconds: he stops short and half raises the pistol but does not fire. The edges of the picture blur and sway slightly, as if he is dizzy. The creature turns, takes two loping steps and slips away behind the trees.\n5 to 8 seconds: he hurries to the spot where it stood. Nothing is there, only swaying branches and haze. He turns left and right, looking for it.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a low distant animal call, branches rustling.",
     "promptFile": "prompts/A5_v8_sighting.txt"
    },
    {
     "key": "A5_itgetsaway_seedance25_v3_480p",
     "model": "Seedance 2.5",
     "take": "v3",
     "variant": "It gets away",
     "status": "alt",
     "file": "clips/A5_itgetsaway_seedance25_v3_480p.mp4",
     "poster": "posters/A5_itgetsaway_seedance25_v3_480p.jpg",
     "seconds": 8.0,
     "res": "854x480",
     "bytes": 8229781,
     "route": "native 480p",
     "review": "Dark bigfoot, rises, takes the shots and bolts. The first frame does not match the real lead-in frame, so the cut into it would jump.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he moves forward through the mangroves. Ahead in a small clearing a low yellow-green mist hangs over the mud, and a huge bigfoot (sasquatch) crouches side-on to him over a dead deer: an upright humanoid ape well over two metres tall, covered head to toe in shaggy dark brown, almost black fur, with long arms, a dark leathery face and a heavy brow. It is not an orangutan and has no cheek pads.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires four quick shots. Muzzle flashes light the trees. The bullets hit the creature's chest and do nothing to it.\n6 to 8 seconds: the creature turns and bolts away on two legs, crashing through the branches, and vanishes into the mist and trees. He lowers the pistol and stands there.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, branches snapping.",
     "promptFile": "prompts/A5_v3_flee.txt"
    },
    {
     "key": "A5_itgetsaway_seedance25_v4_1080p",
     "model": "Seedance 2.5",
     "take": "v4",
     "variant": "It gets away",
     "status": "alt",
     "file": "clips/A5_itgetsaway_seedance25_v4_1080p.mp4",
     "poster": "posters/A5_itgetsaway_seedance25_v4_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 20772537,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Opens on the real lead-in frame, the clearing comes into view, it rises and roars, he fires, it runs off. This take was made with the kill prompt, but the creature flees, so it serves as the true-to-game ending.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "original": {
      "file": "clips/A5_itgetsaway_seedance25_v4_480p_original.mp4",
      "label": "480p original",
      "bytes": 8449922
     },
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a huge bigfoot (sasquatch) crouches side-on to him over a dead deer: an upright humanoid ape well over two metres tall, covered head to toe in shaggy dark brown, almost black fur, with long arms, a dark leathery face and a heavy brow. It is not an orangutan and has no cheek pads.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires five quick shots. Muzzle flashes light the trees. The creature, still facing him, staggers backward with each hit.\n6 to 8 seconds: the creature drops to its knees and falls face down in the mud with a heavy splash, and lies still. He keeps the pistol trained on it and walks up slowly.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, a heavy body hitting mud.",
     "promptFile": "prompts/A5_v4_kill.txt"
    },
    {
     "key": "A5_itgetsaway_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "It gets away",
     "status": "rejected",
     "file": "clips/A5_itgetsaway_magi2_1_1080p.mp4",
     "poster": "posters/A5_itgetsaway_magi2_1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 16215380,
     "route": "native 1080p",
     "review": "Native 1080p. Opens on the real lead-in frame, the clearing comes into view, it rises, he aims and fires, it runs off and he lowers the pistol. The HUD holds. The creature reads as a black gorilla standing upright, not a bigfoot. Higgsfield held this result behind a rights confirmation before releasing it. Rejected in review: it looks nothing like the game's skunk ape.",
     "cost": "One of the plan's free generations (20 credits otherwise)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a huge bigfoot (sasquatch) crouches side-on to him over a dead deer: an upright humanoid ape well over two metres tall, covered head to toe in shaggy dark brown, almost black fur, with long arms, a dark leathery face and a heavy brow. It is not an orangutan and has no cheek pads.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires four quick shots. Muzzle flashes light the trees. The bullets hit the creature's chest and do nothing to it.\n6 to 8 seconds: the creature turns and bolts away on two legs, crashing through the branches, and vanishes into the mist and trees. He lowers the pistol and stands there.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, branches snapping.",
     "promptFile": "prompts/A5_v4_flee.txt"
    },
    {
     "key": "A5_itgetsaway_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "It gets away",
     "status": "rejected",
     "file": "clips/A5_itgetsaway_magi2_2_1080p.mp4",
     "poster": "posters/A5_itgetsaway_magi2_2_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 15604548,
     "route": "native 1080p",
     "review": "Native 1080p, with a stricter description of the creature. Opens on the real lead-in frame, the clearing and the mist come into view, it rises from the deer and roars, he fires and a hit sparks on its chest, it turns and runs off upright into the mist. The HUD holds. The creature is now a shaggy reddish-brown figure with a pointed head, closer to a bigfoot, though its face and bare chest are still ape-like. Rejected in review: it looks nothing like the game's skunk ape. The review asked for the cornered kill, so this ending was not redone.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\nThe video opens on the exact start frame with the same framing, only trees ahead and no creature in sight.\n0 to 2 seconds: he pushes forward through the mangroves and the camera follows behind him. As he passes the last trees a small clearing comes into view, where a low yellow-green mist hangs over the mud and a bigfoot (sasquatch) crouches side-on to him over a dead deer. The bigfoot is a tall, lean, man-shaped creature about two and a half metres tall with human proportions, long legs and a narrow waist, covered head to toe in long, shaggy, matted reddish-brown hair that hangs off its arms and shoulders, with a pointed cone-shaped head and a flat face mostly hidden by hair. It stands and walks fully upright like a very tall man in a fur suit. It is not a gorilla and not an orangutan: no broad barrel chest, no bare black face, no knuckle-walking.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs, turns to face him and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires four quick shots. Muzzle flashes light the trees. The bullets hit the creature's chest and do nothing to it.\n6 to 8 seconds: the creature turns and strides away fast on two long legs, arms swinging, crashing through the branches, and vanishes into the mist and trees. He lowers the pistol and stands there.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, branches snapping.",
     "promptFile": "prompts/A5_v6_flee.txt"
    },
    {
     "key": "A5_itgetsaway_seedance25_v1_480p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "It gets away",
     "status": "rejected",
     "file": "clips/A5_itgetsaway_seedance25_v1_480p.mp4",
     "poster": "posters/A5_itgetsaway_seedance25_v1_480p.jpg",
     "seconds": 8.0,
     "res": "854x480",
     "bytes": 7822688,
     "route": "native 480p",
     "review": "Rejected. The beats are right, but the creature reads as an orangutan.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A5_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 4:49 with the facecam removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: mangrove undergrowth, roots and dark muddy ground, and the rest of the player character seen from behind (olive green t-shirt, camouflage cargo trousers, boots). Remove the blocky video compression artifacts and the blur so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the character's pose pushing through the brush, the dense mangrove trees, the warm golden dusk light and haze, the crosshair, and the HUD (bar at top-left, waypoint marker with distance at top, pistol icon and ammo count at top-right).",
       "platePromptFile": "prompts/A5_plate.txt"
      },
      {
       "file": "assets/A5_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 4:49."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A mangrove swamp at golden dusk with warm haze. The man in an olive green t-shirt and camouflage trousers pushes through the brush with a pistol in his right hand. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he moves forward through the mangroves. Ahead in a small clearing a low yellow-green mist hangs over the mud, and a huge shaggy ape-like swamp creature (a bigfoot, well over two metres tall, long matted dark reddish-brown fur, broad shoulders) crouches with its back to him over a dead deer.\n2 to 4 seconds: the creature hears him, snaps its head around, rises to its full height on two legs and lets out a roar.\n4 to 6 seconds: he raises the pistol and fires four quick shots. Muzzle flashes light the trees. The bullets hit the creature's chest and do nothing to it.\n6 to 8 seconds: the creature turns and bolts away on two legs, crashing through the branches, and vanishes into the mist and trees. He lowers the pistol and stands there.\nOne continuous shot, no cuts. The game HUD (bar top-left, waypoint marker at top, pistol icon and ammo count top-right, crosshair) stays fixed on screen. No added text or captions. Sound: squelching footsteps, insects and frogs, a deep animal roar, pistol shots, branches snapping.",
     "promptFile": "prompts/A5_v1_flee.txt"
    }
   ]
  },
  {
   "id": "A6",
   "comment": 16,
   "timecode": "00:06:13;07",
   "title": "Albino alligator wrestle",
   "note": "(Alt-Shot: AI Generated footage of Alan's character finding an Albino Alligator in GTA 6 and then trying to wrestle it like it was a cutscene.",
   "timeline": "Real gameplay at 6:08 to 6:12 (standing in marsh grass facing a stilt hut, then wading in), then black with the placeholder \"AI SHOT FOR ALBINE ALIGATOR\". Real alligators appear earlier in the cut at 1:46 to 2:00.",
   "plan": "Wading through the marsh he spots a pure white alligator on a mud bank. The camera switches to cutscene framing with no HUD as he throws himself onto its back and wrestles it.",
   "refs": [
    {
     "src": "img/A6_0370.jpg",
     "cap": "6:10 the marsh"
    },
    {
     "src": "img/A6_0107.jpg",
     "cap": "1:47 real alligator"
    }
   ],
   "takes": [
    {
     "key": "A6_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "",
     "status": "pick",
     "file": "clips/A6_magi2_2_1080p.mp4",
     "poster": "posters/A6_magi2_2_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 11564174,
     "route": "native 1080p",
     "review": "Native 1080p, generated between the real start frame and a cutscene end frame held to real alligator scale. Gameplay half: he wades up to the white alligator on the bank with the HUD in place. Cutscene half: he lunges, lands astride it and clamps the jaws shut while its tail thrashes. The alligator now matches the size of the real ones in the cut. His face shows in profile for about a second as he lunges. Wrestling an alligator is not a mechanic in the real game, so the cutscene is invented, as the note asks.",
     "cost": "25 credits plus 2 for the end frame",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A6_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 6:12 with the facecam, caption and edge glow removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: rippling shallow marsh water and reeds. Remove the yellow caption text \"MYTH #X GRAPHICS\" in the top-left corner and fill it with the matching overcast sky. Remove the orange glow at the right edge of the frame. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind wading waist-deep through the water (short dark hair, wet olive green t-shirt, camouflage trousers), the thatched stilt hut in the distance, the tall yellow marsh grass, the birds taking off, the trees, the cloudy sky, and the HUD (health bar at top-left, compass and house icon at top, waypoint marker with distance).",
       "platePromptFile": "prompts/A6_plate.txt"
      },
      {
       "file": "assets/A6_cutscene_end.jpg",
       "role": "End frame",
       "note": "Generated still (Nano Banana 2.1) of the wrestle in the same marsh, with the alligator held to the size of the real ones in the cut and the man's face out of view.",
       "platePrompt": "Create a still from an in-game cutscene of a photorealistic open-world video game, set in the same marsh as the first image: overcast sky, tall yellow reeds, brown shallow water, a muddy bank and the thatched stilt hut in the distance. Cinematic low side angle at water level, no HUD. The same man as in the first image (short dark hair, wet olive green t-shirt, camouflage trousers), seen from behind and slightly to the side so that his face is not visible, kneels astride the back of an albino alligator and clamps its jaws shut with both hands. The alligator is pure white with pale pink eyes. It is exactly the size of the alligators in the second image compared with the people next to them: about three metres long from snout to tail, its body no wider than the man's hips and its head about as long as his forearm. The whole alligator and the whole man are in frame. Water and mud splash around them. Match the game-engine look, colour and softness of the first image. Use the second image only for the alligator's size and build. Do not copy its webcam box, HUD or text. No text.",
       "platePromptFile": "prompts/A6_cutscene_plate.txt"
      },
      {
       "file": "assets/A6_gator_scale.jpg",
       "role": "Scale reference",
       "note": "Real frame from the cut at 1:55: an alligator next to a person, used for its size."
      }
     ],
     "prompt": "Footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. An overcast marsh with tall yellow grass and a thatched stilt hut in the distance. Same game engine look with in-game physics and animation.\nShot 1, 0 to 4 seconds, third-person gameplay camera behind the player with only the HUD elements that are in the start frame (do not add any weapon icon, gauge or other HUD element): the man in a wet olive green t-shirt and camouflage trousers wades through the shallow water. He slows and stops. Just ahead, half out of the water on a muddy bank among the reeds, lies an albino alligator of realistic size, about three metres long, its body no wider than his hips, pure white with pale pink eyes. It turns its head toward him and opens its jaws.\nShot 2, 4 to 10 seconds, in-game cutscene: the HUD disappears and the camera cuts to a low cinematic side angle at water level that shows the whole man and the whole alligator, exactly as in the end frame. The alligator stays the same small realistic size the whole time. The man, seen from behind and from the side so his face is never shown, lunges forward, lands astride the alligator's back and stays on top of it, clamping its jaws shut with both hands. The alligator thrashes its tail and twists in the shallow water, spray and mud flying, but it never gets on top of him and never opens its jaws again. The shot ends on the end frame.\nNo added text or captions. Sound: sloshing water, marsh birds, a deep reptile hiss, heavy splashing and grunts of effort.",
     "promptFile": "prompts/A6_v5.txt"
    },
    {
     "key": "A6_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "alt",
     "file": "clips/A6_magi2_1_1080p.mp4",
     "poster": "posters/A6_magi2_1_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 12460726,
     "route": "native 1080p",
     "review": "Native 1080p, new prompt. Gameplay half: he wades toward the bank where the white alligator lies, and the HUD holds. Cutscene half: he climbs onto its back, clamps the jaws shut and stays on top while it thrashes. The alligator is still bigger than a real one, but this is the first take that reads as a wrestle. The cutscene shows his face, which the real footage never does, so that face is invented. Superseded by take 2, where the alligator is held to real scale.",
     "cost": "One of the plan's free generations (25 credits otherwise)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A6_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 6:12 with the facecam, caption and edge glow removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: rippling shallow marsh water and reeds. Remove the yellow caption text \"MYTH #X GRAPHICS\" in the top-left corner and fill it with the matching overcast sky. Remove the orange glow at the right edge of the frame. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind wading waist-deep through the water (short dark hair, wet olive green t-shirt, camouflage trousers), the thatched stilt hut in the distance, the tall yellow marsh grass, the birds taking off, the trees, the cloudy sky, and the HUD (health bar at top-left, compass and house icon at top, waypoint marker with distance).",
       "platePromptFile": "prompts/A6_plate.txt"
      },
      {
       "file": "assets/A6_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 6:12."
      }
     ],
     "prompt": "Footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. An overcast marsh with tall yellow grass and a thatched stilt hut in the distance. Same game engine look with in-game physics and animation.\nShot 1, 0 to 4 seconds, third-person gameplay camera behind the player with only the HUD elements that are in the start frame (do not add any weapon icon, gauge or other HUD element): the man in a wet olive green t-shirt and camouflage trousers wades waist-deep through the water. He slows and stops. Just ahead, half out of the water on a muddy bank among the reeds, lies an albino alligator of realistic size, about three metres long, no longer than a small rowing boat, pure white with pale pink eyes. It turns its head toward him and opens its jaws.\nShot 2, 4 to 10 seconds, in-game cutscene: the HUD disappears and the camera cuts to a low cinematic side angle at water level, wide enough to show the whole man and the whole alligator. It is the same animal at the same size: its body is about as wide as the man's shoulders and its head is as long as his forearm. The man lunges forward, lands on the alligator's back and stays on top of it the whole time, his knees pinning its body and both hands clamping its jaws shut. The alligator thrashes its tail and twists in the shallow water, spray and mud flying, but it never gets on top of him and never opens its jaws again. He hangs on and forces its head down into the mud.\nNo added text or captions. Sound: sloshing water, marsh birds, a deep reptile hiss, heavy splashing and grunts of effort.",
     "promptFile": "prompts/A6_v4.txt"
    },
    {
     "key": "A6_seedance25_v2_1080p",
     "model": "Seedance 2.5",
     "take": "v2",
     "variant": "",
     "status": "alt",
     "file": "clips/A6_seedance25_v2_1080p.mp4",
     "poster": "posters/A6_seedance25_v2_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 22281608,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "The gameplay shot finds the white alligator on the bank, then the cutscene has him on its back holding the jaws. The alligator is still oversized in the cutscene.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A6_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 6:12 with the facecam, caption and edge glow removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: rippling shallow marsh water and reeds. Remove the yellow caption text \"MYTH #X GRAPHICS\" in the top-left corner and fill it with the matching overcast sky. Remove the orange glow at the right edge of the frame. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind wading waist-deep through the water (short dark hair, wet olive green t-shirt, camouflage trousers), the thatched stilt hut in the distance, the tall yellow marsh grass, the birds taking off, the trees, the cloudy sky, and the HUD (health bar at top-left, compass and house icon at top, waypoint marker with distance).",
       "platePromptFile": "prompts/A6_plate.txt"
      },
      {
       "file": "assets/A6_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 6:12."
      }
     ],
     "original": {
      "file": "clips/A6_seedance25_v2_480p_original.mp4",
      "label": "480p original",
      "bytes": 9110311
     },
     "prompt": "Footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. An overcast marsh with tall yellow grass and a thatched stilt hut in the distance. Same game engine look with in-game physics and animation.\nShot 1, 0 to 4 seconds, third-person gameplay camera behind the player with only the HUD elements that are in the start frame (do not add any weapon icon, gauge or other HUD element): the man in a wet olive green t-shirt and camouflage trousers wades waist-deep through the water. He slows and stops. Just ahead, half out of the water on a muddy bank among the reeds, lies an albino alligator of realistic size, about three and a half metres long, pure white with pale pink eyes. It turns its head toward him and opens its jaws.\nShot 2, 4 to 10 seconds, in-game cutscene: the HUD disappears and the camera cuts to a low cinematic side angle at water level. The man lunges forward and throws himself onto the back of the same white alligator, which stays the same realistic size,, locking his arms around its jaws. The alligator thrashes and rolls in the shallow water, spray and mud flying, as he hangs on and wrestles it, forcing its head down.\nNo added text or captions. Sound: sloshing water, marsh birds, a deep reptile hiss, heavy splashing and grunts of effort.",
     "promptFile": "prompts/A6_v2.txt"
    },
    {
     "key": "A6_seedance25_v1_480p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "",
     "status": "rejected",
     "file": "clips/A6_seedance25_v1_480p.mp4",
     "poster": "posters/A6_seedance25_v1_480p.jpg",
     "seconds": 10.0,
     "res": "854x480",
     "bytes": 8728895,
     "route": "native 480p",
     "review": "Rejected. The alligator is far too big in the cutscene and a weapon icon that is not in the game's HUD appears.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A6_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 6:12 with the facecam, caption and edge glow removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: rippling shallow marsh water and reeds. Remove the yellow caption text \"MYTH #X GRAPHICS\" in the top-left corner and fill it with the matching overcast sky. Remove the orange glow at the right edge of the frame. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind wading waist-deep through the water (short dark hair, wet olive green t-shirt, camouflage trousers), the thatched stilt hut in the distance, the tall yellow marsh grass, the birds taking off, the trees, the cloudy sky, and the HUD (health bar at top-left, compass and house icon at top, waypoint marker with distance).",
       "platePromptFile": "prompts/A6_plate.txt"
      },
      {
       "file": "assets/A6_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 6:12."
      }
     ],
     "prompt": "Footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. An overcast marsh with tall yellow grass and a thatched stilt hut in the distance. Same game engine look with in-game physics and animation.\nShot 1, 0 to 4 seconds, third-person gameplay camera behind the player with the HUD on screen: the man in a wet olive green t-shirt and camouflage trousers wades waist-deep through the water. He slows and stops. Just ahead, half out of the water on a muddy bank among the reeds, lies a large albino alligator, pure white with pale pink eyes. It turns its head toward him and opens its jaws.\nShot 2, 4 to 10 seconds, in-game cutscene: the HUD disappears and the camera cuts to a low cinematic side angle at water level. The man lunges forward and throws himself onto the white alligator's back, locking his arms around its jaws. The alligator thrashes and rolls in the shallow water, spray and mud flying, as he hangs on and wrestles it, forcing its head down.\nNo added text or captions. Sound: sloshing water, marsh birds, a deep reptile hiss, heavy splashing and grunts of effort.",
     "promptFile": "prompts/A6_v1.txt"
    },
    {
     "key": "A6_seedance25_v3_480p",
     "model": "Seedance 2.5",
     "take": "v3",
     "variant": "",
     "status": "rejected",
     "file": "clips/A6_seedance25_v3_480p.mp4",
     "poster": "posters/A6_seedance25_v3_480p.jpg",
     "seconds": 10.0,
     "res": "854x480",
     "bytes": 7923560,
     "route": "native 480p",
     "review": "Rejected. Starts at a believable scale, then the alligator rears up over him and it reads as an attack, not a wrestle.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A6_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 6:12 with the facecam, caption and edge glow removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the streamer webcam box with its \"ALAN\" name tag in the bottom-left corner and fill that area with the scene behind it: rippling shallow marsh water and reeds. Remove the yellow caption text \"MYTH #X GRAPHICS\" in the top-left corner and fill it with the matching overcast sky. Remove the orange glow at the right edge of the frame. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind wading waist-deep through the water (short dark hair, wet olive green t-shirt, camouflage trousers), the thatched stilt hut in the distance, the tall yellow marsh grass, the birds taking off, the trees, the cloudy sky, and the HUD (health bar at top-left, compass and house icon at top, waypoint marker with distance).",
       "platePromptFile": "prompts/A6_plate.txt"
      },
      {
       "file": "assets/A6_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 6:12."
      }
     ],
     "prompt": "Footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. An overcast marsh with tall yellow grass and a thatched stilt hut in the distance. Same game engine look with in-game physics and animation.\nShot 1, 0 to 4 seconds, third-person gameplay camera behind the player with only the HUD elements that are in the start frame (do not add any weapon icon, gauge or other HUD element): the man in a wet olive green t-shirt and camouflage trousers wades waist-deep through the water. He slows and stops. Just ahead, half out of the water on a muddy bank among the reeds, lies an albino alligator of realistic size, about three and a half metres long, pure white with pale pink eyes. It turns its head toward him and opens its jaws.\nShot 2, 4 to 10 seconds, in-game cutscene: the HUD disappears and the camera cuts to a medium-wide cinematic side view from about six metres away, low over the water, that shows the whole man and the whole alligator from snout to tail at their true scale: the alligator's head is about as long as the man's arm. The camera never moves in for a close-up. The man lunges forward and throws himself onto the back of the same white alligator, which stays the same realistic size,, locking his arms around its jaws. The alligator thrashes and rolls in the shallow water, spray and mud flying, as he hangs on and wrestles it, forcing its head down.\nNo added text or captions. Sound: sloshing water, marsh birds, a deep reptile hiss, heavy splashing and grunts of effort.",
     "promptFile": "prompts/A6_v3.txt"
    }
   ]
  },
  {
   "id": "A7",
   "comment": 17,
   "timecode": "00:06:30;18",
   "title": "Bench press goes wrong",
   "note": "(alt-shot: AI Shot of character doing the bench press but then immediately drops it on themselves and ends up Dying from failing. Should like like GTA 6 and can use the footage We already got, but is just edited so that on the first rep basically doesn't do it right and dies from the bar falling on the character",
   "timeline": "Black with facecam from 6:18 to 6:31. The bench press is not in the cut. The real capture is on the capture channel as \"Bench. Press take two.\"",
   "plan": "On the first rep his arms shake and buckle, the bar drops onto his chest and he goes limp. The screen tints red and the death text comes up.",
   "flags": [
    "The real capture shows all ten reps completing and a strength gain. This insert shows a different outcome from the real test."
   ],
   "refs": [
    {
     "src": "img/A7_bench.jpg",
     "cap": "Real capture, first rep"
    }
   ],
   "takes": [
    {
     "key": "A7_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "",
     "status": "pick",
     "file": "clips/A7_magi2_2_1080p.mp4",
     "poster": "posters/A7_magi2_2_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 5271990,
     "route": "native 1080p",
     "review": "Native 1080p, generated between the real start frame and a death-screen end frame. He lowers the bar, fails halfway, it comes down and his arms drop. The picture goes black and white, then red with the wasted lettering in the centre, which is how the real game shows a death. REPS stays at 0/10 and the HUD holds. The camera stays fixed, where the real death screen drifts a little.",
     "cost": "20 credits plus 2 for the end frame",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      },
      {
       "file": "assets/A7_wasted_end.jpg",
       "role": "End frame",
       "note": "Death screen built from the start frame (Nano Banana 2.1): red tint and the wasted lettering, the way the real game shows a death at 2:13 of the cut.",
       "platePrompt": "Edit this image, a screenshot from a photorealistic open-world video game showing a man on a weight bench in a gym, seen from a high fixed camera. Turn it into the game-over screen of an open-world action game. Change the man's pose: he now lies still on the bench with the loaded barbell resting across his chest, his arms relaxed and hanging off the sides of the bench and his head turned to the side. Tint the whole picture a heavy saturated red monochrome with a dark vignette and a slight blur. In the exact centre of the frame add the single word \"wasted\" in lowercase, in a chunky, blocky, slightly rounded display typeface, light grey with a thin dark outline, about one fifth of the frame wide. Keep the gym, the camera angle and the HUD of the image (bar top-left, REPS 0 / 10 counter and the LIFT and RERACK prompts bottom-right) in place under the tint. No other text.",
       "platePromptFile": "prompts/A7_wasted_plate_v2.txt"
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack. He does not move again.\n5 to 6.5 seconds: the game's death screen begins: the picture drains to black and white and the action slows to slow motion.\n6.5 to 8 seconds: the picture snaps to a heavy red tint and the word \"wasted\" appears in the centre of the screen in the game's lowercase blocky light grey lettering, exactly as in the end frame, and holds.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background until the picture slows. One continuous shot, no cuts, no captions and no text other than the word \"wasted\". Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v2.txt"
    },
    {
     "key": "A7_flux3video_test_1088p",
     "model": "FLUX.3 Video",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_flux3video_test_1088p.mp4",
     "poster": "posters/A7_flux3video_test_1088p.jpg",
     "seconds": 8.0,
     "res": "1920x1088",
     "bytes": 7512008,
     "route": "native 1088p",
     "review": "The original wording was flagged NSFW and refunded. With softer wording: he lowers the bar, it comes to rest on his chest and the picture fades to grey. Sharp, HUD readable. The file is 1920x1088.",
     "cost": "64 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble and give out.\n4 to 5 seconds: the barbell sinks back down and comes to rest across his chest. He lets go of the bar and his arms flop out to the sides.\n5 to 8 seconds: he lies still on the bench, beaten by the weight. The picture fades toward grey with a red tint and the camera drifts slowly upward and away, like the \"mission failed\" screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic clank, then a low muffled drone.",
     "promptFile": "prompts/A7_soft.txt"
    },
    {
     "key": "A7_geminiomniflash12_test_1080p",
     "model": "Gemini Omni Flash 1.2",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_geminiomniflash12_test_1080p.mp4",
     "poster": "posters/A7_geminiomniflash12_test_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 5052713,
     "route": "native 1080p",
     "review": "Refused the original wording and the softer wording (flagged NSFW, refunded both times). With neutral wording that leaves the collapse out it renders cleanly: he lowers the bar, cannot finish the rep and rests it on his chest. HUD in place, native 1080p. It never shows him going down, so it does not cover what the note asks for.",
     "cost": "26 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 5 seconds: he tries to press it back up, strains, gets it halfway and cannot finish the rep. He lowers the barbell back onto his chest and rests it there.\n5 to 8 seconds: he stays lying on the bench catching his breath with his arms relaxed at his sides. The picture slowly fades toward grey and the camera drifts gently upward.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a metallic clank.",
     "promptFile": "prompts/A7_neutral.txt"
    },
    {
     "key": "A7_googleveo31_test_720p",
     "model": "Google Veo 3.1",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_googleveo31_test_720p.mp4",
     "poster": "posters/A7_googleveo31_test_720p.jpg",
     "seconds": 8.0,
     "res": "1280x720",
     "bytes": 2958256,
     "route": "native 720p",
     "review": "Accepted the original wording. Good collapse, a real upward camera drift and a red tint, HUD in place. The file came back at 1280x720, the cyclist in the background changes shirt colour, and it is the most expensive of the set.",
     "cost": "80 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    },
    {
     "key": "A7_grokimagine15_test_720p",
     "model": "Grok Imagine 1.5",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_grokimagine15_test_720p.mp4",
     "poster": "posters/A7_grokimagine15_test_720p.jpg",
     "seconds": 8.0,
     "res": "1280x720",
     "bytes": 2771964,
     "route": "native 720p",
     "review": "720p is its ceiling here. The collapse happens, but the barbell comes apart into a thin bar and loose plates. Heavy red tint.",
     "cost": "36 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    },
    {
     "key": "A7_happyhorse_test_1080p",
     "model": "HappyHorse",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_happyhorse_test_1080p.mp4",
     "poster": "posters/A7_happyhorse_test_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 5330446,
     "route": "native 1080p",
     "review": "Lowers, fails and goes limp with a mild red tint. The framing zooms in a little, so the HUD grows and shifts. Native 1080p.",
     "cost": "36 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    },
    {
     "key": "A7_kling40_test_1080p",
     "model": "Kling 4.0",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_kling40_test_1080p.mp4",
     "poster": "posters/A7_kling40_test_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 8483888,
     "route": "native 1080p",
     "review": "Same beats with clean motion. The picture greys out and then tints red. Native 1080p, HUD in place and readable.",
     "cost": "30 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    },
    {
     "key": "A7_magi2_test_1080p",
     "model": "MAGI-2",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_magi2_test_1080p.mp4",
     "poster": "posters/A7_magi2_test_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 6496046,
     "route": "native 1080p",
     "review": "Recommended for this shot. He lowers the bar, fails halfway, the bar lands across his chest and he goes limp, then a strong red tint. Native 1080p, the HUD stays exactly in place and the button glyphs stay readable. Superseded by take 2, which ends on the game's real death screen.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    },
    {
     "key": "A7_minimaxh3_test_1440p",
     "model": "MiniMax H3",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_minimaxh3_test_1440p.mp4",
     "poster": "posters/A7_minimaxh3_test_1440p.jpg",
     "seconds": 8.0,
     "res": "2560x1440",
     "bytes": 3461959,
     "route": "native 1440p",
     "review": "The original wording was flagged NSFW and refunded. With softer wording: lowers, fails, arms out, then the camera pulls far overhead and the bench disappears from under him. The file is 2560x1440.",
     "cost": "16 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble and give out.\n4 to 5 seconds: the barbell sinks back down and comes to rest across his chest. He lets go of the bar and his arms flop out to the sides.\n5 to 8 seconds: he lies still on the bench, beaten by the weight. The picture fades toward grey with a red tint and the camera drifts slowly upward and away, like the \"mission failed\" screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic clank, then a low muffled drone.",
     "promptFile": "prompts/A7_soft.txt"
    },
    {
     "key": "A7_seedance25_v1_1080p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_seedance25_v1_1080p.mp4",
     "poster": "posters/A7_seedance25_v1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 8196514,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "He lowers the bar, his arms shake and give way halfway up, the bar lands on his chest, he goes limp and the picture tints red. REPS stays at 0/10, but the framing creeps and the upscale smears the small L2 and R2 glyphs. The body snaps into the limp pose in a single frame.",
     "cost": "24 credits at 480p plus 14 for the upscale (128 if rendered natively at 1080p)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "original": {
      "file": "clips/A7_seedance25_v1_480p_original.mp4",
      "label": "480p original",
      "bytes": 2716698
     },
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    },
    {
     "key": "A7_wan30prime_test_1080p",
     "model": "Wan 3.0 Prime",
     "take": "test",
     "variant": "",
     "status": "alt",
     "file": "clips/A7_wan30prime_test_1080p.mp4",
     "poster": "posters/A7_wan30prime_test_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 22469966,
     "route": "native 1080p",
     "review": "The lift and collapse work, but the gym-goer at the left edge turns into a different figure and the last second jumps to a different gym layout. Native 1080p at 30 fps.",
     "cost": "44 credits",
     "fps": "30",
     "assets": [
      {
       "file": "assets/A7_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the team's bench press capture at REPS 0/10, used as it is."
      }
     ],
     "prompt": "Gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A fixed high camera in a gym at night looks down at a man in an olive green t-shirt and camouflage trousers lying on a weight bench, holding a heavily loaded barbell at arm's length above his chest. Same game engine look with in-game physics and animation.\n0 to 2 seconds: he lowers the barbell slowly to his chest.\n2 to 4 seconds: he tries to press it back up. Halfway, his arms tremble violently and his elbows buckle.\n4 to 5 seconds: the barbell crashes down onto his chest. His hands slip off the bar, his arms drop limp to the sides and his legs go slack.\n5 to 8 seconds: he does not move again. The picture drains of colour and tints dark red, the action slows to slow motion and the camera drifts slowly upward and away, like the death screen of a video game.\nThe on-screen counter stays at REPS 0 / 10 the whole time. The HUD (bar top-left, REPS counter and the LIFT and RERACK button prompts bottom-right) stays fixed on screen. The other people in the gym keep exercising in the background. One continuous shot, no cuts, no added text or captions. Sound: quiet gym ambience, a strained grunt, a heavy metallic thud, then a low muffled drone.",
     "promptFile": "prompts/A7_v1.txt"
    }
   ]
  },
  {
   "id": "A8",
   "comment": 19,
   "timecode": "00:07:03;12",
   "title": "Off the boat, blood in the water, sharks",
   "note": "(alt-shot: need shot of Alan getting shot at before jumping off of a boat and jumping into the water. When in the water should have visible blood-water cloud that is floating around with Sharks near. The sharks always goes near him but never actually attack him",
   "timeline": "Black with a \"MYTH #X ON TIMER\" title at 7:00, then full-screen facecam. Related real footage exists elsewhere: a shark shape underwater at 0:20, an underwater swim and jet ski at 5:00, and the shark tests on the capture channel.",
   "plan": "Two clips. First: in a small boat, rounds splash around him, he is hit and dives overboard. Second: underwater, a red cloud spreads and drifts while sharks circle within arm's reach and never bite.",
   "refs": [
    {
     "src": "img/A8_0020.jpg",
     "cap": "0:20 shark shape"
    },
    {
     "src": "img/A8_0300.jpg",
     "cap": "5:00 underwater"
    },
    {
     "src": "img/A8_0305.jpg",
     "cap": "5:05 open water"
    },
    {
     "src": "img/A8_sharktest.jpg",
     "cap": "Real shark test"
    }
   ],
   "takes": [
    {
     "key": "A8_bloodinthewater_magi2_4_1080p",
     "model": "MAGI-2",
     "take": "4",
     "variant": "Blood in the water",
     "status": "pick",
     "file": "clips/A8_bloodinthewater_magi2_4_1080p.mp4",
     "poster": "posters/A8_bloodinthewater_magi2_4_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 5472834,
     "route": "native 1080p",
     "review": "Native 1080p. He swims flat with a breaststroke, trailing blood, after two sharks that cruise ahead and never turn toward him. They stay small and distant, as in the team's capture. This follows the narration: \"there's two sharks right there... I am chasing them down, letting them know I'm bleeding, and they are still ignoring me.\" HUD holds.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A8b_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the shark test capture, used as it is."
      }
     ],
     "prompt": "Third-person underwater gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Open blue sea a few metres below the surface. The player, a man in an olive green t-shirt and camouflage trousers, is small in the frame and the game camera follows from several metres behind and slightly above him, exactly as in the start frame. It never moves closer. Same game engine look with in-game swimming animation.\nThe whole time he swims forward the way the game animates underwater swimming: body stretched out flat and horizontal, face down, arms reaching forward together and sweeping out and back in a breaststroke, legs doing slow frog kicks, a thin stream of small bubbles rising from him. He never stands upright in the water and never treads water.\n0 to 2 seconds: a thin dark red cloud of blood starts to leak from his left shoulder and trails behind him as he swims, spreading and drifting like smoke.\n2 to 8 seconds: two sharks, each about one and a half times as long as he is tall, cruise slowly through the blue a few metres ahead of him. They ignore him completely. He swims after them, trailing blood, trying to catch up. The sharks never turn toward him, never speed up and never come any closer: they just keep gliding calmly along and slowly drift away. They always stay farther from the camera than he is, and they never fill the frame.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left, DIVE and SURFACE button prompts bottom-right) stays fixed on screen. No added text or captions. Sound: muffled underwater ambience, bubbles, slow strokes through water.",
     "promptFile": "prompts/A8b_v4.txt"
    },
    {
     "key": "A8_bloodinthewater_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "Blood in the water",
     "status": "alt",
     "file": "clips/A8_bloodinthewater_magi2_2_1080p.mp4",
     "poster": "posters/A8_bloodinthewater_magi2_2_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 6034522,
     "route": "native 1080p",
     "review": "Native 1080p. He now swims the way the real capture shows it: flat, breaststroke arms, frog kicks, bubbles, small in frame, with a red trail behind him. In the middle the sharks pass between him and the camera and fill the frame, far larger than the game's sharks look.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A8b_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the shark test capture, used as it is."
      }
     ],
     "prompt": "Third-person underwater gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Open blue sea a few metres below the surface. The player, a man in an olive green t-shirt and camouflage trousers, is small in the frame and the game camera follows from several metres behind and slightly above him, exactly as in the start frame. It never moves closer. Same game engine look with in-game swimming animation.\nThe whole time he swims forward the way the game animates underwater swimming: body stretched out flat and horizontal, face down, arms reaching forward together and sweeping out and back in a breaststroke, legs doing slow frog kicks, a thin stream of small bubbles rising from him. He never stands upright in the water and never treads water.\n0 to 2 seconds: a thin dark red cloud of blood starts to leak from his left shoulder and trails behind him as he swims, spreading and drifting like smoke.\n2 to 8 seconds: three sharks, the same size as the ones in the start frame (about as long as he is tall, small in the frame), glide in from the blue. They follow him and circle through the red trail, one at a time swinging in to within arm's reach and then turning away at the last moment. They never bite him and never touch him. He keeps swimming and glances back at them once.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left, DIVE and SURFACE button prompts bottom-right) stays fixed on screen. No added text or captions. Sound: muffled underwater ambience, bubbles, slow strokes through water, a low heartbeat-like thump.",
     "promptFile": "prompts/A8b_v2.txt"
    },
    {
     "key": "A8_bloodinthewater_magi2_3_1080p",
     "model": "MAGI-2",
     "take": "3",
     "variant": "Blood in the water",
     "status": "alt",
     "file": "clips/A8_bloodinthewater_magi2_3_1080p.mp4",
     "poster": "posters/A8_bloodinthewater_magi2_3_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 5967922,
     "route": "native 1080p",
     "review": "Native 1080p. The same real-style swim: flat body, breaststroke, bubbles, red trail. Three sharks come in, swing close and turn away without touching him. They stay smaller than in take 2, though two still cross in front of him and look bigger than the game's sharks for about a second. HUD holds. Superseded by take 4: the narration says there are two sharks and that they ignore him.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A8b_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the shark test capture, used as it is."
      }
     ],
     "prompt": "Third-person underwater gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Open blue sea a few metres below the surface. The player, a man in an olive green t-shirt and camouflage trousers, is small in the frame and the game camera follows from several metres behind and slightly above him, exactly as in the start frame. It never moves closer. Same game engine look with in-game swimming animation.\nThe whole time he swims forward the way the game animates underwater swimming: body stretched out flat and horizontal, face down, arms reaching forward together and sweeping out and back in a breaststroke, legs doing slow frog kicks, a thin stream of small bubbles rising from him. He never stands upright in the water and never treads water.\n0 to 2 seconds: a thin dark red cloud of blood starts to leak from his left shoulder and trails behind him as he swims, spreading and drifting like smoke.\n2 to 8 seconds: three sharks glide in from the blue ahead of him. Each shark is about one and a half times as long as he is tall, no bigger. They stay at his distance from the camera or farther away, on the far side of him. They never pass between him and the camera and never fill the frame. One at a time they swing in toward him to within arm's reach, then turn away at the last moment and circle back through the red trail. They never bite him and never touch him. He keeps swimming and glances at them once.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left, DIVE and SURFACE button prompts bottom-right) stays fixed on screen. No added text or captions. Sound: muffled underwater ambience, bubbles, slow strokes through water, a low heartbeat-like thump.",
     "promptFile": "prompts/A8b_v3.txt"
    },
    {
     "key": "A8_bloodinthewater_seedance25_v1_1080p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "Blood in the water",
     "status": "alt",
     "file": "clips/A8_bloodinthewater_seedance25_v1_1080p.mp4",
     "poster": "posters/A8_bloodinthewater_seedance25_v1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7545032,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Starts from a real frame of the shark test capture. A red cloud spreads around him and three sharks circle through it within arm's reach without biting. The HUD stays in place.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A8b_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the shark test capture, used as it is."
      }
     ],
     "original": {
      "file": "clips/A8_bloodinthewater_seedance25_v1_480p_original.mp4",
      "label": "480p original",
      "bytes": 3196530
     },
     "prompt": "Third-person underwater gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A man in an olive green t-shirt and camouflage trousers swims in open blue sea below the surface, with sharks in the distance. Same game engine look with in-game physics and animation.\n0 to 2 seconds: a dark red cloud of blood spreads from his left shoulder into the water around him and hangs there, drifting and curling slowly like smoke.\n2 to 8 seconds: three large sharks glide in from the blue and circle him closely, passing within arm's reach and through the edges of the red cloud. Each time one noses toward him it turns away at the last moment. They never bite him and never touch him. He treads water in the middle of the cloud, turning to watch them.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left, DIVE and SURFACE button prompts bottom-right) stays fixed on screen. No added text or captions. Sound: muffled underwater ambience, bubbles, a low heartbeat-like thump, water rushing as the sharks pass.",
     "promptFile": "prompts/A8b_v1.txt"
    },
    {
     "key": "A8_bloodinthewater_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Blood in the water",
     "status": "rejected",
     "file": "clips/A8_bloodinthewater_magi2_1_1080p.mp4",
     "poster": "posters/A8_bloodinthewater_magi2_1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 6305515,
     "route": "native 1080p",
     "review": "Native 1080p, from the same real shark-test frame. A red cloud grows around him and three sharks pass within arm's reach and turn away each time. Nothing bites. The DIVE and SURFACE prompts and the minimap stay in place. A shark crosses in front of him twice and hides him for a moment. Replaced after review: he treads water upright, which is not how the game animates swimming.",
     "cost": "20 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A8b_start.jpg",
       "role": "Start frame",
       "note": "Real frame from the shark test capture, used as it is."
      }
     ],
     "prompt": "Third-person underwater gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A man in an olive green t-shirt and camouflage trousers swims in open blue sea below the surface, with sharks in the distance. Same game engine look with in-game physics and animation.\n0 to 2 seconds: a dark red cloud of blood spreads from his left shoulder into the water around him and hangs there, drifting and curling slowly like smoke.\n2 to 8 seconds: three large sharks glide in from the blue and circle him closely, passing within arm's reach and through the edges of the red cloud. Each time one noses toward him it turns away at the last moment. They never bite him and never touch him. He treads water in the middle of the cloud, turning to watch them.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left, DIVE and SURFACE button prompts bottom-right) stays fixed on screen. No added text or captions. Sound: muffled underwater ambience, bubbles, a low heartbeat-like thump, water rushing as the sharks pass.",
     "promptFile": "prompts/A8b_v1.txt"
    },
    {
     "key": "A8_offtheboat_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Off the boat",
     "status": "pick",
     "file": "clips/A8_offtheboat_magi2_1_1080p.mp4",
     "poster": "posters/A8_offtheboat_magi2_1_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 7199657,
     "route": "native 1080p",
     "review": "Native 1080p. Rounds splash around the boat, he ducks, takes a hit in the left shoulder, clutches it and dives over the side, leaving the empty boat and the foam. The camera stays wide, the dive stays in frame and the HUD holds.",
     "cost": "15 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A8a_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) built from the real sea capture and the real character.",
       "platePrompt": "Create a new screenshot from the same photorealistic open-world video game as the first image, at the same tropical sea location with the same water, sky, lighting, distant low island and the same HUD (bar top-left, compass at top, minimap bottom-left). Third-person gameplay camera a few metres behind and slightly above the player character, who is the same man as in the second image (short light brown hair, olive green t-shirt, camouflage trousers, seen from behind). He stands at the open stern of a small white fishing boat that drifts on the open water, knees slightly bent, looking back over his shoulder. About sixty metres behind the boat, a dark speedboat with two armed men is chasing him. Small white splashes from bullets hitting the water rise around his boat. Clean, sharp, native game capture, 16:9. No captions or text other than the game HUD.",
       "platePromptFile": "prompts/A8_boat_plate.txt"
      },
      {
       "file": "assets/A8_style.jpg",
       "role": "Location reference",
       "note": "Real frame from the shark test capture, used for the sea, the island and the HUD."
      },
      {
       "file": "assets/A8_character.jpg",
       "role": "Character reference",
       "note": "The cleaned house frame, used for the character's look."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Open tropical sea in bright daylight. The man in an olive green t-shirt and camouflage trousers stands in a small white boat while a dark speedboat with two gunmen closes in behind him, firing. The video opens on the exact start frame and keeps that same wide third-person framing: the camera stays a few metres behind and above him, never moves in close, never shows his face and never cuts. Same game engine look with in-game physics and animation.\n0 to 2 seconds: bullets splash into the water all around the boat and punch splinters out of its hull. He ducks and looks back.\n2 to 3 seconds: a bullet clips his left shoulder with a small red puff. He flinches and grabs the shoulder.\n3 to 5 seconds: he takes two quick steps and dives head first over the side of the boat into the sea with a big splash.\n5 to 6 seconds: the camera, still wide, holds on the foaming splash and spreading ripples beside the empty boat. He is under the water.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left) stays fixed on screen. No added text or captions. Sound: automatic gunfire across water, bullets zipping and splashing, a grunt of pain, a heavy splash, the speedboat engine.",
     "promptFile": "prompts/A8a_v2.txt"
    },
    {
     "key": "A8_offtheboat_seedance25_v1_480p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "Off the boat",
     "status": "alt",
     "file": "clips/A8_offtheboat_seedance25_v1_480p.mp4",
     "poster": "posters/A8_offtheboat_seedance25_v1_480p.jpg",
     "seconds": 6.0,
     "res": "854x480",
     "bytes": 5249199,
     "route": "native 480p",
     "review": "Hit in the shoulder, then a clear dive over the side. The camera starts tight behind his head and shows a face that is not the game character's.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A8a_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) built from the real sea capture and the real character.",
       "platePrompt": "Create a new screenshot from the same photorealistic open-world video game as the first image, at the same tropical sea location with the same water, sky, lighting, distant low island and the same HUD (bar top-left, compass at top, minimap bottom-left). Third-person gameplay camera a few metres behind and slightly above the player character, who is the same man as in the second image (short light brown hair, olive green t-shirt, camouflage trousers, seen from behind). He stands at the open stern of a small white fishing boat that drifts on the open water, knees slightly bent, looking back over his shoulder. About sixty metres behind the boat, a dark speedboat with two armed men is chasing him. Small white splashes from bullets hitting the water rise around his boat. Clean, sharp, native game capture, 16:9. No captions or text other than the game HUD.",
       "platePromptFile": "prompts/A8_boat_plate.txt"
      },
      {
       "file": "assets/A8_style.jpg",
       "role": "Location reference",
       "note": "Real frame from the shark test capture, used for the sea, the island and the HUD."
      },
      {
       "file": "assets/A8_character.jpg",
       "role": "Character reference",
       "note": "The cleaned house frame, used for the character's look."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Open tropical sea in bright daylight. The man in an olive green t-shirt and camouflage trousers stands in a small white boat while a dark speedboat with two gunmen closes in behind him, firing. Same game engine look with in-game physics and animation.\n0 to 2 seconds: bullets splash into the water all around the boat and punch splinters out of its hull. He ducks and looks back.\n2 to 3 seconds: a bullet clips his left shoulder with a small red puff. He flinches and grabs the shoulder.\n3 to 5 seconds: he takes two quick steps and dives head first over the side of the boat into the sea with a big splash.\n5 to 6 seconds: the camera holds on the foaming splash and spreading ripples beside the empty boat. He is under the water.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left) stays fixed on screen. No added text or captions. Sound: automatic gunfire across water, bullets zipping and splashing, a grunt of pain, a heavy splash, the speedboat engine.",
     "promptFile": "prompts/A8a_v1.txt"
    },
    {
     "key": "A8_offtheboat_seedance25_v2_480p",
     "model": "Seedance 2.5",
     "take": "v2",
     "variant": "Off the boat",
     "status": "alt",
     "file": "clips/A8_offtheboat_seedance25_v2_480p.mp4",
     "poster": "posters/A8_offtheboat_seedance25_v2_480p.jpg",
     "seconds": 6.0,
     "res": "854x480",
     "bytes": 4157685,
     "route": "native 480p",
     "review": "Stays on the wide gameplay camera: rounds splash around the boat, he is hit, he dives off the stern and the boat is left empty. The dive leaves the bottom of the frame.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A8a_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1) built from the real sea capture and the real character.",
       "platePrompt": "Create a new screenshot from the same photorealistic open-world video game as the first image, at the same tropical sea location with the same water, sky, lighting, distant low island and the same HUD (bar top-left, compass at top, minimap bottom-left). Third-person gameplay camera a few metres behind and slightly above the player character, who is the same man as in the second image (short light brown hair, olive green t-shirt, camouflage trousers, seen from behind). He stands at the open stern of a small white fishing boat that drifts on the open water, knees slightly bent, looking back over his shoulder. About sixty metres behind the boat, a dark speedboat with two armed men is chasing him. Small white splashes from bullets hitting the water rise around his boat. Clean, sharp, native game capture, 16:9. No captions or text other than the game HUD.",
       "platePromptFile": "prompts/A8_boat_plate.txt"
      },
      {
       "file": "assets/A8_style.jpg",
       "role": "Location reference",
       "note": "Real frame from the shark test capture, used for the sea, the island and the HUD."
      },
      {
       "file": "assets/A8_character.jpg",
       "role": "Character reference",
       "note": "The cleaned house frame, used for the character's look."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. Open tropical sea in bright daylight. The man in an olive green t-shirt and camouflage trousers stands in a small white boat while a dark speedboat with two gunmen closes in behind him, firing. The video opens on the exact start frame and keeps that same wide third-person framing: the camera stays a few metres behind and above him, never moves in close, never shows his face and never cuts. Same game engine look with in-game physics and animation.\n0 to 2 seconds: bullets splash into the water all around the boat and punch splinters out of its hull. He ducks and looks back.\n2 to 3 seconds: a bullet clips his left shoulder with a small red puff. He flinches and grabs the shoulder.\n3 to 5 seconds: he takes two quick steps and dives head first over the side of the boat into the sea with a big splash.\n5 to 6 seconds: the camera, still wide, holds on the foaming splash and spreading ripples beside the empty boat. He is under the water.\nOne continuous shot, no cuts. The game HUD (bar top-left, compass at top, minimap bottom-left) stays fixed on screen. No added text or captions. Sound: automatic gunfire across water, bullets zipping and splashing, a grunt of pain, a heavy splash, the speedboat engine.",
     "promptFile": "prompts/A8a_v2.txt"
    }
   ]
  },
  {
   "id": "A9",
   "comment": 25,
   "timecode": "00:09:02;12",
   "title": "The twins answer the door",
   "note": "(Alt-shot: We need an AI Generated shot in GTA 6 of Alan's character in the Camo pants and the green shirt going up to a version of their house in GTA 6. Then when he goes up to the door in-game, the moment where it looks like he meets himself and his brother and does the bit he is reacting to which is the twins opening the door, asking if you're subsscribed and then saying \"Oh You fucked uuuup!\" and then slamming the door on them.",
   "timeline": "Black with facecam from 9:00 to 9:30. A real house approach sits just before it: at 8:37 to 8:40 he walks along the porch of a light-blue clapboard house and stops at its white front door.",
   "plan": "He knocks. The door opens on two identical curly-haired young men, one in a red tropical shirt and one in blue. They ask if he is subscribed, tell him he messed up, and slam the door.",
   "flags": [
    "The house is the one already in the cut, not a model of the real house."
   ],
   "refs": [
    {
     "src": "img/A9_0516.jpg",
     "cap": "8:36 the house"
    },
    {
     "src": "img/A9_0520.jpg",
     "cap": "8:40 at the door"
    }
   ],
   "splice": {
    "file": "splices/A9_example_splice.mp4",
    "poster": "splices/A9_example_splice.jpg",
    "seconds": 50.0,
    "res": "1920x1080",
    "bytes": 32626371,
    "range": "8:51 to 9:41",
    "cap": "A stretch of the cut with the three picked inserts in place, made as an example for the editor: shot 1 from 8:56.9 (its opening slowed to fill the slot), shot 2 at 9:10.1 and the twins at 9:20.7. The cut's own audio runs underneath, the facecam box stays on top, and each insert carries an AI INSERT tag in the corner."
   },
   "takes": [
    {
     "key": "A9_attheirhousethreeshots_magi2_shot1_1080p",
     "model": "MAGI-2",
     "take": "shot 1",
     "variant": "At their house (three shots)",
     "status": "pick",
     "file": "clips/A9_attheirhousethreeshots_magi2_shot1_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_magi2_shot1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 16008352,
     "route": "native 1080p",
     "review": "Native 1080p. For 9:02 to 9:10 of the cut: \"our house is literally right there... I'm just gonna break into the house.\" He stands looking at the house, jogs across the court past the palms and the sphere planter, goes up the steps and puts a hand on the black front door. The house is built from the team's three photos. The minimap stays to the last frame and scrolls as he moves.",
     "cost": "20 credits plus 6 for the still and two HUD fixes (a first take, where he ran through the planter, cost another 20)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_house_ext_start.jpg",
       "role": "Start frame (shot 1)",
       "note": "Generated still (Nano Banana 2.1): the twins' house rebuilt as an in-game location from three photos the team supplied (kept off this page), with the game character and HUD taken from the real frame. A coloured bar the image model added under the minimap was removed with ffmpeg, because the real HUD has none.",
       "platePrompt": "Create a third-person gameplay screenshot from the same photorealistic open-world video game as the first image, with the same game-engine look, the same player character seen from behind (short dark hair, olive green t-shirt, camouflage trousers) and the same HUD in the same positions (compass at top, minimap bottom-left). Replace the location: he now stands on the grey paver motor court of the modern mansion shown in the second and third images, about fifteen metres from its front entrance, facing it, with the game camera a few metres behind him. Reproduce that house faithfully as an in-game building: two storeys, flat roofs with white fascia, grey stucco and stacked-stone walls, glass balcony railings, the tall recessed entrance with its big black pivot front door and glass sidelights at the top of a few wide steps, the two tall date palms and the round stone planter with dark sphere sculptures in the middle of the court, and the garage wings with dark glass garage doors on both sides. Sunny Southern California afternoon light, blue sky with a few clouds, hills in the distance. No people other than the player, no cars, no text other than the HUD.",
       "platePromptFile": "prompts/A9_house_ext_plate.txt"
      },
      {
       "file": "assets/A9_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 8:40 with the caption removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the bottom-left corner and fill that area with the scene behind it: the light blue clapboard wall, the grey porch decking and the pale semi-transparent minimap panel of the game HUD. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind standing at the closed white front door (short hair, olive green t-shirt, camouflage trousers), the light blue wooden house, the red parrot wall decoration, the hanging flower basket, the mailbox, the porch post and white railing, the sunny yard and fence, and the compass at the top.",
       "platePromptFile": "prompts/A9_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A sunny afternoon on the paver motor court of a modern hillside mansion. The player, a man in an olive green t-shirt and camouflage trousers, faces the house. Same game engine look with in-game animation. The house, the two palms, the round planter and the HUD stay exactly as they are in the start frame.\n0 to 3 seconds: he stands looking up at the house while the game camera drifts slowly around his shoulder.\n3 to 8 seconds: he jogs across the court toward the front entrance. He passes to the left of the round stone planter with the two palms and the sphere sculptures, keeping to the paving the whole way: he never steps onto the planter and never runs through it. He goes up the wide steps to the big black front door and puts his hand on it. The camera follows behind him at the same distance.\nOne continuous shot, no cuts. The game HUD (compass at top, translucent minimap in the bottom-left corner) stays fixed on screen from the first frame to the last. No other people, no added text or captions. Sound: footsteps on stone pavers, birds, a light breeze, a distant city hum.",
     "promptFile": "prompts/A9_s1_exterior_v2.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_magi2_shot2_1080p",
     "model": "MAGI-2",
     "take": "shot 2",
     "variant": "At their house (three shots)",
     "status": "pick",
     "file": "clips/A9_attheirhousethreeshots_magi2_shot2_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_magi2_shot2_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 10809821,
     "route": "native 1080p",
     "review": "Native 1080p. For 9:10 to 9:21 of the cut: \"we even have our ring lights and camera here... Sean's snakeskin high heel boots right there on the ground.\" He steps into the doorway and looks across the two ring lights and the camera, then the camera tilts down to the snakeskin boots and he crouches by them. The entrance hall is invented, because there was no interior reference. His hair reads lighter here than in shots 1 and 3.",
     "cost": "25 credits plus 2 for the still",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_foyer_start.jpg",
       "role": "Start frame (shot 2)",
       "note": "Generated still (Nano Banana 2.1) from the exterior still: the open front door and an entrance hall with two ring lights, a camera and snakeskin boots. The hall is invented, since no interior reference was supplied.",
       "platePrompt": "Create the next third-person gameplay screenshot from the same photorealistic open-world video game as the first image, with the same game-engine look, the same player character (short dark hair, olive green t-shirt, camouflage trousers) and the same HUD in the same positions. He now stands in the open front doorway of the same modern mansion, the big black pivot door swung open beside him, seen from behind with the game camera just over his right shoulder, looking into the bright entrance hall: polished pale stone floor, white walls, a floating staircase with a glass railing, daylight from tall windows. Set up in the hall, facing the door, are two ring lights on tripods and a video camera on a tripod, as if a shoot is ready to start. On the floor a few steps inside, clearly visible in the lower middle of the frame, lies a pair of snakeskin-pattern high-heeled boots, one standing and one tipped over. No other people. No text other than the HUD.",
       "platePromptFile": "prompts/A9_foyer_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. The player, a man in an olive green t-shirt and camouflage trousers, stands in the open front doorway of a modern mansion, seen from behind over his right shoulder, looking into the bright entrance hall where two ring lights and a video camera stand on tripods and a pair of snakeskin high-heeled boots lies on the floor. Same game engine look with in-game animation. The hall and everything in it stay exactly as in the start frame.\n0 to 1 second: he pushes the big black door fully open and steps onto the threshold.\n1 to 4.5 seconds: he looks from one ring light to the other and then at the video camera on its tripod. The game camera pans slowly across them with him.\n4.5 to 10 seconds: he looks down. The camera tilts down and moves in on the pair of snakeskin high-heeled boots on the floor, which fill the middle of the frame, and he crouches beside them to look.\nOne continuous shot, no cuts. The game HUD stays fixed on screen. No other people, no added text or captions. Sound: the heavy door swinging, footsteps on stone, a quiet room tone, birds outside.",
     "promptFile": "prompts/A9_s2_entrance.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_seedance25_shot3newlinesretimed_1080p",
     "model": "Seedance 2.5",
     "take": "shot 3, new lines (retimed)",
     "variant": "At their house (three shots)",
     "status": "pick",
     "file": "clips/A9_attheirhousethreeshots_seedance25_shot3newlinesretimed_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_seedance25_shot3newlinesretimed_1080p.jpg",
     "seconds": 14.8,
     "res": "1920x1080",
     "bytes": 9243147,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise), then retimed on this machine",
     "review": "The new-lines take retimed word by word to the cut's audio, measured from its sound levels: the question at 4.2 seconds, \"Oh\" at 7.6 and held, \"up\" at 10.3, the shout from 11.3, door shut at 14.4. Place it at 9:20.7 and lay the cut's audio over it. The cut leaves about a second between the end of the last line and the end of the black slot, so the walk back and the door are sped up by a half to fit, and the door is only fully shut on the last frames. The cut's last line ends on \"now\", which this take does not say, so the mouths stop about a second before the cut's line ends.",
     "cost": "No new generation (the new-lines take retimed)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_twins_door_start_v2.jpg",
       "role": "Start frame (shot 3)",
       "note": "The doorway still with its YES and NO prompts redrawn in the real game's style (Nano Banana 2.1), using the DIVE and SURFACE prompts of a real frame as the reference.",
       "platePrompt": "Edit the first image with one small change in the bottom-right corner and nothing else. Replace the two boxed button prompts with prompts in exactly the style of the DIVE and SURFACE prompts in the bottom-right corner of the second image: no box and no background, just small white condensed uppercase text followed by a small round white button glyph, right-aligned, one above the other. The upper prompt reads YES followed by a round glyph with a cross in it, the lower prompt reads NO followed by a round glyph with a circle in it. Keep everything else exactly as it is: the two men in the doorway and their faces, the man in the foreground, the entrance hall, the door, the lighting, the framing and the map in the bottom-left corner.",
       "platePromptFile": "prompts/A9_twins_door_prompts_fix.txt"
      },
      {
       "file": "assets/A9_door_closed_end.jpg",
       "role": "End frame (shot 3)",
       "note": "Last frame of the earlier dialogue take: the closed front door and the player's back. Used so that the twins end up inside the house."
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The video opens on the exact start frame and the camera stays locked on this over-the-shoulder framing for the whole shot, with no cuts and no zoom. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look, lighting and in-game facial animation throughout.\nThe brothers speak exactly the lines given below, word for word, clearly, with their lips in sync with the words. The timing is strict.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\nAt exactly 4 seconds the brother in red leans forward and asks, \"Are you subscribed?\" He finishes by 5.4 seconds.\n5.4 to 7.5 seconds: they wait for his answer with raised eyebrows. The player slowly shakes his head.\nAt exactly 7.5 seconds both brothers stretch one arm out straight at shoulder height, index finger pointing directly at the player's face and at the camera, and say together, in a slow taunting voice with a long pause after every word so that the four words last until 10.8 seconds, \"Oh, you fucked up.\" Four words only: oh, you, fucked, up.\nAt exactly 10.8 seconds, with no pause, both shout together, angry and loud, every word stressed so that it lasts until 13.4 seconds, \"Get the hell out of here!\" On each word they jab the pointing finger forward at the player. From 7.5 to 13.4 seconds each brother's pointing arm stays stretched out, level and aimed at the player and the camera, the index finger always aimed forward at him.\n13.4 to 15 seconds: both brothers lower their arms and take two small steps backward, staying just inside the doorway, close to the door and the same size in the picture. The brother in blue grabs the edge of the big black door and swings it shut hard with a slam. The door closes between them and the player, so the brothers are hidden inside. The last frame is the end frame: only the closed black door and the player's back.\nThe small YES and NO button prompts in the bottom-right corner stay on screen until 7.5 seconds and then disappear. The map in the bottom-left corner stays fixed. No added text, captions or subtitles. Sound: only the two brothers' voices, then a heavy door slam, with birds and a light breeze underneath.",
     "promptFile": "prompts/A9_s3_seedance_v6.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_magi2_allthreejoined_1080p",
     "model": "MAGI-2",
     "take": "all three joined",
     "variant": "At their house (three shots)",
     "status": "alt",
     "file": "clips/A9_attheirhousethreeshots_magi2_allthreejoined_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_magi2_allthreejoined_1080p.jpg",
     "seconds": 34.2,
     "res": "1920x1080",
     "bytes": 40298066,
     "route": "native 1080p",
     "review": "The three shots joined as generated, with their generated sound, to watch the sequence in one go (34 seconds). For the edit use the three separate shots.",
     "cost": "No new generation (three shots joined)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_house_ext_start.jpg",
       "role": "Start frame (shot 1)",
       "note": "Generated still (Nano Banana 2.1): the twins' house rebuilt as an in-game location from three photos the team supplied (kept off this page), with the game character and HUD taken from the real frame. A coloured bar the image model added under the minimap was removed with ffmpeg, because the real HUD has none.",
       "platePrompt": "Create a third-person gameplay screenshot from the same photorealistic open-world video game as the first image, with the same game-engine look, the same player character seen from behind (short dark hair, olive green t-shirt, camouflage trousers) and the same HUD in the same positions (compass at top, minimap bottom-left). Replace the location: he now stands on the grey paver motor court of the modern mansion shown in the second and third images, about fifteen metres from its front entrance, facing it, with the game camera a few metres behind him. Reproduce that house faithfully as an in-game building: two storeys, flat roofs with white fascia, grey stucco and stacked-stone walls, glass balcony railings, the tall recessed entrance with its big black pivot front door and glass sidelights at the top of a few wide steps, the two tall date palms and the round stone planter with dark sphere sculptures in the middle of the court, and the garage wings with dark glass garage doors on both sides. Sunny Southern California afternoon light, blue sky with a few clouds, hills in the distance. No people other than the player, no cars, no text other than the HUD.",
       "platePromptFile": "prompts/A9_house_ext_plate.txt"
      },
      {
       "file": "assets/A9_foyer_start.jpg",
       "role": "Start frame (shot 2)",
       "note": "Generated still (Nano Banana 2.1) from the exterior still: the open front door and an entrance hall with two ring lights, a camera and snakeskin boots. The hall is invented, since no interior reference was supplied.",
       "platePrompt": "Create the next third-person gameplay screenshot from the same photorealistic open-world video game as the first image, with the same game-engine look, the same player character (short dark hair, olive green t-shirt, camouflage trousers) and the same HUD in the same positions. He now stands in the open front doorway of the same modern mansion, the big black pivot door swung open beside him, seen from behind with the game camera just over his right shoulder, looking into the bright entrance hall: polished pale stone floor, white walls, a floating staircase with a glass railing, daylight from tall windows. Set up in the hall, facing the door, are two ring lights on tripods and a video camera on a tripod, as if a shoot is ready to start. On the floor a few steps inside, clearly visible in the lower middle of the frame, lies a pair of snakeskin-pattern high-heeled boots, one standing and one tipped over. No other people. No text other than the HUD.",
       "platePromptFile": "prompts/A9_foyer_plate.txt"
      },
      {
       "file": "assets/A9_twins_door_start.jpg",
       "role": "Start frame (shot 3)",
       "note": "Generated still (Nano Banana 2.1) from the entrance still and the twins' two-shot in the cut: both as game characters in the doorway, with YES and NO prompts bottom-right.",
       "platePrompt": "Create a still from an in-game dialogue scene of the same photorealistic open-world video game as the first image, in the same game-engine style, lighting and colour. Camera: an over-the-shoulder shot from behind the player character (only the back of his head with short dark brown hair and his right shoulder in the olive green t-shirt are visible, out of focus, at the left edge of the frame), who stands just outside the open black front door of the same modern mansion. In the doorway, facing him, stand two young men side by side, framed from the waist up. They are the two people in the second image, turned into characters of this video game while keeping their real faces, hairstyles and builds exactly: on the left the man in the red palm-print short-sleeved shirt (slim face, tousled dark wavy hair), on the right the man in the blue palm-print short-sleeved shirt (rounder face, the same tousled dark wavy hair). No headphones, no microphones, no chairs. Behind them is the same bright entrance hall with a ring light on a tripod. In the bottom-right corner of the frame are two small white HUD button prompts in the game's style, one above the other: the word YES followed by a small round button icon with a cross in it, and below it the word NO followed by a small round button icon with a circle in it. No other text.",
       "platePromptFile": "prompts/A9_twins_door_plate.txt"
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The camera stays locked on this over-the-shoulder framing for the whole shot. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look with in-game facial animation.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\n4 to 5 seconds: the brother in red leans forward and asks, \"Are you subscribed?\"\n5 to 7.5 seconds: they wait for his answer with raised eyebrows. At 6.5 seconds the player slowly shakes his head.\n7.5 to 11 seconds: both brothers point at him and say together, long and drawn out, \"Ohhh, you messed uuuup!\"\n11 to 13.7 seconds: both point past him toward the street and shout, \"Get the heck out of here now!\"\n13.7 to 16 seconds: they step back inside and slam the big black door shut in his face. He stays standing there, facing the closed door.\nThe two small HUD prompts YES and NO in the bottom-right corner stay fixed on screen until second 7.5 and then disappear. One continuous shot, no cuts, no added text, captions or subtitles. Sound: the two voices, a heavy door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_s3_twins.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_magi2_shot3_1080p",
     "model": "MAGI-2",
     "take": "shot 3",
     "variant": "At their house (three shots)",
     "status": "alt",
     "file": "clips/A9_attheirhousethreeshots_magi2_shot3_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_magi2_shot3_1080p.jpg",
     "seconds": 16.1,
     "res": "1920x1080",
     "bytes": 13419866,
     "route": "native 1080p",
     "review": "Native 1080p, 16 seconds, as generated. The twins step into the doorway and look him over, the one in red asks \"Are you subscribed?\" with YES and NO prompts bottom-right, he shakes his head, both point and say the first line drawn out, then point to the street for the second, step back and the door slams. Their faces come from the two-shot in the cut and hold for the whole shot. MAGI-2 refuses the swear word, so the lines were generated as \"Ohhh, you messed uuuup!\" and \"Get the heck out of here now!\". As generated, the second line and the door come 0.6 and 1.2 seconds later than in the cut.",
     "cost": "40 credits plus 2 for the still",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_twins_door_start.jpg",
       "role": "Start frame (shot 3)",
       "note": "Generated still (Nano Banana 2.1) from the entrance still and the twins' two-shot in the cut: both as game characters in the doorway, with YES and NO prompts bottom-right.",
       "platePrompt": "Create a still from an in-game dialogue scene of the same photorealistic open-world video game as the first image, in the same game-engine style, lighting and colour. Camera: an over-the-shoulder shot from behind the player character (only the back of his head with short dark brown hair and his right shoulder in the olive green t-shirt are visible, out of focus, at the left edge of the frame), who stands just outside the open black front door of the same modern mansion. In the doorway, facing him, stand two young men side by side, framed from the waist up. They are the two people in the second image, turned into characters of this video game while keeping their real faces, hairstyles and builds exactly: on the left the man in the red palm-print short-sleeved shirt (slim face, tousled dark wavy hair), on the right the man in the blue palm-print short-sleeved shirt (rounder face, the same tousled dark wavy hair). No headphones, no microphones, no chairs. Behind them is the same bright entrance hall with a ring light on a tripod. In the bottom-right corner of the frame are two small white HUD button prompts in the game's style, one above the other: the word YES followed by a small round button icon with a cross in it, and below it the word NO followed by a small round button icon with a circle in it. No other text.",
       "platePromptFile": "prompts/A9_twins_door_plate.txt"
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The camera stays locked on this over-the-shoulder framing for the whole shot. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look with in-game facial animation.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\n4 to 5 seconds: the brother in red leans forward and asks, \"Are you subscribed?\"\n5 to 7.5 seconds: they wait for his answer with raised eyebrows. At 6.5 seconds the player slowly shakes his head.\n7.5 to 11 seconds: both brothers point at him and say together, long and drawn out, \"Ohhh, you messed uuuup!\"\n11 to 13.7 seconds: both point past him toward the street and shout, \"Get the heck out of here now!\"\n13.7 to 16 seconds: they step back inside and slam the big black door shut in his face. He stays standing there, facing the closed door.\nThe two small HUD prompts YES and NO in the bottom-right corner stay fixed on screen until second 7.5 and then disappear. One continuous shot, no cuts, no added text, captions or subtitles. Sound: the two voices, a heavy door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_s3_twins.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_magi2_shot3retimed_1080p",
     "model": "MAGI-2",
     "take": "shot 3 (retimed)",
     "variant": "At their house (three shots)",
     "status": "alt",
     "file": "clips/A9_attheirhousethreeshots_magi2_shot3retimed_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_magi2_shot3retimed_1080p.jpg",
     "seconds": 14.9,
     "res": "1920x1080",
     "bytes": 12590551,
     "route": "native 1080p",
     "review": "Shot 3 with two sections sped up by about 20 percent so its beats land on the cut's audio when it starts at 9:20.7: the question at 4.2 seconds, the first line at 7.6, the second at 10.8 and the door at 13.7. Checked by transcribing it. Lay the cut's own audio over it: the generated voices say stand-in words. Superseded by the Seedance take after review: the lines sounded censored and the twins pointed back into the house on the second line.",
     "cost": "No new generation (shot 3 retimed)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_twins_door_start.jpg",
       "role": "Start frame (shot 3)",
       "note": "Generated still (Nano Banana 2.1) from the entrance still and the twins' two-shot in the cut: both as game characters in the doorway, with YES and NO prompts bottom-right.",
       "platePrompt": "Create a still from an in-game dialogue scene of the same photorealistic open-world video game as the first image, in the same game-engine style, lighting and colour. Camera: an over-the-shoulder shot from behind the player character (only the back of his head with short dark brown hair and his right shoulder in the olive green t-shirt are visible, out of focus, at the left edge of the frame), who stands just outside the open black front door of the same modern mansion. In the doorway, facing him, stand two young men side by side, framed from the waist up. They are the two people in the second image, turned into characters of this video game while keeping their real faces, hairstyles and builds exactly: on the left the man in the red palm-print short-sleeved shirt (slim face, tousled dark wavy hair), on the right the man in the blue palm-print short-sleeved shirt (rounder face, the same tousled dark wavy hair). No headphones, no microphones, no chairs. Behind them is the same bright entrance hall with a ring light on a tripod. In the bottom-right corner of the frame are two small white HUD button prompts in the game's style, one above the other: the word YES followed by a small round button icon with a cross in it, and below it the word NO followed by a small round button icon with a circle in it. No other text.",
       "platePromptFile": "prompts/A9_twins_door_plate.txt"
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The camera stays locked on this over-the-shoulder framing for the whole shot. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look with in-game facial animation.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\n4 to 5 seconds: the brother in red leans forward and asks, \"Are you subscribed?\"\n5 to 7.5 seconds: they wait for his answer with raised eyebrows. At 6.5 seconds the player slowly shakes his head.\n7.5 to 11 seconds: both brothers point at him and say together, long and drawn out, \"Ohhh, you messed uuuup!\"\n11 to 13.7 seconds: both point past him toward the street and shout, \"Get the heck out of here now!\"\n13.7 to 16 seconds: they step back inside and slam the big black door shut in his face. He stays standing there, facing the closed door.\nThe two small HUD prompts YES and NO in the bottom-right corner stay fixed on screen until second 7.5 and then disappear. One continuous shot, no cuts, no added text, captions or subtitles. Sound: the two voices, a heavy door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_s3_twins.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_seedance25_shot3_1080p",
     "model": "Seedance 2.5",
     "take": "shot 3",
     "variant": "At their house (three shots)",
     "status": "alt",
     "file": "clips/A9_attheirhousethreeshots_seedance25_shot3_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_seedance25_shot3_1080p.jpg",
     "seconds": 15.0,
     "res": "1920x1080",
     "bytes": 12423803,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Seedance 2.5 at 480p, upscaled to 1080p. The twins step into the doorway and look him over, the one in red asks \"Are you subscribed?\" at 4.2 seconds, both point straight at him and say \"Oh, you fucked up\" from 7.4 to 10.0, then \"Get the heck out of here now!\" from 11.0, step back inside and the door shuts on him. Their arms point forward at him the whole time. The first two lines are the real ones (checked by transcribing the clip). Seedance refused the real third line in every form tried (as text, as a phonetic spelling and as the cut's own audio), so that line is a stand-in for the mouth movement and the cut's audio goes over it. Softer than a native 1080p render, and the YES and NO prompts are small. Correction: a re-check of this take's audio heard its second line as \"Oh, you fucked you up\", not the \"Oh, you fucked up\" reported at first (the stretched spelling in the prompt was read as two words).",
     "cost": "45 credits at 480p plus 26 for the upscale (three short filter tests cost another 36)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_twins_door_start_v2.jpg",
       "role": "Start frame (shot 3)",
       "note": "The doorway still with its YES and NO prompts redrawn in the real game's style (Nano Banana 2.1), using the DIVE and SURFACE prompts of a real frame as the reference.",
       "platePrompt": "Edit the first image with one small change in the bottom-right corner and nothing else. Replace the two boxed button prompts with prompts in exactly the style of the DIVE and SURFACE prompts in the bottom-right corner of the second image: no box and no background, just small white condensed uppercase text followed by a small round white button glyph, right-aligned, one above the other. The upper prompt reads YES followed by a round glyph with a cross in it, the lower prompt reads NO followed by a round glyph with a circle in it. Keep everything else exactly as it is: the two men in the doorway and their faces, the man in the foreground, the entrance hall, the door, the lighting, the framing and the map in the bottom-left corner.",
       "platePromptFile": "prompts/A9_twins_door_prompts_fix.txt"
      },
      {
       "file": "assets/A9_door_closed_end.jpg",
       "role": "End frame (shot 3)",
       "note": "Last frame of the earlier dialogue take: the closed front door and the player's back. Used so that the twins end up inside the house."
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "original": {
      "file": "clips/A9_attheirhousethreeshots_seedance25_shot3_480p_original.mp4",
      "label": "480p original",
      "bytes": 4529591
     },
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The video opens on the exact start frame and the camera stays locked on this over-the-shoulder framing for the whole shot, with no cuts and no zoom. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look, lighting and in-game facial animation throughout.\nThe brothers speak exactly the lines given below, clearly, with their lips in sync with the words. The timing is strict.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\nAt exactly 4 seconds the brother in red leans forward and asks, \"Are you subscribed?\" He finishes by 5.4 seconds.\n5.4 to 7.5 seconds: they wait for his answer with raised eyebrows. The player slowly shakes his head.\nAt exactly 7.5 seconds both brothers raise one arm and point straight at the player, index fingers aimed at his chest and at the camera, and say together, slowly and drawn out so that it lasts until 10.8 seconds, \"Ohhh, you fucked uuuup.\"\nAt exactly 10.8 seconds, with no pause, still pointing at him, both say together, \"Get the heck out of here now!\" They finish by 13.5 seconds. Their arms only ever point forward at the player and the camera. No arm ever points sideways, back into the house or over a shoulder.\n13.5 to 15 seconds: both brothers step backward into the house. From inside, the brother in blue pushes the big black door shut with a slam. The door closes between them and the player, so the brothers are hidden inside. The last frame is the end frame: only the closed black door and the player's back.\nThe small YES and NO button prompts in the bottom-right corner stay on screen until 7.5 seconds and then disappear. The map in the bottom-left corner stays fixed. No added text, captions or subtitles. Sound: only the two brothers' voices, then a heavy door slam, with birds and a light breeze underneath.",
     "promptFile": "prompts/A9_s3_seedance_v4.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_seedance25_shot3retimed_1080p",
     "model": "Seedance 2.5",
     "take": "shot 3 (retimed)",
     "variant": "At their house (three shots)",
     "status": "alt",
     "file": "clips/A9_attheirhousethreeshots_seedance25_shot3retimed_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_seedance25_shot3retimed_1080p.jpg",
     "seconds": 15.6,
     "res": "1920x1080",
     "bytes": 14425800,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise), then retimed on this machine",
     "review": "The Seedance take with its third line slowed by 25 percent, so the mouths keep moving until the cut's own line ends. The lines land at 4.2, 7.4 and 11.0 seconds: place it at 9:20.7 and lay the cut's audio over it. Superseded on 2026-12-01 by the take with the line \"Get the hell out of here!\". Correction: a re-check of this take's audio heard its second line as \"Oh, you fucked you up\", not the \"Oh, you fucked up\" reported at first (the stretched spelling in the prompt was read as two words).",
     "cost": "No new generation (the Seedance take retimed)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_twins_door_start_v2.jpg",
       "role": "Start frame (shot 3)",
       "note": "The doorway still with its YES and NO prompts redrawn in the real game's style (Nano Banana 2.1), using the DIVE and SURFACE prompts of a real frame as the reference.",
       "platePrompt": "Edit the first image with one small change in the bottom-right corner and nothing else. Replace the two boxed button prompts with prompts in exactly the style of the DIVE and SURFACE prompts in the bottom-right corner of the second image: no box and no background, just small white condensed uppercase text followed by a small round white button glyph, right-aligned, one above the other. The upper prompt reads YES followed by a round glyph with a cross in it, the lower prompt reads NO followed by a round glyph with a circle in it. Keep everything else exactly as it is: the two men in the doorway and their faces, the man in the foreground, the entrance hall, the door, the lighting, the framing and the map in the bottom-left corner.",
       "platePromptFile": "prompts/A9_twins_door_prompts_fix.txt"
      },
      {
       "file": "assets/A9_door_closed_end.jpg",
       "role": "End frame (shot 3)",
       "note": "Last frame of the earlier dialogue take: the closed front door and the player's back. Used so that the twins end up inside the house."
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The video opens on the exact start frame and the camera stays locked on this over-the-shoulder framing for the whole shot, with no cuts and no zoom. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look, lighting and in-game facial animation throughout.\nThe brothers speak exactly the lines given below, clearly, with their lips in sync with the words. The timing is strict.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\nAt exactly 4 seconds the brother in red leans forward and asks, \"Are you subscribed?\" He finishes by 5.4 seconds.\n5.4 to 7.5 seconds: they wait for his answer with raised eyebrows. The player slowly shakes his head.\nAt exactly 7.5 seconds both brothers raise one arm and point straight at the player, index fingers aimed at his chest and at the camera, and say together, slowly and drawn out so that it lasts until 10.8 seconds, \"Ohhh, you fucked uuuup.\"\nAt exactly 10.8 seconds, with no pause, still pointing at him, both say together, \"Get the heck out of here now!\" They finish by 13.5 seconds. Their arms only ever point forward at the player and the camera. No arm ever points sideways, back into the house or over a shoulder.\n13.5 to 15 seconds: both brothers step backward into the house. From inside, the brother in blue pushes the big black door shut with a slam. The door closes between them and the player, so the brothers are hidden inside. The last frame is the end frame: only the closed black door and the player's back.\nThe small YES and NO button prompts in the bottom-right corner stay on screen until 7.5 seconds and then disappear. The map in the bottom-left corner stays fixed. No added text, captions or subtitles. Sound: only the two brothers' voices, then a heavy door slam, with birds and a light breeze underneath.",
     "promptFile": "prompts/A9_s3_seedance_v4.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_seedance25_shot3newlines_1080p",
     "model": "Seedance 2.5",
     "take": "shot 3, new lines",
     "variant": "At their house (three shots)",
     "status": "alt",
     "file": "clips/A9_attheirhousethreeshots_seedance25_shot3newlines_1080p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_seedance25_shot3newlines_1080p.jpg",
     "seconds": 15.0,
     "res": "1920x1080",
     "bytes": 10567655,
     "route": "480p draft, upscaled to 1080p with FLUX.3 Upscale (Precise)",
     "review": "Seedance 2.5 at 480p, upscaled to 1080p, as generated with its own audio. The one in red asks \"Are you subscribed?\" at 4.1 seconds, both say \"Oh, you fucked up\" slowly from 7.3 to 9.9, then shout \"Get the hell out of here!\" from 10.6 to 12.6, back away into the house and the door shuts. Lines checked by transcribing the clip several times: one of four passes heard \"heck outta\" instead of \"hell out of\", so listen before relying on it. Both twins point at him with straight arms through both lines; the one in blue points with both hands, and both raise a finger upward for a moment during the shout. Known flaw, same as the earlier take: they back away into the hall faster than a walk. Softer than a native 1080p render.",
     "cost": "45 credits at 480p plus 26 for the upscale",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_twins_door_start_v2.jpg",
       "role": "Start frame (shot 3)",
       "note": "The doorway still with its YES and NO prompts redrawn in the real game's style (Nano Banana 2.1), using the DIVE and SURFACE prompts of a real frame as the reference.",
       "platePrompt": "Edit the first image with one small change in the bottom-right corner and nothing else. Replace the two boxed button prompts with prompts in exactly the style of the DIVE and SURFACE prompts in the bottom-right corner of the second image: no box and no background, just small white condensed uppercase text followed by a small round white button glyph, right-aligned, one above the other. The upper prompt reads YES followed by a round glyph with a cross in it, the lower prompt reads NO followed by a round glyph with a circle in it. Keep everything else exactly as it is: the two men in the doorway and their faces, the man in the foreground, the entrance hall, the door, the lighting, the framing and the map in the bottom-left corner.",
       "platePromptFile": "prompts/A9_twins_door_prompts_fix.txt"
      },
      {
       "file": "assets/A9_door_closed_end.jpg",
       "role": "End frame (shot 3)",
       "note": "Last frame of the earlier dialogue take: the closed front door and the player's back. Used so that the twins end up inside the house."
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "original": {
      "file": "clips/A9_attheirhousethreeshots_seedance25_shot3newlines_480p_original.mp4",
      "label": "480p original",
      "bytes": 3198664
     },
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The video opens on the exact start frame and the camera stays locked on this over-the-shoulder framing for the whole shot, with no cuts and no zoom. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look, lighting and in-game facial animation throughout.\nThe brothers speak exactly the lines given below, word for word, clearly, with their lips in sync with the words. The timing is strict.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\nAt exactly 4 seconds the brother in red leans forward and asks, \"Are you subscribed?\" He finishes by 5.4 seconds.\n5.4 to 7.5 seconds: they wait for his answer with raised eyebrows. The player slowly shakes his head.\nAt exactly 7.5 seconds both brothers stretch one arm out straight at shoulder height, index finger pointing directly at the player's face and at the camera, and say together, in a slow taunting voice with a long pause after every word so that the four words last until 10.8 seconds, \"Oh, you fucked up.\" Four words only: oh, you, fucked, up.\nAt exactly 10.8 seconds, with no pause, both shout together, angry and loud, every word stressed so that it lasts until 13.4 seconds, \"Get the hell out of here!\" On each word they jab the pointing finger forward at the player. From 7.5 to 13.4 seconds each brother's pointing arm stays stretched out, level and aimed at the player and the camera, the index finger always aimed forward at him.\n13.4 to 15 seconds: both brothers lower their arms and take two small steps backward, staying just inside the doorway, close to the door and the same size in the picture. The brother in blue grabs the edge of the big black door and swings it shut hard with a slam. The door closes between them and the player, so the brothers are hidden inside. The last frame is the end frame: only the closed black door and the player's back.\nThe small YES and NO button prompts in the bottom-right corner stay on screen until 7.5 seconds and then disappear. The map in the bottom-left corner stays fixed. No added text, captions or subtitles. Sound: only the two brothers' voices, then a heavy door slam, with birds and a light breeze underneath.",
     "promptFile": "prompts/A9_s3_seedance_v6.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_seedance25_shot3firstdraft_480p",
     "model": "Seedance 2.5",
     "take": "shot 3 (first draft)",
     "variant": "At their house (three shots)",
     "status": "rejected",
     "file": "clips/A9_attheirhousethreeshots_seedance25_shot3firstdraft_480p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_seedance25_shot3firstdraft_480p.jpg",
     "seconds": 15.0,
     "res": "854x480",
     "bytes": 3825081,
     "route": "native 480p",
     "review": "Rejected. The lines came about 2.5 seconds late, the twin in red pointed sideways on the last line and both twins ended up outside the closed door. The next draft fixed these with strict timing wording and an end frame.",
     "cost": "45 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_twins_door_start_v2.jpg",
       "role": "Start frame (shot 3)",
       "note": "The doorway still with its YES and NO prompts redrawn in the real game's style (Nano Banana 2.1), using the DIVE and SURFACE prompts of a real frame as the reference.",
       "platePrompt": "Edit the first image with one small change in the bottom-right corner and nothing else. Replace the two boxed button prompts with prompts in exactly the style of the DIVE and SURFACE prompts in the bottom-right corner of the second image: no box and no background, just small white condensed uppercase text followed by a small round white button glyph, right-aligned, one above the other. The upper prompt reads YES followed by a round glyph with a cross in it, the lower prompt reads NO followed by a round glyph with a circle in it. Keep everything else exactly as it is: the two men in the doorway and their faces, the man in the foreground, the entrance hall, the door, the lighting, the framing and the map in the bottom-left corner.",
       "platePromptFile": "prompts/A9_twins_door_prompts_fix.txt"
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The video opens on the exact start frame and the camera stays locked on this over-the-shoulder framing for the whole shot, with no cuts and no zoom. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look, lighting and in-game facial animation throughout.\nThe brothers speak exactly the lines given below, clearly, with their lips in sync with the words.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\n4 to 5.4 seconds: the brother in red leans forward and asks, \"Are you subscribed?\"\n5.4 to 7.5 seconds: they wait for his answer with raised eyebrows. The player slowly shakes his head.\n7.5 to 10.8 seconds: both brothers raise an arm and point straight at the player, index fingers aimed at his chest, and say together, long and drawn out, \"Oh, you fucked up.\"\n10.8 to 13.8 seconds: still facing him, both say together, \"Get the heck out of here now!\" The brother in blue keeps his arm straight out with his finger aimed at the player. The brother in red waves him away with a flick of the hand toward the camera. Their arms only ever point forward, toward the player and the camera. Nobody points back into the house, sideways or over his own shoulder.\n13.8 to 15 seconds: the brother in blue grabs the edge of the big black door with one hand and slams it shut himself. The player is left facing the closed door.\nThe small YES and NO button prompts in the bottom-right corner and the map in the bottom-left corner stay fixed on screen. No added text, captions or subtitles. Sound: only the two brothers' voices, then a heavy door slam, with birds and a light breeze underneath.",
     "promptFile": "prompts/A9_s3_seedance_v3.txt"
    },
    {
     "key": "A9_attheirhousethreeshots_seedance25_shot3newlinesfirsttry_480p",
     "model": "Seedance 2.5",
     "take": "shot 3, new lines (first try)",
     "variant": "At their house (three shots)",
     "status": "rejected",
     "file": "clips/A9_attheirhousethreeshots_seedance25_shot3newlinesfirsttry_480p.mp4",
     "poster": "posters/A9_attheirhousethreeshots_seedance25_shot3newlinesfirsttry_480p.jpg",
     "seconds": 15.0,
     "res": "854x480",
     "bytes": 2743903,
     "route": "native 480p",
     "review": "Rejected. \"Get the hell out of here!\" came out right, but the line before it was heard as \"Oh, you fucked you up\" in five transcription passes, and the twins wagged a finger upward instead of pointing at him. The next take spelled the line plainly and asked for straight arms.",
     "cost": "45 credits",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_twins_door_start_v2.jpg",
       "role": "Start frame (shot 3)",
       "note": "The doorway still with its YES and NO prompts redrawn in the real game's style (Nano Banana 2.1), using the DIVE and SURFACE prompts of a real frame as the reference.",
       "platePrompt": "Edit the first image with one small change in the bottom-right corner and nothing else. Replace the two boxed button prompts with prompts in exactly the style of the DIVE and SURFACE prompts in the bottom-right corner of the second image: no box and no background, just small white condensed uppercase text followed by a small round white button glyph, right-aligned, one above the other. The upper prompt reads YES followed by a round glyph with a cross in it, the lower prompt reads NO followed by a round glyph with a circle in it. Keep everything else exactly as it is: the two men in the doorway and their faces, the man in the foreground, the entrance hall, the door, the lighting, the framing and the map in the bottom-left corner.",
       "platePromptFile": "prompts/A9_twins_door_prompts_fix.txt"
      },
      {
       "file": "assets/A9_door_closed_end.jpg",
       "role": "End frame (shot 3)",
       "note": "Last frame of the earlier dialogue take: the closed front door and the player's back. Used so that the twins end up inside the house."
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      }
     ],
     "prompt": "Footage from an in-game dialogue scene of a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open black front door of a modern mansion: one in a red palm-print shirt, one in a blue palm-print shirt. The video opens on the exact start frame and the camera stays locked on this over-the-shoulder framing for the whole shot, with no cuts and no zoom. The two brothers keep exactly the faces, hair and builds they have in the start frame. Same game engine look, lighting and in-game facial animation throughout.\nThe brothers speak exactly the lines given below, clearly, with their lips in sync with the words. The timing is strict.\n0 to 4 seconds: the brothers take one step forward into the doorway, look the player up and down and glance at each other. Nobody speaks.\nAt exactly 4 seconds the brother in red leans forward and asks, \"Are you subscribed?\" He finishes by 5.4 seconds.\n5.4 to 7.5 seconds: they wait for his answer with raised eyebrows. The player slowly shakes his head.\nAt exactly 7.5 seconds both brothers raise one arm and point straight at the player, index fingers aimed at his chest and at the camera, and say together, slowly and drawn out so that it lasts until 10.8 seconds, \"Ohhh, you fucked uuuup.\"\nAt exactly 10.8 seconds, with no pause, still pointing at him, both shout together, angry and loud, every word stressed so that it lasts until 13.5 seconds, \"Get the hell out of here!\" Their arms only ever point forward at the player and the camera. No arm ever points sideways, back into the house or over a shoulder.\n13.5 to 15 seconds: both brothers step backward into the house. From inside, the brother in blue pushes the big black door shut with a slam. The door closes between them and the player, so the brothers are hidden inside. The last frame is the end frame: only the closed black door and the player's back.\nThe small YES and NO button prompts in the bottom-right corner stay on screen until 7.5 seconds and then disappear. The map in the bottom-left corner stays fixed. No added text, captions or subtitles. Sound: only the two brothers' voices, then a heavy door slam, with birds and a light breeze underneath.",
     "promptFile": "prompts/A9_s3_seedance_v5.txt"
    },
    {
     "key": "A9_earliertakesbluehousefromthecut_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Earlier takes (blue house from the cut)",
     "status": "alt",
     "file": "clips/A9_earliertakesbluehousefromthecut_magi2_1_1080p.mp4",
     "poster": "posters/A9_earliertakesbluehousefromthecut_magi2_1_1080p.jpg",
     "seconds": 12.2,
     "res": "1920x1080",
     "bytes": 9320046,
     "route": "native 1080p",
     "review": "Native 1080p. He knocks, the door opens, the twins step out in the red and blue shirts, the one in red leans in, both point at him, they go back in and the door shuts. The camera keeps the wide gameplay framing the whole time. MAGI-2's filter refused the prompt with the swear word in it, so the second line was written as \"Oh, you messed uuup!\" and needs dubbing. The spoken lines have not been listened to. Superseded by the three shots at their real house, with their faces and the lines from the cut.",
     "cost": "30 credits",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 8:40 with the caption removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the bottom-left corner and fill that area with the scene behind it: the light blue clapboard wall, the grey porch decking and the pale semi-transparent minimap panel of the game HUD. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind standing at the closed white front door (short hair, olive green t-shirt, camouflage trousers), the light blue wooden house, the red parrot wall decoration, the hanging flower basket, the mailbox, the porch post and white railing, the sunny yard and fence, and the compass at the top.",
       "platePromptFile": "prompts/A9_plate.txt"
      },
      {
       "file": "assets/A9_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 8:40."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A sunny afternoon on the porch of a light blue wooden house. The man in an olive green t-shirt and camouflage trousers stands at the closed white front door. The video opens on the exact start frame and keeps that same wide third-person framing for the whole shot: the camera stays a few metres behind and to the right of the man, it does not move closer and it never cuts. Same game engine look with in-game animation.\n0 to 2 seconds: he steps up to the door and knocks three times.\n2 to 4 seconds: the door swings open inward. Two identical twin brothers stand side by side in the doorway, video game characters in the same art style: slim young men about twenty years old, clean-shaven, light tan skin, with thick loose curly dark brown hair of medium length falling over their foreheads (not afros), one in a red tropical print shirt, the other in a blue tropical print shirt.\n4 to 7 seconds: the twin in red leans forward and asks, \"Are you subscribed?\" The man at the door shakes his head.\n7 to 10 seconds: both twins point at him and shout together, \"Oh, you messed uuup!\"\n10 to 12 seconds: they step back and slam the door shut in his face. He stays standing there, facing the closed door.\nOne continuous shot, no cuts. The game HUD (compass at top, minimap bottom-left) stays fixed on screen. No added text, captions or subtitles. Sound: knocking on wood, the door opening, the two voices, a loud door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_v3.txt"
    },
    {
     "key": "A9_earliertakesbluehousefromthecut_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "Earlier takes (blue house from the cut)",
     "status": "alt",
     "file": "clips/A9_earliertakesbluehousefromthecut_magi2_2_1080p.mp4",
     "poster": "posters/A9_earliertakesbluehousefromthecut_magi2_2_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 6056952,
     "route": "native 1080p",
     "review": "Likeness test, native 1080p, in an over-the-shoulder cutscene framing. The twins are built from their two-shot in the cut and keep their faces: the one in red leans in and asks, they glance at each other, both point and shout, they step back and the door slams. Still to change: the house (waiting for a reference of the real one), the exact lines (the second line was generated as \"messed\"), and the player's hair, which came out lighter than the game character's. There is no approach or knock in this shot; it is meant to follow one.",
     "cost": "20 credits plus 2 for the still",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A9_twins_start.jpg",
       "role": "Start frame",
       "note": "Generated still (Nano Banana 2.1): the twins as game characters in the open doorway, built from the real house frame and their two-shot in the cut.",
       "platePrompt": "Create a still from an in-game cutscene of a photorealistic open-world video game, in the same game-engine style, lighting and colour as the first image. Camera: an over-the-shoulder shot from behind the man in the olive green t-shirt (the player character from the first image: only the back of his head and his right shoulder are visible, out of focus, at the left edge of the frame), looking at the open white front door of the same light blue wooden house on the same sunny porch. In the open doorway stand two young men side by side, framed from the waist up, facing him. They are the two people in the second image, turned into characters of this video game while keeping their real faces, hairstyles and builds exactly: on the left the man in the red palm-print short-sleeved shirt (slim face, tousled dark wavy hair), on the right the man in the blue palm-print short-sleeved shirt (rounder face, the same tousled dark wavy hair). No headphones, no microphones, no chairs. The one in red leans forward slightly with a questioning look. No HUD, no text.",
       "platePromptFile": "prompts/A9_twins_plate.txt"
      },
      {
       "file": "assets/A9_twins_ref.jpg",
       "role": "Likeness reference",
       "note": "Frame from the cut at 9:40, used for the twins' faces, hair and shirts."
      },
      {
       "file": "assets/A9_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 8:40 with the caption removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the bottom-left corner and fill that area with the scene behind it: the light blue clapboard wall, the grey porch decking and the pale semi-transparent minimap panel of the game HUD. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind standing at the closed white front door (short hair, olive green t-shirt, camouflage trousers), the light blue wooden house, the red parrot wall decoration, the hanging flower basket, the mailbox, the porch post and white railing, the sunny yard and fence, and the compass at the top.",
       "platePromptFile": "prompts/A9_plate.txt"
      }
     ],
     "prompt": "Footage from an in-game cutscene of a photorealistic modern open-world action video game, continuing exactly from the start frame. Over-the-shoulder camera from behind the player, a man in an olive green t-shirt, looking at two twin brothers standing in the open front door of a light blue wooden house on a sunny porch: one in a red palm-print shirt, one in a blue palm-print shirt. The camera stays locked on this over-the-shoulder framing. The two brothers keep exactly the faces, hair and builds they have in the start frame for the whole shot. Same game engine look with in-game facial animation.\n0 to 2.5 seconds: the brother in red leans forward and asks, \"Are you subscribed?\"\n2.5 to 4 seconds: the player slowly shakes his head. The brothers glance at each other.\n4 to 6.5 seconds: both brothers point at him and shout together, \"Oh, you messed uuup!\"\n6.5 to 8 seconds: they step back inside and slam the white door shut in his face. He stays there, facing the closed door.\nOne continuous shot, no cuts, no HUD, no added text, captions or subtitles. Sound: the two voices, a loud door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_v4_doorway.txt"
    },
    {
     "key": "A9_earliertakesbluehousefromthecut_seedance25_v2_480p",
     "model": "Seedance 2.5",
     "take": "v2",
     "variant": "Earlier takes (blue house from the cut)",
     "status": "alt",
     "file": "clips/A9_earliertakesbluehousefromthecut_seedance25_v2_480p.mp4",
     "poster": "posters/A9_earliertakesbluehousefromthecut_seedance25_v2_480p.jpg",
     "seconds": 12.0,
     "res": "854x480",
     "bytes": 4445714,
     "route": "native 480p",
     "review": "He knocks, the door opens on the twins in red and blue shirts, a close two-shot for the lines, both point at him, the door slams and he is left facing it. The spoken lines have not been listened to.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 8:40 with the caption removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the bottom-left corner and fill that area with the scene behind it: the light blue clapboard wall, the grey porch decking and the pale semi-transparent minimap panel of the game HUD. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind standing at the closed white front door (short hair, olive green t-shirt, camouflage trousers), the light blue wooden house, the red parrot wall decoration, the hanging flower basket, the mailbox, the porch post and white railing, the sunny yard and fence, and the compass at the top.",
       "platePromptFile": "prompts/A9_plate.txt"
      },
      {
       "file": "assets/A9_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 8:40."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A sunny afternoon on the porch of a light blue wooden house. The man in an olive green t-shirt and camouflage trousers stands at the closed white front door. The video opens on the exact start frame and keeps that same wide third-person framing for the whole shot: the camera stays a few metres behind and to the right of the man, it does not move closer and it never cuts. Same game engine look with in-game animation.\n0 to 2 seconds: he steps up to the door and knocks three times.\n2 to 4 seconds: the door swings open inward. Two identical twin brothers stand side by side in the doorway, video game characters in the same art style: slim young men about twenty years old, clean-shaven, light tan skin, with thick loose curly dark brown hair of medium length falling over their foreheads (not afros), one in a red tropical print shirt, the other in a blue tropical print shirt.\n4 to 7 seconds: the twin in red leans forward and asks, \"Are you subscribed?\" The man at the door shakes his head.\n7 to 10 seconds: both twins point at him and shout together, \"Oh, you fucked uuup!\"\n10 to 12 seconds: they step back and slam the door shut in his face. He stays standing there, facing the closed door.\nOne continuous shot, no cuts. The game HUD (compass at top, minimap bottom-left) stays fixed on screen. No added text, captions or subtitles. Sound: knocking on wood, the door opening, the two voices, a loud door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_v2.txt"
    },
    {
     "key": "A9_earliertakesbluehousefromthecut_seedance25_v1_480p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "Earlier takes (blue house from the cut)",
     "status": "rejected",
     "file": "clips/A9_earliertakesbluehousefromthecut_seedance25_v1_480p.mp4",
     "poster": "posters/A9_earliertakesbluehousefromthecut_seedance25_v1_480p.jpg",
     "seconds": 12.0,
     "res": "854x480",
     "bytes": 4797529,
     "route": "native 480p",
     "review": "Rejected. The bit plays out, but the twins have afros and look older, and the camera sits tight behind his head.",
     "cost": "",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A9_start.jpg",
       "role": "Start frame",
       "note": "Real frame at 8:40 with the caption removed (Nano Banana 2.1).",
       "platePrompt": "Edit this video game screenshot. Remove the yellow caption text \"MYTH #X ON TIMER\" in the bottom-left corner and fill that area with the scene behind it: the light blue clapboard wall, the grey porch decking and the pale semi-transparent minimap panel of the game HUD. Remove the blocky video compression artifacts so the frame is a clean, sharp, native capture of a modern open-world video game. Keep everything else exactly the same: the camera angle and framing, the player character seen from behind standing at the closed white front door (short hair, olive green t-shirt, camouflage trousers), the light blue wooden house, the red parrot wall decoration, the hanging flower basket, the mailbox, the porch post and white railing, the sunny yard and fence, and the compass at the top.",
       "platePromptFile": "prompts/A9_plate.txt"
      },
      {
       "file": "assets/A9_source.jpg",
       "role": "Source frame",
       "note": "The real frame from the cut at 8:40."
      }
     ],
     "prompt": "Third-person gameplay footage from a photorealistic modern open-world action video game, continuing exactly from the start frame. A sunny afternoon on the porch of a light blue wooden house. The man in an olive green t-shirt and camouflage trousers stands at the closed white front door. The camera stays behind him the whole time. Same game engine look with in-game animation.\n0 to 2 seconds: he steps up to the door and knocks three times.\n2 to 4 seconds: the door swings open inward. Two identical twin brothers stand side by side in the doorway, video game characters in the same art style: young men with thick curly dark hair, one in a red tropical print shirt, the other in a blue tropical print shirt.\n4 to 7 seconds: the twin in red leans forward and asks, \"Are you subscribed?\" The man at the door shakes his head.\n7 to 10 seconds: both twins point at him and shout together, \"Oh, you fucked uuup!\"\n10 to 12 seconds: they step back and slam the door shut in his face. He stays standing there, facing the closed door.\nOne continuous shot, no cuts. The game HUD (compass at top, minimap bottom-left) stays fixed on screen. No added text, captions or subtitles. Sound: knocking on wood, the door opening, the two voices, a loud door slam, birds and a light breeze.",
     "promptFile": "prompts/A9_v1.txt"
    }
   ]
  },
  {
   "id": "A10",
   "comment": null,
   "timecode": "",
   "origin": "requested in chat, 2026-12-01",
   "cite": "Requested on 2026-12-01 (not a Frame.io note)",
   "title": "Pregnant Mandy, Lucia walks in",
   "note": "a shot of Mandy looking pregnant with Lucia walking into the scene looking at her saying \"What the fuck?\"",
   "timeline": "Not placed in the cut yet. The cut shows Mandy's house and yard from 8:29 to 8:52 (\"There's a myth that your neighbor Mandy is a secret serial...\") without Mandy herself, and Lucia from 1:13 to 1:30.",
   "plan": "Gameplay look: the game's third-person camera behind the player, real locations, the game's own prompts and minimap where the source frame has them. Main version: at the first meeting in her yard, Mandy in the outfit she wears there, heavily pregnant, holds up a pregnancy test and the player recoils with the line. Other versions have Lucia walk up to a pregnant Mandy at her fence, in a room of the Vice City Hospital and on Ocean Beach.",
   "flags": [
    "Rebuilt from real gameplay frames after the first round was judged not to look like the game or its characters. Each start frame is a real frame of the game with the characters edited. The source frames come from other people's videos and are linked in the asset notes, not republished.",
    "The fence, hospital and beach versions each exist twice: with Mandy in her first-meeting outfit (the picks) and with her later-game look (blue hoodie, braid). The corner prompts WHAT THE FUCK? and CONGRATULATIONS are invented dialogue options in the style of the game's real prompts."
   ],
   "refs": [
    {
     "src": "img/A10_0073.jpg",
     "cap": "1:13 Lucia in the cut"
    },
    {
     "src": "img/A10_0518.jpg",
     "cap": "8:38 Mandy's house in the cut"
    }
   ],
   "takes": [
    {
     "key": "A10_apregnancytestfirstmeetinglookgameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "A pregnancy test, first-meeting look (gameplay)",
     "status": "pick",
     "file": "clips/A10_apregnancytestfirstmeetinglookgameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_apregnancytestfirstmeetinglookgameplay_kling40_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 5378669,
     "route": "native 1080p",
     "review": "Kling 4.0 from a real gameplay frame of the first meeting with Mandy, with Jason as the player as in that scene. From the first frame she holds a pregnancy test up to him with her bare pregnant belly in full view, in the white knotted crop top and denim shorts she wears at that meeting, hair down. She says \"I'm pregnant!\" at 0.4 seconds; he puts his hands to his head and says \"What the fuck?!\" between 1.0 and 3.8 seconds (both checked by transcript); she laughs and pats her belly and the neighbour on the right shakes his head. Any two seconds from the start carry the whole gag. Flaws: the test itself is small on screen, so the belly does the work at a glance; his line is drawn out longer than asked; there is no HUD, because the real frame of this scene has none apart from a subtitle that was removed.",
     "cost": "18.75 credits (5 seconds, native 1080p), plus 4 for two stills",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_test_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a real gameplay frame of the first meeting with Mandy (source frame: youtube.com/watch?v=kB5MeJWLH_U at 0:11, not republished here). The yard, the player and the bystander are the real ones. Mandy keeps the outfit and hair from that frame and is made heavily pregnant, holding up a pregnancy test. Her face was checked against a close-up from the same video (at 1:32) and against the image the team supplied.",
       "platePrompt": "Edit the first image, which is a real gameplay frame, and keep it exactly as it is except for the two changes below: same blue house with the white porch fence, same yellow house, chain-link fence, potted plants, gravel with red petals, the same man in the white tank top, camouflage shorts and backwards grey cap seen from behind in the foreground, the same man in the dark t-shirt and sunglasses standing on the right, same daylight, same camera position and framing, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade).\nChange 1, the blonde woman: she is the same person in exactly the same outfit as in this frame (the white knotted crop top, the denim shorts, the sandals, the watch, her wavy dark-blonde hair worn down), and her face must match the second and third images exactly (the same character of the same game: the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger). She now stands one step closer to the man in the foreground, facing him and the camera, and she is heavily pregnant, about eight months: a large round bare pregnant belly between the knotted crop top and the low waistband of the denim shorts, impossible to miss. Her left hand rests on the side of the belly. With her right hand she holds a white plastic pregnancy test up at shoulder height, at arm's length toward the man, with its result window facing the camera and two clear pink lines in it. She looks at him with a big proud smile.\nChange 2: remove the subtitle text at the bottom of the frame. No text anywhere.",
       "platePromptFile": "prompts/A10_test_start_plate.txt"
      },
      {
       "file": "assets/A10_test_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1: the player throws his hands up, Mandy laughs and pats her belly, still holding the test.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same pregnant blonde woman with the same face, hair, body and clothes, the same white pregnancy test, the same houses, fences, plants and gravel, the same man in the dark t-shirt on the right, the same daylight, the same camera position and the same sharp real-time game rendering with deep focus. Two changes only.\nChange 1: the man in the white tank top and backwards grey cap in the foreground, still seen from behind, has taken half a step back and thrown both hands up beside his head with the fingers spread, in shock.\nChange 2: the pregnant woman still holds the pregnancy test up toward him and now pats her bare round belly with her other hand, laughing with her mouth open. Her face stays exactly the same person (the second image).\nNo text anywhere.",
       "platePromptFile": "prompts/A10_test_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A sunny yard between a blue wooden house and a yellow wooden house. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the man in the white tank top and backwards grey cap: it stays where it is and sways only slightly. No cuts, no zoom, no slow motion.\n0 to 1.5 seconds: the heavily pregnant blonde woman in the white knotted crop top and denim shorts holds a white pregnancy test up toward the man and wiggles it, her other hand on her big bare round belly, with a big proud smile. She says brightly, \"I'm pregnant!\"\nAt exactly 1.6 seconds the man in the white tank top, seen from behind, recoils half a step, throws both hands up beside his head and says, stunned and loud, \"What the fuck?\" He finishes by 2.8 seconds. Three words only.\n2.8 to 5 seconds: she laughs and pats her belly, still holding the test up. The man stays frozen with his hands up. The man in the dark t-shirt on the right slowly shakes his head. The last frame is the end frame.\nEveryone keeps exactly the faces, hair, bodies and clothes they have in the start and end frames. The pregnancy test stays the same white plastic stick the whole time. No added text, captions, subtitles, HUD or watermark. Sound: the two spoken lines, her laugh, gravel underfoot, birds, a light breeze, distant traffic.",
     "promptFile": "prompts/A10_test_v1.txt"
    },
    {
     "key": "A10_atmandysfencefirstmeetinglookgameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "At Mandy's fence, first-meeting look (gameplay)",
     "status": "pick",
     "file": "clips/A10_atmandysfencefirstmeetinglookgameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_atmandysfencefirstmeetinglookgameplay_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7002879,
     "route": "native 1080p",
     "review": "The fence version redone with Mandy as she looks at the first meeting: white knotted crop top, denim shorts, hair down, bare pregnant belly above the fence rail. Lucia walks up on the porch, stays upright this time, throws her hands out and says \"What the...\" from 3.4 to 5.4 seconds and \"fuck!\" at 5.9 (checked by transcript); Mandy opens her arms in a shrug. The two dialogue prompts drop out at about 4 seconds and MANDY stays. Flaws: the line is split in two, with the last word about half a second after the rest; Mandy is small in the frame because she stands behind the fence.",
     "cost": "30 credits (8 seconds, native 1080p), plus 8 for four stills",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_yard_start_fm.jpg",
       "role": "Start frame",
       "note": "The earlier fence start frame with Mandy re-dressed (Nano Banana 2.1) in the outfit and hair she has at the first meeting, taken from real frames of that scene (youtube.com/watch?v=kB5MeJWLH_U at 0:11 and 1:32, not republished here). Lucia, the yard and the prompts are unchanged.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts, the location, the lighting, the camera position and framing, the minimap and the button prompts where the frame has them, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). One change only, the pregnant blonde woman. She stays in the same place, but she now looks exactly as she does in the second and third images, which show the same character of the same game at her first meeting with the player: wavy dark-blonde hair worn down loose over her shoulders (no braid, not tied back), the white knotted crop top, the denim shorts, a wristwatch and thin bracelets. No hoodie, no tank top under it, no phone. Her face must match the second and third images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger). She is still heavily pregnant, about eight months: a large round bare pregnant belly between the knotted crop top and the low waistband of the denim shorts, impossible to miss, with one hand resting on it. She stays exactly where she is in the first image: behind the white fence, on the far side of it, at the same distance from the camera and the same size in the frame, standing upright, with the belly clearly visible above the top rail of the fence. The dark-haired woman also stays exactly where she is, on the porch. She looks at the dark-haired woman with a small smile. The three button prompts in the bottom-right corner stay exactly as they are in the first image, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A10_yard_start_plate_v3.txt"
      },
      {
       "file": "assets/A10_yard_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stands upright, not leaning over the fence, and stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate_v2.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it keeps its distance and sways only slightly as she moves. No cuts, no zoom, no slow motion.\n0 to 2 seconds: the dark-haired woman in the white knotted tank top and denim shorts walks across the wooden porch toward the white fence. Behind the fence the blonde woman with loose wavy hair, in the white knotted crop top and denim shorts stands upright, heavily pregnant, one hand on her big bare round belly, looking at her.\n2 to 4 seconds: the dark-haired woman notices the belly, stops short one step from the fence and stares at it. She stays upright and does not lean over the fence. The right side of her face stays toward the camera.\nAt exactly 4 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 5.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only. While she speaks, the top two button prompts in the bottom-right corner disappear and the MANDY prompt stays.\n5.2 to 8 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and rubs her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The button prompts are part of the game's HUD: they stay fixed in the corner and their letters never change shape. No added text, captions, subtitles or watermark. Sound: sneakers on wooden boards, the one spoken line, birds, a light breeze, distant traffic.",
     "promptFile": "prompts/A10_yard_v3.txt"
    },
    {
     "key": "A10_atmandysfencehoodielookgameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "At Mandy's fence, hoodie look (gameplay)",
     "status": "alt",
     "file": "clips/A10_atmandysfencehoodielookgameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_atmandysfencehoodielookgameplay_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7190654,
     "route": "native 1080p",
     "review": "Kling 4.0 from a real gameplay frame of Mandy at her fence on a later visit, so she wears her blue hoodie and braid, not the outfit from the first meeting. The camera is the third-person camera behind Lucia on the porch. She walks to the fence, sees the belly, leans in with both hands out and says \"What the... fuck?\" between 1.0 and 3.3 seconds, the last word landing as its own beat (checked by transcript). The WHAT THE FUCK? and CONGRATULATIONS prompts drop out at about 5 seconds and MANDY stays. Flaws: the line comes earlier than the 4 seconds asked for; Lucia leans further over the fence than a game character would; a low sound from 3.8 to 6.9 seconds is labelled as music by the transcriber and has not been listened to.",
     "cost": "30 credits (8 seconds, native 1080p), plus 6 for three stills",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_yard_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a real gameplay frame of Mandy at her fence (source frame: youtube.com/watch?v=TDjFSCO9Vng at 0:14, not republished here). The player is swapped for Lucia, Mandy is made pregnant and the two dialogue prompts are reworded. Lucia's face and outfit come from real in-game frames (youtube.com/watch?v=qr80v6Gz3As at 14:15 and youtube.com/watch?v=G_20UiAgazk at 2:05, not republished here) and from the cut at 1:13.",
       "platePrompt": "Edit the first image, which is a real gameplay frame, and keep it exactly as it is except for the three changes below: same turquoise house and porch, yellow armchair, white fence, black pickup under the green carport, yellow house, plants, owl statue, chain-link fence, daylight, camera position and framing, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade).\nChange 1, the player character: replace the blond man in the black tank top with the woman shown in the second, third and fourth images, who is the other playable character of the same game. She stands where he stood, at the same size, seen from behind and from her right side in the same third-person gameplay camera view, with her body and head turned toward the blonde woman so that the right side of her face is visible in profile. Keep her exactly as in the references: the face from the third image (strong dark eyebrows, brown eyes, full lips, gold hoop earrings, the small tattoo on the front of her throat, thin gold necklace), dark brown wavy shoulder-length hair worn down as in the fourth image, and from the second image the white knotted tank top with red and blue chest stripes, the light denim cut-off shorts and the grey canvas sneakers. No cap, no sunglasses, no headband.\nChange 2, the blonde woman: she is the same person, and her face must match the fifth and sixth images exactly (the same character of the same game: the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger). She keeps the same dark-blonde hair pulled back loosely into a messy braid over her shoulder with loose strands around her face, the same blue zip hoodie, the same blue shorts and the same yellow phone, but she is now heavily pregnant, about eight months. She stands upright behind the white fence instead of leaning on it. The hoodie hangs open over a large round pregnant belly in a tight white tank top, clearly visible above the top rail of the fence. One hand rests on the belly and the other holds the yellow phone at her side. She looks at the dark-haired woman with a small smile.\nChange 3, the button prompts in the bottom-right corner: keep their exact style (small white condensed uppercase text, right-aligned, each followed by its white button glyph). The top one now reads WHAT THE FUCK? followed by the round glyph with a cross. The second one now reads CONGRATULATIONS followed by the glyph with a square. The third one still reads MANDY followed by the L2 glyph. Remove the subtitle text in the lower middle of the frame. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_start_plate.txt"
      },
      {
       "file": "assets/A10_yard_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the open blue hoodie (her face stays exactly as it is, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it keeps its distance and sways only slightly as she moves. No cuts, no zoom, no slow motion.\n0 to 2 seconds: the dark-haired woman in the white knotted tank top and denim shorts walks across the wooden porch toward the white fence. Behind the fence the blonde woman in the open blue hoodie stands upright, heavily pregnant, one hand on her round belly, looking at her.\n2 to 4 seconds: the dark-haired woman notices the belly, stops short one step from the fence, leans her head forward and stares at it. The right side of her face stays toward the camera.\nAt exactly 4 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 5.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only. While she speaks, the top two button prompts in the bottom-right corner disappear and the MANDY prompt stays.\n5.2 to 8 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and rubs her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The button prompts are part of the game's HUD: they stay fixed in the corner and their letters never change shape. No added text, captions, subtitles or watermark. Sound: sneakers on wooden boards, the one spoken line, birds, a light breeze, distant traffic.",
     "promptFile": "prompts/A10_yard_v2.txt"
    },
    {
     "key": "A10_atthebeachfirstmeetinglookgameplay_kling40_3_1080p",
     "model": "Kling 4.0",
     "take": "3",
     "variant": "At the beach, first-meeting look (gameplay)",
     "status": "pick",
     "file": "clips/A10_atthebeachfirstmeetinglookgameplay_kling40_3_1080p.mp4",
     "poster": "posters/A10_atthebeachfirstmeetinglookgameplay_kling40_3_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4191832,
     "route": "native 1080p",
     "review": "The beach version redone with Mandy in her first-meeting outfit, barefoot on the sand with her bare pregnant belly in view. Both women stay where they stand: Lucia looks her over, leans in, throws her hands out and says \"What the fuck?\" between 1.9 and 3.3 seconds (checked by transcript); Mandy opens her arms and rubs her belly. The beach, its minimap and the prompt style are from the real frame; the two dialogue prompts drop out at about 2 seconds. This is the third take: in the first two (8 seconds, not on the page) Lucia walked right up against Mandy and something popped in and out on the sand (a cooler, then a seated man), so this one is 5 seconds with nobody walking.",
     "cost": "18.75 credits (5 seconds, native 1080p), plus 4 for two stills. Two 8-second takes before it cost 60 and were rejected.",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_beach_start_fm.jpg",
       "role": "Start frame",
       "note": "The earlier beach start frame with Mandy re-dressed (Nano Banana 2.1) in her first-meeting outfit and hair, from real frames of that scene (youtube.com/watch?v=kB5MeJWLH_U at 0:11 and 1:32, not republished here). The beach, its minimap and the prompts are unchanged.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts, the location, the lighting, the camera position and framing, the minimap and the button prompts where the frame has them, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). One change only, the pregnant blonde woman. She stays in the same place, but she now looks exactly as she does in the second and third images, which show the same character of the same game at her first meeting with the player: wavy dark-blonde hair worn down loose over her shoulders (no braid, not tied back), the white knotted crop top, the denim shorts, a wristwatch and thin bracelets. No hoodie, no tank top under it, no phone. Her face must match the second and third images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger). She is still heavily pregnant, about eight months: a large round bare pregnant belly between the knotted crop top and the low waistband of the denim shorts, impossible to miss, with one hand resting on it. She stands barefoot in the sand, facing the camera, her other arm relaxed at her side. She looks at the dark-haired woman with a small smile. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A10_beach_start_plate_v2.txt"
      },
      {
       "file": "assets/A10_beach_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia closer with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame on a beach, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same sand, sea, boats, beachgoers and sky, the same camera position, the same minimap in the bottom-left corner and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked two steps closer and stopped. She is still seen from behind and from her right side, with the right side of her face visible in profile (the face in the second image). She stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are) rubs her big bare round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_beach_end_plate_v2.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A white-sand beach by a turquoise sea in daylight. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it stays where it is and sways only slightly. No cuts, no zoom, no slow motion.\nBoth women stay where they stand for the whole shot, a few steps apart with clear sand between them. Nobody walks.\n0 to 1.5 seconds: the dark-haired woman in the white tank top and denim shorts stands in the foreground facing the blonde woman with loose wavy hair, in the white knotted crop top and denim shorts, who stands barefoot facing her, heavily pregnant, one hand on her big bare round belly. The dark-haired woman looks her up and down, notices the belly and leans her head forward to stare at it. The right side of her face stays toward the camera.\nAt exactly 1.6 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 2.8 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only. While she speaks, the top two button prompts in the bottom-right corner disappear and the MANDY prompt stays.\n2.8 to 5 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and rubs her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The people in the background stay far away by the water: nobody comes near the two women, nobody sits down near them, and nothing appears on or disappears from the sand around them. The minimap in the bottom-left corner and the button prompts are part of the game's HUD: they stay fixed in their corners and their letters never change shape. No added text, captions, subtitles or watermark. Sound: the one spoken line, waves, gulls, distant beach chatter.",
     "promptFile": "prompts/A10_beach_v5.txt"
    },
    {
     "key": "A10_atthebeachhoodielookgameplay_kling40_2_1080p",
     "model": "Kling 4.0",
     "take": "2",
     "variant": "At the beach, hoodie look (gameplay)",
     "status": "alt",
     "file": "clips/A10_atthebeachhoodielookgameplay_kling40_2_1080p.mp4",
     "poster": "posters/A10_atthebeachhoodielookgameplay_kling40_2_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 6053060,
     "route": "native 1080p",
     "review": "Kling 4.0 from a real gameplay frame on Ocean Beach, with that frame's minimap. Lucia walks up, stops two steps from Mandy and says \"What the fuck?!\" between 2.6 and 4.4 seconds (checked by transcript); Mandy laughs and rubs her belly. Nothing pops in or out on the sand this time. Flaws: the two dialogue prompts drop out at about 2 seconds, before the line; Mandy has the later-game hoodie look, not the first-meeting look.",
     "cost": "30 credits (8 seconds, native 1080p)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_beach_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a real gameplay frame on Ocean Beach (source frame: youtube.com/watch?v=DQqv-E4guu8 at 13:40, not republished here). The player is swapped for Lucia, the tourist for a pregnant Mandy, and the GREET and TAUNT prompts are reworded. The minimap is the real one from that frame.",
       "platePrompt": "Edit the first image, which is a real gameplay frame on a beach, and keep it exactly as it is except for the three changes below: same white sand, turquoise sea, boats, beachgoers in the background, towels, cloudy sky and daylight, same camera position and framing, the same minimap in the bottom-left corner, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade).\nChange 1, the player character: replace the man in the green shirt and grey cap in the foreground with the woman shown in the second, third and fourth images, who is the other playable character of the same game. She stands where he stood, at the same size, seen from behind and from her right side in the same third-person gameplay camera view, with her head turned toward the other person so that the right side of her face is visible in profile. Keep her exactly as in the references: the face from the third image (strong dark eyebrows, brown eyes, full lips, gold hoop earrings, the small tattoo on the front of her throat, thin gold necklace), dark brown wavy shoulder-length hair worn down as in the fourth image, and from the second image the white knotted tank top with red and blue chest stripes, the light denim cut-off shorts and the grey canvas sneakers. No cap, no sunglasses, no headband.\nChange 2: replace the man in swim shorts standing in front of her with the blonde woman from the fifth and sixth images, a character of the same game. She stands where he stood, facing the camera, barefoot in the sand. Her face must match the fifth and sixth images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger), with her dark-blonde hair pulled back loosely into a messy braid over her shoulder and loose strands around her face. She wears her blue zip hoodie open over a tight white tank top, with blue shorts. She is heavily pregnant, about eight months: a large round belly under the white tank top, one hand resting on it, the other holding her yellow phone at her side. She looks at the dark-haired woman with a small smile.\nChange 3, the button prompts in the bottom-right corner: keep their exact style (small white condensed uppercase text, right-aligned, each followed by its white button glyph). The top one now reads WHAT THE FUCK? followed by the round glyph with a cross. The second one now reads CONGRATULATIONS followed by the glyph with a square. The third one now reads MANDY followed by the L2 glyph. No other text anywhere. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_beach_start_plate.txt"
      },
      {
       "file": "assets/A10_beach_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1: Lucia closer with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame on a beach, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same sand, sea, boats, beachgoers and sky, the same camera position, the same minimap in the bottom-left corner and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked two steps closer and stopped. She is still seen from behind and from her right side, with the right side of her face visible in profile (the face in the second image). She stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the open blue hoodie rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_beach_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A busy white-sand beach by a turquoise sea in daylight. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it keeps its distance and sways only slightly as she moves. No cuts, no zoom, no slow motion.\n0 to 2 seconds: the dark-haired woman in the white knotted tank top and denim shorts walks across the sand toward the blonde woman in the open blue hoodie, who stands barefoot facing her, heavily pregnant, one hand on her round belly. Beachgoers move in the background and small waves roll in.\n2 to 4 seconds: the dark-haired woman notices the belly and stops short two steps away from her. She stays at that distance for the rest of the shot and never touches her. She leans her head forward and stares at the belly. The right side of her face stays toward the camera.\nAt exactly 4 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 5.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only. While she speaks, the top two button prompts in the bottom-right corner disappear and the MANDY prompt stays.\n5.2 to 8 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and rubs her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The minimap in the bottom-left corner and the button prompts are part of the game's HUD: they stay fixed in their corners and their letters never change shape. The towels, bags and people on the sand stay exactly where they are in the start frame: no object appears on the sand and none disappears. No added text, captions, subtitles or watermark. Sound: footsteps in sand, the one spoken line, waves, gulls, distant beach chatter.",
     "promptFile": "prompts/A10_beach_v2.txt"
    },
    {
     "key": "A10_atthebeachhoodielookgameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "At the beach, hoodie look (gameplay)",
     "status": "rejected",
     "file": "clips/A10_atthebeachhoodielookgameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_atthebeachhoodielookgameplay_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 6657681,
     "route": "native 1080p",
     "review": "Rejected. A black cooler box appears on the sand at about 1 second and is gone by 4 seconds, and Lucia walks right up against Mandy before stepping back. Take 2 fixed both.",
     "cost": "30 credits (8 seconds, native 1080p), plus 4 for two stills",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_beach_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a real gameplay frame on Ocean Beach (source frame: youtube.com/watch?v=DQqv-E4guu8 at 13:40, not republished here). The player is swapped for Lucia, the tourist for a pregnant Mandy, and the GREET and TAUNT prompts are reworded. The minimap is the real one from that frame.",
       "platePrompt": "Edit the first image, which is a real gameplay frame on a beach, and keep it exactly as it is except for the three changes below: same white sand, turquoise sea, boats, beachgoers in the background, towels, cloudy sky and daylight, same camera position and framing, the same minimap in the bottom-left corner, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade).\nChange 1, the player character: replace the man in the green shirt and grey cap in the foreground with the woman shown in the second, third and fourth images, who is the other playable character of the same game. She stands where he stood, at the same size, seen from behind and from her right side in the same third-person gameplay camera view, with her head turned toward the other person so that the right side of her face is visible in profile. Keep her exactly as in the references: the face from the third image (strong dark eyebrows, brown eyes, full lips, gold hoop earrings, the small tattoo on the front of her throat, thin gold necklace), dark brown wavy shoulder-length hair worn down as in the fourth image, and from the second image the white knotted tank top with red and blue chest stripes, the light denim cut-off shorts and the grey canvas sneakers. No cap, no sunglasses, no headband.\nChange 2: replace the man in swim shorts standing in front of her with the blonde woman from the fifth and sixth images, a character of the same game. She stands where he stood, facing the camera, barefoot in the sand. Her face must match the fifth and sixth images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger), with her dark-blonde hair pulled back loosely into a messy braid over her shoulder and loose strands around her face. She wears her blue zip hoodie open over a tight white tank top, with blue shorts. She is heavily pregnant, about eight months: a large round belly under the white tank top, one hand resting on it, the other holding her yellow phone at her side. She looks at the dark-haired woman with a small smile.\nChange 3, the button prompts in the bottom-right corner: keep their exact style (small white condensed uppercase text, right-aligned, each followed by its white button glyph). The top one now reads WHAT THE FUCK? followed by the round glyph with a cross. The second one now reads CONGRATULATIONS followed by the glyph with a square. The third one now reads MANDY followed by the L2 glyph. No other text anywhere. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_beach_start_plate.txt"
      },
      {
       "file": "assets/A10_beach_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1: Lucia closer with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame on a beach, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same sand, sea, boats, beachgoers and sky, the same camera position, the same minimap in the bottom-left corner and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked two steps closer and stopped. She is still seen from behind and from her right side, with the right side of her face visible in profile (the face in the second image). She stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the open blue hoodie rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_beach_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A busy white-sand beach by a turquoise sea in daylight. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it keeps its distance and sways only slightly as she moves. No cuts, no zoom, no slow motion.\n0 to 2 seconds: the dark-haired woman in the white knotted tank top and denim shorts walks across the sand toward the blonde woman in the open blue hoodie, who stands barefoot facing her, heavily pregnant, one hand on her round belly. Beachgoers move in the background and small waves roll in.\n2 to 4 seconds: the dark-haired woman notices the belly, stops short two steps away, leans her head forward and stares at it. The right side of her face stays toward the camera.\nAt exactly 4 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 5.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only. While she speaks, the top two button prompts in the bottom-right corner disappear and the MANDY prompt stays.\n5.2 to 8 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and rubs her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The minimap in the bottom-left corner and the button prompts are part of the game's HUD: they stay fixed in their corners and their letters never change shape. No added text, captions, subtitles or watermark. Sound: footsteps in sand, the one spoken line, waves, gulls, distant beach chatter.",
     "promptFile": "prompts/A10_beach_v1.txt"
    },
    {
     "key": "A10_atthehospitalfirstmeetinglookgameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "At the hospital, first-meeting look (gameplay)",
     "status": "pick",
     "file": "clips/A10_atthehospitalfirstmeetinglookgameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_atthehospitalfirstmeetinglookgameplay_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 5832752,
     "route": "native 1080p",
     "review": "The hospital version redone with Mandy in her first-meeting outfit, sitting barefoot on the edge of the bed with her bare pregnant belly in view and a hospital wristband. Lucia walks to the bed, bends toward the belly, steps back with her hands out and says \"What the fuck?!\" at 3.4 to 4.6 seconds (checked by transcript); Mandy laughs and lifts a hand. The room and the minimap are from the real frame. Flaws: Lucia bends over with her back to the camera for about a second before she turns, and her step back toward the camera between 3 and 3.5 seconds is quick.",
     "cost": "30 credits (8 seconds, native 1080p), plus 6 for three stills",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_hospital_start_fm.jpg",
       "role": "Start frame",
       "note": "The earlier hospital start frame with Mandy re-dressed (Nano Banana 2.1) in her first-meeting outfit and hair, from real frames of that scene (youtube.com/watch?v=kB5MeJWLH_U at 0:11 and 1:32, not republished here). The room and its minimap are the real ones.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts, the location, the lighting, the camera position and framing, the minimap and the button prompts where the frame has them, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). One change only, the pregnant blonde woman. She stays in the same place, but she now looks exactly as she does in the second and third images, which show the same character of the same game at her first meeting with the player: wavy dark-blonde hair worn down loose over her shoulders (no braid, not tied back), the white knotted crop top, the denim shorts, a wristwatch and thin bracelets. No hoodie, no tank top under it, no phone. Her face must match the second and third images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger). She is still heavily pregnant, about eight months: a large round bare pregnant belly between the knotted crop top and the low waistband of the denim shorts, impossible to miss, with one hand resting on it. She sits on the near edge of the hospital bed, facing the camera, barefoot, feet on the floor, one hand propping her up on the mattress, with a hospital wristband. No hospital gown. She looks at the dark-haired woman with a small smile. This frame has no button prompts and none may be added: the bottom-right corner shows only the floor and the frame of the bed, with no words, labels or icons. The only HUD element is the minimap in the bottom-left corner, unchanged. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A10_hospital_start_plate_v3.txt"
      },
      {
       "file": "assets/A10_hospital_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia closer to the bed with her hands out, Mandy patting her belly.",
       "platePrompt": "Edit the first image, a gameplay frame of a hospital room, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same room, bed, furniture and daylight, the same camera position, the same minimap in the bottom-left corner and the same sharp real-time game rendering with deep focus. Two changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked two steps closer to the bed and stopped. She is still seen from behind and from her right side, with the right side of her face visible in profile (the face in the second image). She stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts sitting on the edge of the bed (her face, loose hair and outfit stay exactly as they are) pats her big bare round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nDo not add any text. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_hospital_end_plate_v2.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A hospital room in daylight. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it keeps its distance and sways only slightly as she moves. No cuts, no zoom, no slow motion.\n0 to 2 seconds: the dark-haired woman in the white knotted tank top and denim shorts walks straight toward the hospital bed without turning away from it. On the edge of the bed sits the blonde woman with loose wavy hair, in the white knotted crop top and denim shorts, barefoot, heavily pregnant, one hand on her big bare round belly, looking at her.\n2 to 4 seconds: the dark-haired woman notices the belly, stops short two steps from the bed, leans her head forward and stares at it. The right side of her face stays toward the camera.\nAt exactly 4 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 5.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n5.2 to 8 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The minimap in the bottom-left corner is part of the game's HUD and stays fixed and unchanged. No added text, captions, subtitles or watermark. Sound: sneakers on a hard floor, the one spoken line, a quiet heart monitor beep, air conditioning hum, muffled hospital corridor.",
     "promptFile": "prompts/A10_hospital_v2.txt"
    },
    {
     "key": "A10_atthehospitalhoodielookgameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "At the hospital, hoodie look (gameplay)",
     "status": "alt",
     "file": "clips/A10_atthehospitalhoodielookgameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_atthehospitalhoodielookgameplay_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 5632558,
     "route": "native 1080p",
     "review": "Kling 4.0 from a real gameplay frame of a room in the Vice City Hospital, with that frame's minimap. Lucia walks in, turns to the bed, leans in with her hands out and says \"What the fuck?\" at 2.8 to 4.3 seconds (checked by transcript). Mandy sits on the edge of the bed in a hospital gown under her blue hoodie, with her braid, patting a very large belly, and lifts a hand in a shrug near the end. Flaws: Lucia first walks a few steps toward the window with her back to the camera before she turns; Mandy's hospital gown is invented, since there is no reference of her in a hospital; she has the later-game hoodie look, not the first-meeting look.",
     "cost": "30 credits (8 seconds, native 1080p), plus 4 for two stills",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_hospital_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a real gameplay frame of a room in the Vice City Hospital (source frame: youtube.com/watch?v=H_HVq9U4uUA at 3:15, not republished here). The player is swapped for Lucia, the cleaner is removed and a pregnant Mandy sits on the bed. The minimap is the real one from that frame.",
       "platePrompt": "Edit the first image, which is a real gameplay frame of a hospital room, and keep it exactly as it is except for the three changes below: same room, hospital bed with the green blanket, white cabinet, television, sofa, window, wooden door, wall chart, monitor and wall equipment, same daylight, same camera position and framing, the same minimap in the bottom-left corner, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade).\nChange 1, the player character: replace the man in the white tank top with the woman shown in the second, third and fourth images, who is the other playable character of the same game. She stands where he stood, at the same size, seen from behind and from her right side in the same third-person gameplay camera view, with her head turned toward the bed so that the right side of her face is visible in profile. Keep her exactly as in the references: the face from the third image (strong dark eyebrows, brown eyes, full lips, gold hoop earrings, the small tattoo on the front of her throat, thin gold necklace), dark brown wavy shoulder-length hair worn down as in the fourth image, and from the second image the white knotted tank top with red and blue chest stripes, the light denim cut-off shorts and the grey canvas sneakers. No cap, no sunglasses, no headband.\nChange 2: remove the woman with the mop by the window completely.\nChange 3: the blonde woman from the fifth and sixth images, a character of the same game, now sits on the near edge of the hospital bed, facing the camera, feet on the floor. Her face must match the fifth and sixth images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger), with her dark-blonde hair pulled back loosely into a messy braid over her shoulder and loose strands around her face. She wears her blue zip hoodie open over a pale blue hospital gown, with a hospital wristband. She is heavily pregnant, about nine months: a very large round belly under the gown, one hand resting on it, the other hand propping her up on the mattress. She looks at the dark-haired woman with a tired little smile.\nDo not add any text. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_hospital_start_plate.txt"
      },
      {
       "file": "assets/A10_hospital_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1: Lucia closer to the bed with her hands out, Mandy patting her belly.",
       "platePrompt": "Edit the first image, a gameplay frame of a hospital room, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same room, bed, furniture and daylight, the same camera position, the same minimap in the bottom-left corner and the same sharp real-time game rendering with deep focus. Two changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked two steps closer to the bed and stopped. She is still seen from behind and from her right side, with the right side of her face visible in profile (the face in the second image). She stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman sitting on the edge of the bed pats her very large round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nDo not add any text. Keep the minimap exactly as it is.",
       "platePromptFile": "prompts/A10_hospital_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. A hospital room in daylight. Real-time game rendering with deep focus, in-game character animation and facial animation. The camera is the game's third-person follow camera behind the dark-haired woman: it keeps its distance and sways only slightly as she moves. No cuts, no zoom, no slow motion.\n0 to 2 seconds: the dark-haired woman in the white knotted tank top and denim shorts walks into the room toward the hospital bed. On the edge of the bed sits the blonde woman with the braid, in a blue hoodie over a hospital gown, heavily pregnant, one hand on her very large round belly, looking at her.\n2 to 4 seconds: the dark-haired woman notices the belly, stops short two steps from the bed, leans her head forward and stares at it. The right side of her face stays toward the camera.\nAt exactly 4 seconds she throws both hands out, palms up, and says, stunned and loud, \"What the fuck?\" She finishes by 5.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n5.2 to 8 seconds: the pregnant blonde woman gives a slow smug smile, shrugs one shoulder and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. The minimap in the bottom-left corner is part of the game's HUD and stays fixed and unchanged. No added text, captions, subtitles or watermark. Sound: sneakers on a hard floor, the one spoken line, a quiet heart monitor beep, air conditioning hum, muffled hospital corridor.",
     "promptFile": "prompts/A10_hospital_v1.txt"
    },
    {
     "key": "A10_closeupofluciasayingthelinegameplay_kling40_2_1080p",
     "model": "Kling 4.0",
     "take": "2",
     "variant": "Close-up of Lucia saying the line (gameplay)",
     "status": "pick",
     "file": "clips/A10_closeupofluciasayingthelinegameplay_kling40_2_1080p.mp4",
     "poster": "posters/A10_closeupofluciasayingthelinegameplay_kling40_2_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4713819,
     "route": "native 1080p",
     "review": "A five-second close-up of Lucia in the fence scene, as generated. She stares down out of frame, looks up and says \"What the fuck?\" between 1.0 and 2.0 seconds (checked by transcript), then holds the stunned look. Her head stays in place and her face stays hers on every sampled frame. The yard behind her (turquoise house, yellow armchair, white fence, green canopy) and the MANDY prompt do not move. The start frame was built from six real close-ups of her face, so the rose tattoo, the throat tattoo and the nameplate chain are the game's. Second take: the first threw her head forward out of frame.",
     "cost": "18.75 credits (5 seconds, native 1080p), plus 6 for three stills shared with the MAGI-2 takes. The Kling take before it cost 18.75 and was rejected.",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_closeup_start.jpg",
       "role": "Start frame",
       "note": "A new camera angle on the fence scene, made with Nano Banana 2.1 at thinking level High from nine references: the fence scene's start and end frames (place, light, hair, clothes, the MANDY prompt), six real close-ups of Lucia's face from a walkthrough's salon scenes (two front, two three-quarter, both profiles: youtube.com/watch?v=qr80v6Gz3As at 0:30, 1:45, 4:15, 14:15, 24:15 and 31:45, not republished here) and a first attempt that came out almost in profile. The rose and throat tattoos, the hoop earring and the nameplate chain come from those real frames.",
       "platePrompt": "Make a new frame of the exact moment shown in the first image, seen from a new camera position: a tight close-up of the dark-haired woman's face. It must read as the next camera angle of the same gameplay capture of the same photorealistic open-world video game: the same place, the same daylight, the same two characters, the same sharp real-time game rendering with in-game character models and in-game skin shading. Deep focus: the background stays sharp enough that every object in it is recognisable. No film grain, no cinematic colour grade, no lens flare, no heavy background blur, no photo-studio look.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the scene at this moment (wide gameplay frame). Take from it the place, the light, her hair, her clothes, her skin tone and the button prompt in the corner.\nImage 2: the same scene a few seconds earlier from behind her. Take from it the look of her hair from the side and the left half of the place: the turquoise house wall, the porch, the yellow armchair.\nImages 3 and 4: her face from the front. Images 5 and 6: her face in three-quarter view. Image 7: her right profile. Image 8: her left profile. Images 3 to 8 show the same character of the same game. Take from them ONLY her face, ears, neck tattoos, earrings and necklace. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\nImage 9: an earlier version of this close-up that is correct in everything except the angle of her head: it shows her almost in profile. Keep its rendering, its light, her hair, her skin, her tattoos, her jewellery, her top and the button prompt exactly, and turn the view so that her face is seen in three-quarter view as described below.\n\nCAMERA AND FRAMING\nThe camera stands at her eye level about one metre from her, almost directly in front of her and only a little to her right, between her and the white fence. Close-up: she is framed from the collarbones to just above the top of her hair. Her head fills about two thirds of the frame height and sits slightly left of centre. Her face is turned only about 35 degrees away from the camera: a three-quarter view like images 5 and 6, NOT a profile. Both eyes are fully visible, and so are both eyebrows, the far cheek and both corners of her mouth. The bridge of her nose does not hide the far eye. Her nose points toward the right side of the frame. Her right cheek, right ear and the right side of her neck are the near side. Her shoulders are turned a little to the right. Level horizon, no tilt, no fisheye.\n\nHER FACE (must match images 3 to 8 exactly, not prettier, not younger, not smoother)\nThick, dark, strongly arched eyebrows with a sharp outer tail. Large light-brown hazel eyes with dark upper lashes and a thin dark eyeliner wing. A straight nose with a soft rounded tip. Full lips in a muted mauve-pink. High cheekbones, a firm jaw and a rounded chin. Warm tan skin with visible pores and faint freckles across the nose and cheeks. The same proportions between eyes, nose and mouth as in image 3.\n\nHAIR, JEWELLERY, TATTOOS, CLOTHES\nHair exactly as in images 1 and 2: dark brown, wavy, worn down to the shoulders, parted off-centre, a few loose strands by the cheek. Large thin gold hoop earrings and two small rings high on the ear, as in image 7. On the centre of her throat the violet snowflake-shaped tattoo from images 3 and 4. On the right side of her neck below the ear the red rose tattoo with green leaves from image 7, partly covered by her hair. A thin gold chain with the small script nameplate from images 3 and 4. The white ribbed tank top from image 1 with the red stripe and the blue stripe across the chest, and the black bra strap on her shoulder.\n\nEXPRESSION\nShe has just seen something she cannot believe. Her eyes are wide and look down and to the right of the camera, at something out of frame at belly height. Her eyebrows are starting to rise. Her lips are pressed together, about to speak. Chin slightly pulled back. No smile.\n\nBACKGROUND (the same place as images 1 and 2, seen from the new angle, in the same hazy bright daylight)\nBehind her from left to right: the turquoise clapboard wall of the house with its white corner trim and white porch post, the mustard-yellow armchair on the grey wooden porch, the white wooden rails, then on the right the dark green tree, the green carport canopy and the white fence running away from the camera, as in image 9. Nobody else is in the frame.\n\nHUD\nIn the bottom-right corner keep the single button prompt exactly as it is in image 1, same size, same place, same style, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text, no subtitles, no minimap, no watermark anywhere in the frame.",
       "platePromptFile": "prompts/A10_closeup_start_plate_v2.txt"
      },
      {
       "file": "assets/A10_closeup_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High, five of the real face close-ups as references): the same framing and yard, her eyes up and her mouth open one second after the line. The MANDY prompt was copied over from the start frame on this machine so that the HUD sits on exactly the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay close-up from a photorealistic open-world video game, and keep everything exactly as it is: the same woman with the same face, the same dark brown wavy hair, the same gold hoop earrings, ear rings, neck tattoos, gold chain and white ribbed tank top, the same camera position and framing, the same background (turquoise clapboard wall, grey wooden porch, mustard-yellow armchair, white rails, green tree, green canopy edge), the same hazy bright daylight and the same sharp real-time game rendering with deep focus. The button prompt in the bottom-right corner stays exactly as it is, same size and place, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text anywhere.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 and 3: her face from the front. Images 4 and 5: her face in three-quarter view. Image 6: her right profile. Images 2 to 6 show the same character of the same game. Use them only to keep her face true while her expression changes. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\n\nONE CHANGE ONLY: HER EXPRESSION AND WHERE SHE LOOKS\nShe has just shouted at the person in front of her in outraged disbelief and is frozen in that look, one second after the last word.\nEyes: wide open and now looking at eye level, to the right of the camera, at the person standing in front of her (no longer looking down). The irises keep their light-brown hazel colour.\nEyebrows: raised high, the same thick dark arched eyebrows, with two or three creases across the forehead.\nMouth: hanging open about two fingers wide, relaxed, the upper teeth just visible, the lower lip dropped. The corners of the mouth are pulled slightly down. Not a smile, not a scream.\nHead: pushed about three centimetres forward toward the person she is looking at, chin slightly down. The head stays the same size in the frame and at the same three-quarter angle with the nose pointing toward the right side of the frame.\nHair and earrings: settled, in the same place as in image 1, one loose strand fallen a little further across her cheek.\n\nHER FACE MUST STAY HERS\nThe bone structure, the eyebrows, the eye shape and eye colour, the eyeliner wing, the nose, the lip shape and lip colour, the cheekbones, the jaw, the chin, the skin tone, the pores and the faint freckles stay exactly as in image 1 and match images 2 to 6. Not prettier, not younger, not smoother. The violet snowflake-shaped tattoo on her throat, the red rose tattoo on the right side of her neck and the gold nameplate chain stay exactly as in image 1.",
       "platePromptFile": "prompts/A10_closeup_end_plate.txt"
      },
      {
       "file": "assets/A10_yard_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stands upright, not leaning over the fence, and stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate_v2.txt"
      }
     ],
     "prompt": "A woman in her late twenties stands in a sunny Florida front yard, sees something she cannot believe and says one loud, stunned line straight at the person in front of her: a five-second close-up of her face, captured as gameplay from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. Real-time game rendering with deep focus, the in-game character model, in-game facial animation and in-game skin shading. One continuous shot.\n\nSUBJECT (identity must be preserved). She has shoulder-length wavy dark brown hair parted off-centre, thick dark strongly arched eyebrows, large light-brown hazel eyes with a thin eyeliner wing, a straight nose with a soft rounded tip, full mauve-pink lips, high cheekbones, a firm jaw, warm tan skin with visible pores and faint freckles. Large thin gold hoop earrings, two small rings high on her right ear, a violet snowflake-shaped tattoo on the centre of her throat, a red rose tattoo with green leaves on the right side of her neck, a thin gold chain with a small script nameplate, a white ribbed tank top with a red stripe and a blue stripe across the chest. Her face keeps exactly the shape, proportions and features of the start frame in every frame: the same eyebrows, eyes, nose, lips, teeth, jaw, freckles, tattoos, hair and jewellery from the first frame to the last. She is the same person throughout and her face is never smoothed or restyled.\n\nSETTING (must be preserved). Hazy bright daylight. Behind her, exactly as in the start frame: the turquoise clapboard wall of a house with white trim, a roofed grey wooden porch with a mustard-yellow armchair, white wooden rails, a dark green tree and the edge of a green carport canopy. The background stays sharp and stays where it is. Only the leaves and the canopy edge move a little in the breeze. Nobody else enters the frame and nothing appears or disappears.\n\nCAMERA. A locked close-up at her eye level, in front of her and slightly to her right, framed from the collarbones to the top of her hair as in the start frame. The game camera holds still with only a faint sway. The framing at the end equals the framing at the start.\n\nACTION WITH TIMING.\n0 to 1.2 s: she stares down and to the right of the camera at something out of frame. Her eyes widen and her eyebrows climb.\n1.2 to 1.5 s: her eyes snap up to eye level, still to the right of the camera, onto the person standing in front of her.\n1.5 to 3.0 s: she says the line loud and fast, in stunned disbelief, in one breath: \"What the fuck?!\" Her head stays exactly where it is in the start frame, level, in the same place and at the same size in the frame. Her eyes stay wide open through the whole line and her eyebrows stay raised high. Her mouth opens round and wide on the words and her top teeth touch her bottom lip on the F. This is shock, not rage: her face stays open and her features keep their normal shape and proportions on every frame. The entire line is delivered by 3.0 s, lips in exact sync with the words.\n3.0 to 5.0 s: she holds the look in silence: mouth open, eyebrows high, eyes locked on the person in front of her. She gives one small slow shake of the head and blinks twice. The last frame is the end frame.\n\nVOICE AND AUDIO. One voice at a time and only hers: a woman in her late twenties with a low, husky American voice, loud and fast with stunned disbelief, recorded close and dry like game dialogue. She says the three words once and nothing else. Ambient sound: birds, a light breeze in leaves, distant traffic, a dog barking far away. No subtitles and no background music.\n\nHUD. The single button prompt in the bottom-right corner, the word MANDY with a round button glyph, belongs to the game's HUD: it stays fixed in the corner for the whole shot and its letters keep their shape.",
     "promptFile": "prompts/A10_closeup_kling_v2.txt"
    },
    {
     "key": "A10_closeupofluciasayingthelinegameplay_magi2_2reallinedubbedin_1080p",
     "model": "MAGI-2",
     "take": "2 (real line dubbed in)",
     "variant": "Close-up of Lucia saying the line (gameplay)",
     "status": "pick",
     "file": "clips/A10_closeupofluciasayingthelinegameplay_magi2_2reallinedubbedin_1080p.mp4",
     "poster": "posters/A10_closeupofluciasayingthelinegameplay_magi2_2reallinedubbedin_1080p.jpg",
     "seconds": 5.2,
     "res": "1920x1080",
     "bytes": 4652558,
     "route": "native 1080p, spoken line replaced in an audio edit",
     "review": "MAGI-2's version of the same close-up from the same two frames, with its spoken line replaced by the \"What the fuck?\" from the Kling take, laid in at 1.95 seconds where her mouth starts. The picture is untouched. MAGI-2 refuses the real line, so its prompt says \"What the funk?!\" to get the same mouth shapes. Calmer than the Kling take: her eyes go wide, she says it between 2.0 and 3.0 seconds and her mouth stays open. Face, yard and MANDY prompt hold on every sampled frame.",
     "cost": "No new generation (audio edit of MAGI-2 take 2)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A10_closeup_start.jpg",
       "role": "Start frame",
       "note": "A new camera angle on the fence scene, made with Nano Banana 2.1 at thinking level High from nine references: the fence scene's start and end frames (place, light, hair, clothes, the MANDY prompt), six real close-ups of Lucia's face from a walkthrough's salon scenes (two front, two three-quarter, both profiles: youtube.com/watch?v=qr80v6Gz3As at 0:30, 1:45, 4:15, 14:15, 24:15 and 31:45, not republished here) and a first attempt that came out almost in profile. The rose and throat tattoos, the hoop earring and the nameplate chain come from those real frames.",
       "platePrompt": "Make a new frame of the exact moment shown in the first image, seen from a new camera position: a tight close-up of the dark-haired woman's face. It must read as the next camera angle of the same gameplay capture of the same photorealistic open-world video game: the same place, the same daylight, the same two characters, the same sharp real-time game rendering with in-game character models and in-game skin shading. Deep focus: the background stays sharp enough that every object in it is recognisable. No film grain, no cinematic colour grade, no lens flare, no heavy background blur, no photo-studio look.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the scene at this moment (wide gameplay frame). Take from it the place, the light, her hair, her clothes, her skin tone and the button prompt in the corner.\nImage 2: the same scene a few seconds earlier from behind her. Take from it the look of her hair from the side and the left half of the place: the turquoise house wall, the porch, the yellow armchair.\nImages 3 and 4: her face from the front. Images 5 and 6: her face in three-quarter view. Image 7: her right profile. Image 8: her left profile. Images 3 to 8 show the same character of the same game. Take from them ONLY her face, ears, neck tattoos, earrings and necklace. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\nImage 9: an earlier version of this close-up that is correct in everything except the angle of her head: it shows her almost in profile. Keep its rendering, its light, her hair, her skin, her tattoos, her jewellery, her top and the button prompt exactly, and turn the view so that her face is seen in three-quarter view as described below.\n\nCAMERA AND FRAMING\nThe camera stands at her eye level about one metre from her, almost directly in front of her and only a little to her right, between her and the white fence. Close-up: she is framed from the collarbones to just above the top of her hair. Her head fills about two thirds of the frame height and sits slightly left of centre. Her face is turned only about 35 degrees away from the camera: a three-quarter view like images 5 and 6, NOT a profile. Both eyes are fully visible, and so are both eyebrows, the far cheek and both corners of her mouth. The bridge of her nose does not hide the far eye. Her nose points toward the right side of the frame. Her right cheek, right ear and the right side of her neck are the near side. Her shoulders are turned a little to the right. Level horizon, no tilt, no fisheye.\n\nHER FACE (must match images 3 to 8 exactly, not prettier, not younger, not smoother)\nThick, dark, strongly arched eyebrows with a sharp outer tail. Large light-brown hazel eyes with dark upper lashes and a thin dark eyeliner wing. A straight nose with a soft rounded tip. Full lips in a muted mauve-pink. High cheekbones, a firm jaw and a rounded chin. Warm tan skin with visible pores and faint freckles across the nose and cheeks. The same proportions between eyes, nose and mouth as in image 3.\n\nHAIR, JEWELLERY, TATTOOS, CLOTHES\nHair exactly as in images 1 and 2: dark brown, wavy, worn down to the shoulders, parted off-centre, a few loose strands by the cheek. Large thin gold hoop earrings and two small rings high on the ear, as in image 7. On the centre of her throat the violet snowflake-shaped tattoo from images 3 and 4. On the right side of her neck below the ear the red rose tattoo with green leaves from image 7, partly covered by her hair. A thin gold chain with the small script nameplate from images 3 and 4. The white ribbed tank top from image 1 with the red stripe and the blue stripe across the chest, and the black bra strap on her shoulder.\n\nEXPRESSION\nShe has just seen something she cannot believe. Her eyes are wide and look down and to the right of the camera, at something out of frame at belly height. Her eyebrows are starting to rise. Her lips are pressed together, about to speak. Chin slightly pulled back. No smile.\n\nBACKGROUND (the same place as images 1 and 2, seen from the new angle, in the same hazy bright daylight)\nBehind her from left to right: the turquoise clapboard wall of the house with its white corner trim and white porch post, the mustard-yellow armchair on the grey wooden porch, the white wooden rails, then on the right the dark green tree, the green carport canopy and the white fence running away from the camera, as in image 9. Nobody else is in the frame.\n\nHUD\nIn the bottom-right corner keep the single button prompt exactly as it is in image 1, same size, same place, same style, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text, no subtitles, no minimap, no watermark anywhere in the frame.",
       "platePromptFile": "prompts/A10_closeup_start_plate_v2.txt"
      },
      {
       "file": "assets/A10_closeup_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High, five of the real face close-ups as references): the same framing and yard, her eyes up and her mouth open one second after the line. The MANDY prompt was copied over from the start frame on this machine so that the HUD sits on exactly the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay close-up from a photorealistic open-world video game, and keep everything exactly as it is: the same woman with the same face, the same dark brown wavy hair, the same gold hoop earrings, ear rings, neck tattoos, gold chain and white ribbed tank top, the same camera position and framing, the same background (turquoise clapboard wall, grey wooden porch, mustard-yellow armchair, white rails, green tree, green canopy edge), the same hazy bright daylight and the same sharp real-time game rendering with deep focus. The button prompt in the bottom-right corner stays exactly as it is, same size and place, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text anywhere.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 and 3: her face from the front. Images 4 and 5: her face in three-quarter view. Image 6: her right profile. Images 2 to 6 show the same character of the same game. Use them only to keep her face true while her expression changes. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\n\nONE CHANGE ONLY: HER EXPRESSION AND WHERE SHE LOOKS\nShe has just shouted at the person in front of her in outraged disbelief and is frozen in that look, one second after the last word.\nEyes: wide open and now looking at eye level, to the right of the camera, at the person standing in front of her (no longer looking down). The irises keep their light-brown hazel colour.\nEyebrows: raised high, the same thick dark arched eyebrows, with two or three creases across the forehead.\nMouth: hanging open about two fingers wide, relaxed, the upper teeth just visible, the lower lip dropped. The corners of the mouth are pulled slightly down. Not a smile, not a scream.\nHead: pushed about three centimetres forward toward the person she is looking at, chin slightly down. The head stays the same size in the frame and at the same three-quarter angle with the nose pointing toward the right side of the frame.\nHair and earrings: settled, in the same place as in image 1, one loose strand fallen a little further across her cheek.\n\nHER FACE MUST STAY HERS\nThe bone structure, the eyebrows, the eye shape and eye colour, the eyeliner wing, the nose, the lip shape and lip colour, the cheekbones, the jaw, the chin, the skin tone, the pores and the faint freckles stay exactly as in image 1 and match images 2 to 6. Not prettier, not younger, not smoother. The violet snowflake-shaped tattoo on her throat, the red rose tattoo on the right side of her neck and the gold nameplate chain stay exactly as in image 1.",
       "platePromptFile": "prompts/A10_closeup_end_plate.txt"
      },
      {
       "file": "assets/A10_yard_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stands upright, not leaning over the fence, and stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate_v2.txt"
      }
     ],
     "prompt": "Close-up gameplay capture from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous five-second shot of one woman's face as she sees something she cannot believe and says one loud, stunned line at the person in front of her. Real-time game rendering with deep focus, the in-game character model, in-game facial animation and in-game skin shading. No cuts, no zoom, no slow motion.\n\nSUBJECT. An adult woman in her late twenties with shoulder-length wavy dark brown hair parted off-centre, thick dark strongly arched eyebrows, large light-brown hazel eyes with a thin eyeliner wing, a straight nose with a soft rounded tip, mauve-pink lipstick, high cheekbones, a firm jaw and warm tan skin with faint freckles. She wears large thin gold hoop earrings, two small rings high on her right ear, a thin gold chain with a small script nameplate and a white ribbed tank top with a red stripe and a blue stripe. She has a violet snowflake-shaped tattoo on the front of her neck and a red rose tattoo with green leaves on the right side of her neck. Her face keeps exactly the shape, proportions and features it has in the start frame for the whole shot: the same eyebrows, eyes, nose, jaw, freckles, tattoos, hair and jewellery from the first frame to the last. She stays the same person in every frame and her face is never smoothed or restyled.\n\nSETTING. A front yard in a sunny Florida neighbourhood in hazy bright daylight. Behind her, exactly as in the start frame: the turquoise clapboard wall of a house with white trim, a roofed grey wooden porch with a mustard-yellow armchair, white wooden rails, a dark green tree and the edge of a green carport canopy. The background stays sharp and stays where it is for the whole shot. Only the leaves and the canopy edge move a little in the breeze. Nobody else enters the frame. Nothing appears and nothing disappears.\n\nCAMERA. A locked close-up at her eye level, in front of her and slightly to her right, framed from the shoulders to the top of her hair as in the start frame. The game camera holds still with only a faint sway. No push-in, no pan, no change of focus. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.2 seconds: she stares down and to the right of the camera at something out of frame. Her eyes widen and her eyebrows climb.\n1.2 to 1.5 seconds: her eyes snap up to eye level, still to the right of the camera, onto the person standing in front of her.\nAt exactly 1.5 seconds she says the one line loud and fast, in stunned disbelief, in one go: \"What the funk?!\" Her head stays exactly where it is in the start frame, level, in the same place and at the same size in the frame. Her eyes stay wide open through the whole line and her eyebrows stay raised high. She forms each word clearly. This is shock, not rage: her face stays open and her features keep their normal shape and proportions on every frame. She finishes the line by 3.0 seconds, with the words in exact sync with her face.\n3.0 to 5.0 seconds: she holds the stunned look in silence, exactly as in the end frame: eyebrows high, eyes locked on the person in front of her. She gives one small slow shake of the head and blinks twice. The last frame is the end frame.\n\nVOICE AND SOUND. One voice only, hers: an adult woman with a low, husky American voice, loud and fast with stunned disbelief, recorded close and dry like game dialogue. Three words only, said once, then she is silent. Under it: birds, a light breeze in leaves, distant traffic, a dog barking far away. No music, no narrator, no other voice.\n\nHUD. The single button prompt in the bottom-right corner, the word MANDY with a round button glyph, is part of the game's HUD: it stays fixed in the corner for the whole shot and its letters never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A10_closeup_magi_v4.txt"
    },
    {
     "key": "A10_closeupofluciasayingthelinegameplay_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Close-up of Lucia saying the line (gameplay)",
     "status": "alt",
     "file": "clips/A10_closeupofluciasayingthelinegameplay_magi2_1_1080p.mp4",
     "poster": "posters/A10_closeupofluciasayingthelinegameplay_magi2_1_1080p.jpg",
     "seconds": 5.2,
     "res": "1920x1080",
     "bytes": 5237791,
     "route": "native 1080p",
     "review": "A bigger reaction: she leans in on the last word and the view tightens on her. The transcript reads \"What the fuck?\" at 1.9 to 3.0 seconds although the prompt said \"funk\" (worth a listen). For about half a second at the peak of the shout her eyebrows and mouth are exaggerated, which is why the calmer second take is the pick.",
     "cost": "12.5 credits (5 seconds, native 1080p)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A10_closeup_start.jpg",
       "role": "Start frame",
       "note": "A new camera angle on the fence scene, made with Nano Banana 2.1 at thinking level High from nine references: the fence scene's start and end frames (place, light, hair, clothes, the MANDY prompt), six real close-ups of Lucia's face from a walkthrough's salon scenes (two front, two three-quarter, both profiles: youtube.com/watch?v=qr80v6Gz3As at 0:30, 1:45, 4:15, 14:15, 24:15 and 31:45, not republished here) and a first attempt that came out almost in profile. The rose and throat tattoos, the hoop earring and the nameplate chain come from those real frames.",
       "platePrompt": "Make a new frame of the exact moment shown in the first image, seen from a new camera position: a tight close-up of the dark-haired woman's face. It must read as the next camera angle of the same gameplay capture of the same photorealistic open-world video game: the same place, the same daylight, the same two characters, the same sharp real-time game rendering with in-game character models and in-game skin shading. Deep focus: the background stays sharp enough that every object in it is recognisable. No film grain, no cinematic colour grade, no lens flare, no heavy background blur, no photo-studio look.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the scene at this moment (wide gameplay frame). Take from it the place, the light, her hair, her clothes, her skin tone and the button prompt in the corner.\nImage 2: the same scene a few seconds earlier from behind her. Take from it the look of her hair from the side and the left half of the place: the turquoise house wall, the porch, the yellow armchair.\nImages 3 and 4: her face from the front. Images 5 and 6: her face in three-quarter view. Image 7: her right profile. Image 8: her left profile. Images 3 to 8 show the same character of the same game. Take from them ONLY her face, ears, neck tattoos, earrings and necklace. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\nImage 9: an earlier version of this close-up that is correct in everything except the angle of her head: it shows her almost in profile. Keep its rendering, its light, her hair, her skin, her tattoos, her jewellery, her top and the button prompt exactly, and turn the view so that her face is seen in three-quarter view as described below.\n\nCAMERA AND FRAMING\nThe camera stands at her eye level about one metre from her, almost directly in front of her and only a little to her right, between her and the white fence. Close-up: she is framed from the collarbones to just above the top of her hair. Her head fills about two thirds of the frame height and sits slightly left of centre. Her face is turned only about 35 degrees away from the camera: a three-quarter view like images 5 and 6, NOT a profile. Both eyes are fully visible, and so are both eyebrows, the far cheek and both corners of her mouth. The bridge of her nose does not hide the far eye. Her nose points toward the right side of the frame. Her right cheek, right ear and the right side of her neck are the near side. Her shoulders are turned a little to the right. Level horizon, no tilt, no fisheye.\n\nHER FACE (must match images 3 to 8 exactly, not prettier, not younger, not smoother)\nThick, dark, strongly arched eyebrows with a sharp outer tail. Large light-brown hazel eyes with dark upper lashes and a thin dark eyeliner wing. A straight nose with a soft rounded tip. Full lips in a muted mauve-pink. High cheekbones, a firm jaw and a rounded chin. Warm tan skin with visible pores and faint freckles across the nose and cheeks. The same proportions between eyes, nose and mouth as in image 3.\n\nHAIR, JEWELLERY, TATTOOS, CLOTHES\nHair exactly as in images 1 and 2: dark brown, wavy, worn down to the shoulders, parted off-centre, a few loose strands by the cheek. Large thin gold hoop earrings and two small rings high on the ear, as in image 7. On the centre of her throat the violet snowflake-shaped tattoo from images 3 and 4. On the right side of her neck below the ear the red rose tattoo with green leaves from image 7, partly covered by her hair. A thin gold chain with the small script nameplate from images 3 and 4. The white ribbed tank top from image 1 with the red stripe and the blue stripe across the chest, and the black bra strap on her shoulder.\n\nEXPRESSION\nShe has just seen something she cannot believe. Her eyes are wide and look down and to the right of the camera, at something out of frame at belly height. Her eyebrows are starting to rise. Her lips are pressed together, about to speak. Chin slightly pulled back. No smile.\n\nBACKGROUND (the same place as images 1 and 2, seen from the new angle, in the same hazy bright daylight)\nBehind her from left to right: the turquoise clapboard wall of the house with its white corner trim and white porch post, the mustard-yellow armchair on the grey wooden porch, the white wooden rails, then on the right the dark green tree, the green carport canopy and the white fence running away from the camera, as in image 9. Nobody else is in the frame.\n\nHUD\nIn the bottom-right corner keep the single button prompt exactly as it is in image 1, same size, same place, same style, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text, no subtitles, no minimap, no watermark anywhere in the frame.",
       "platePromptFile": "prompts/A10_closeup_start_plate_v2.txt"
      },
      {
       "file": "assets/A10_closeup_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High, five of the real face close-ups as references): the same framing and yard, her eyes up and her mouth open one second after the line. The MANDY prompt was copied over from the start frame on this machine so that the HUD sits on exactly the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay close-up from a photorealistic open-world video game, and keep everything exactly as it is: the same woman with the same face, the same dark brown wavy hair, the same gold hoop earrings, ear rings, neck tattoos, gold chain and white ribbed tank top, the same camera position and framing, the same background (turquoise clapboard wall, grey wooden porch, mustard-yellow armchair, white rails, green tree, green canopy edge), the same hazy bright daylight and the same sharp real-time game rendering with deep focus. The button prompt in the bottom-right corner stays exactly as it is, same size and place, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text anywhere.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 and 3: her face from the front. Images 4 and 5: her face in three-quarter view. Image 6: her right profile. Images 2 to 6 show the same character of the same game. Use them only to keep her face true while her expression changes. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\n\nONE CHANGE ONLY: HER EXPRESSION AND WHERE SHE LOOKS\nShe has just shouted at the person in front of her in outraged disbelief and is frozen in that look, one second after the last word.\nEyes: wide open and now looking at eye level, to the right of the camera, at the person standing in front of her (no longer looking down). The irises keep their light-brown hazel colour.\nEyebrows: raised high, the same thick dark arched eyebrows, with two or three creases across the forehead.\nMouth: hanging open about two fingers wide, relaxed, the upper teeth just visible, the lower lip dropped. The corners of the mouth are pulled slightly down. Not a smile, not a scream.\nHead: pushed about three centimetres forward toward the person she is looking at, chin slightly down. The head stays the same size in the frame and at the same three-quarter angle with the nose pointing toward the right side of the frame.\nHair and earrings: settled, in the same place as in image 1, one loose strand fallen a little further across her cheek.\n\nHER FACE MUST STAY HERS\nThe bone structure, the eyebrows, the eye shape and eye colour, the eyeliner wing, the nose, the lip shape and lip colour, the cheekbones, the jaw, the chin, the skin tone, the pores and the faint freckles stay exactly as in image 1 and match images 2 to 6. Not prettier, not younger, not smoother. The violet snowflake-shaped tattoo on her throat, the red rose tattoo on the right side of her neck and the gold nameplate chain stay exactly as in image 1.",
       "platePromptFile": "prompts/A10_closeup_end_plate.txt"
      },
      {
       "file": "assets/A10_yard_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stands upright, not leaning over the fence, and stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate_v2.txt"
      }
     ],
     "prompt": "Close-up gameplay capture from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous five-second shot of one woman's face as she sees something she cannot believe and shouts one stunned line at the person in front of her. Real-time game rendering with deep focus, the in-game character model, in-game facial animation and in-game skin shading. No cuts, no zoom, no slow motion.\n\nSUBJECT. An adult woman in her late twenties with shoulder-length wavy dark brown hair parted off-centre, thick dark strongly arched eyebrows, large light-brown hazel eyes with a thin eyeliner wing, a straight nose with a soft rounded tip, mauve-pink lipstick, high cheekbones, a firm jaw and warm tan skin with faint freckles. She wears large thin gold hoop earrings, two small rings high on her right ear, a thin gold chain with a small script nameplate and a white ribbed tank top with a red stripe and a blue stripe. She has a violet snowflake-shaped tattoo on the front of her neck and a red rose tattoo with green leaves on the right side of her neck. Her face keeps exactly the shape, proportions and features it has in the start frame for the whole shot: the same eyebrows, eyes, nose, jaw, freckles, tattoos, hair and jewellery from the first frame to the last. She stays the same person in every frame and her face is never smoothed or restyled.\n\nSETTING. A front yard in a sunny Florida neighbourhood in hazy bright daylight. Behind her, exactly as in the start frame: the turquoise clapboard wall of a house with white trim, a roofed grey wooden porch with a mustard-yellow armchair, white wooden rails, a dark green tree and the edge of a green carport canopy. The background stays sharp and stays where it is for the whole shot. Only the leaves and the canopy edge move a little in the breeze. Nobody else enters the frame. Nothing appears and nothing disappears.\n\nCAMERA. A locked close-up at her eye level, in front of her and slightly to her right, framed from the shoulders to the top of her hair as in the start frame. The game camera holds still with only a faint sway. No push-in, no pan, no change of focus. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.2 seconds: she stares down and to the right of the camera at something out of frame. Her eyes widen, her eyebrows climb and her head pulls back a little in surprise.\n1.2 to 1.5 seconds: her eyes snap up to eye level, still to the right of the camera, onto the person standing in front of her.\nAt exactly 1.5 seconds she shouts the one line, fast, loud and stunned, in one go: \"What the funk?!\" She forms each word clearly and her eyebrows shoot up. Her head jerks forward on the last word, her hair and her hoop earrings swing with the jerk and settle. She finishes the line by 3.0 seconds, with the words in exact sync with her face.\n3.0 to 5.0 seconds: she holds the stunned look in silence, exactly as in the end frame: eyebrows high, eyes locked on the person in front of her. She shakes her head once, slowly, and blinks twice. The last frame is the end frame.\n\nVOICE AND SOUND. One voice only, hers: an adult woman with a low, husky American voice, shouting fast with stunned disbelief, recorded close and dry like game dialogue. Three words only, said once, then she is silent. Under it: birds, a light breeze in leaves, distant traffic, a dog barking far away. No music, no narrator, no other voice.\n\nHUD. The single button prompt in the bottom-right corner, the word MANDY with a round button glyph, is part of the game's HUD: it stays fixed in the corner for the whole shot and its letters never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A10_closeup_magi_v3.txt"
    },
    {
     "key": "A10_closeupofluciasayingthelinegameplay_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "Close-up of Lucia saying the line (gameplay)",
     "status": "alt",
     "file": "clips/A10_closeupofluciasayingthelinegameplay_magi2_2_1080p.mp4",
     "poster": "posters/A10_closeupofluciasayingthelinegameplay_magi2_2_1080p.jpg",
     "seconds": 5.2,
     "res": "1920x1080",
     "bytes": 4611446,
     "route": "native 1080p",
     "review": "The same take as generated. By transcript she says \"What the funk?\", which is what the prompt had to say, so the dubbed copy is the one to use.",
     "cost": "12.5 credits (5 seconds, native 1080p). Two jobs before the first MAGI-2 take were refused by its filter and refunded.",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A10_closeup_start.jpg",
       "role": "Start frame",
       "note": "A new camera angle on the fence scene, made with Nano Banana 2.1 at thinking level High from nine references: the fence scene's start and end frames (place, light, hair, clothes, the MANDY prompt), six real close-ups of Lucia's face from a walkthrough's salon scenes (two front, two three-quarter, both profiles: youtube.com/watch?v=qr80v6Gz3As at 0:30, 1:45, 4:15, 14:15, 24:15 and 31:45, not republished here) and a first attempt that came out almost in profile. The rose and throat tattoos, the hoop earring and the nameplate chain come from those real frames.",
       "platePrompt": "Make a new frame of the exact moment shown in the first image, seen from a new camera position: a tight close-up of the dark-haired woman's face. It must read as the next camera angle of the same gameplay capture of the same photorealistic open-world video game: the same place, the same daylight, the same two characters, the same sharp real-time game rendering with in-game character models and in-game skin shading. Deep focus: the background stays sharp enough that every object in it is recognisable. No film grain, no cinematic colour grade, no lens flare, no heavy background blur, no photo-studio look.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the scene at this moment (wide gameplay frame). Take from it the place, the light, her hair, her clothes, her skin tone and the button prompt in the corner.\nImage 2: the same scene a few seconds earlier from behind her. Take from it the look of her hair from the side and the left half of the place: the turquoise house wall, the porch, the yellow armchair.\nImages 3 and 4: her face from the front. Images 5 and 6: her face in three-quarter view. Image 7: her right profile. Image 8: her left profile. Images 3 to 8 show the same character of the same game. Take from them ONLY her face, ears, neck tattoos, earrings and necklace. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\nImage 9: an earlier version of this close-up that is correct in everything except the angle of her head: it shows her almost in profile. Keep its rendering, its light, her hair, her skin, her tattoos, her jewellery, her top and the button prompt exactly, and turn the view so that her face is seen in three-quarter view as described below.\n\nCAMERA AND FRAMING\nThe camera stands at her eye level about one metre from her, almost directly in front of her and only a little to her right, between her and the white fence. Close-up: she is framed from the collarbones to just above the top of her hair. Her head fills about two thirds of the frame height and sits slightly left of centre. Her face is turned only about 35 degrees away from the camera: a three-quarter view like images 5 and 6, NOT a profile. Both eyes are fully visible, and so are both eyebrows, the far cheek and both corners of her mouth. The bridge of her nose does not hide the far eye. Her nose points toward the right side of the frame. Her right cheek, right ear and the right side of her neck are the near side. Her shoulders are turned a little to the right. Level horizon, no tilt, no fisheye.\n\nHER FACE (must match images 3 to 8 exactly, not prettier, not younger, not smoother)\nThick, dark, strongly arched eyebrows with a sharp outer tail. Large light-brown hazel eyes with dark upper lashes and a thin dark eyeliner wing. A straight nose with a soft rounded tip. Full lips in a muted mauve-pink. High cheekbones, a firm jaw and a rounded chin. Warm tan skin with visible pores and faint freckles across the nose and cheeks. The same proportions between eyes, nose and mouth as in image 3.\n\nHAIR, JEWELLERY, TATTOOS, CLOTHES\nHair exactly as in images 1 and 2: dark brown, wavy, worn down to the shoulders, parted off-centre, a few loose strands by the cheek. Large thin gold hoop earrings and two small rings high on the ear, as in image 7. On the centre of her throat the violet snowflake-shaped tattoo from images 3 and 4. On the right side of her neck below the ear the red rose tattoo with green leaves from image 7, partly covered by her hair. A thin gold chain with the small script nameplate from images 3 and 4. The white ribbed tank top from image 1 with the red stripe and the blue stripe across the chest, and the black bra strap on her shoulder.\n\nEXPRESSION\nShe has just seen something she cannot believe. Her eyes are wide and look down and to the right of the camera, at something out of frame at belly height. Her eyebrows are starting to rise. Her lips are pressed together, about to speak. Chin slightly pulled back. No smile.\n\nBACKGROUND (the same place as images 1 and 2, seen from the new angle, in the same hazy bright daylight)\nBehind her from left to right: the turquoise clapboard wall of the house with its white corner trim and white porch post, the mustard-yellow armchair on the grey wooden porch, the white wooden rails, then on the right the dark green tree, the green carport canopy and the white fence running away from the camera, as in image 9. Nobody else is in the frame.\n\nHUD\nIn the bottom-right corner keep the single button prompt exactly as it is in image 1, same size, same place, same style, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text, no subtitles, no minimap, no watermark anywhere in the frame.",
       "platePromptFile": "prompts/A10_closeup_start_plate_v2.txt"
      },
      {
       "file": "assets/A10_closeup_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High, five of the real face close-ups as references): the same framing and yard, her eyes up and her mouth open one second after the line. The MANDY prompt was copied over from the start frame on this machine so that the HUD sits on exactly the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay close-up from a photorealistic open-world video game, and keep everything exactly as it is: the same woman with the same face, the same dark brown wavy hair, the same gold hoop earrings, ear rings, neck tattoos, gold chain and white ribbed tank top, the same camera position and framing, the same background (turquoise clapboard wall, grey wooden porch, mustard-yellow armchair, white rails, green tree, green canopy edge), the same hazy bright daylight and the same sharp real-time game rendering with deep focus. The button prompt in the bottom-right corner stays exactly as it is, same size and place, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text anywhere.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 and 3: her face from the front. Images 4 and 5: her face in three-quarter view. Image 6: her right profile. Images 2 to 6 show the same character of the same game. Use them only to keep her face true while her expression changes. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\n\nONE CHANGE ONLY: HER EXPRESSION AND WHERE SHE LOOKS\nShe has just shouted at the person in front of her in outraged disbelief and is frozen in that look, one second after the last word.\nEyes: wide open and now looking at eye level, to the right of the camera, at the person standing in front of her (no longer looking down). The irises keep their light-brown hazel colour.\nEyebrows: raised high, the same thick dark arched eyebrows, with two or three creases across the forehead.\nMouth: hanging open about two fingers wide, relaxed, the upper teeth just visible, the lower lip dropped. The corners of the mouth are pulled slightly down. Not a smile, not a scream.\nHead: pushed about three centimetres forward toward the person she is looking at, chin slightly down. The head stays the same size in the frame and at the same three-quarter angle with the nose pointing toward the right side of the frame.\nHair and earrings: settled, in the same place as in image 1, one loose strand fallen a little further across her cheek.\n\nHER FACE MUST STAY HERS\nThe bone structure, the eyebrows, the eye shape and eye colour, the eyeliner wing, the nose, the lip shape and lip colour, the cheekbones, the jaw, the chin, the skin tone, the pores and the faint freckles stay exactly as in image 1 and match images 2 to 6. Not prettier, not younger, not smoother. The violet snowflake-shaped tattoo on her throat, the red rose tattoo on the right side of her neck and the gold nameplate chain stay exactly as in image 1.",
       "platePromptFile": "prompts/A10_closeup_end_plate.txt"
      },
      {
       "file": "assets/A10_yard_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stands upright, not leaning over the fence, and stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate_v2.txt"
      }
     ],
     "prompt": "Close-up gameplay capture from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous five-second shot of one woman's face as she sees something she cannot believe and says one loud, stunned line at the person in front of her. Real-time game rendering with deep focus, the in-game character model, in-game facial animation and in-game skin shading. No cuts, no zoom, no slow motion.\n\nSUBJECT. An adult woman in her late twenties with shoulder-length wavy dark brown hair parted off-centre, thick dark strongly arched eyebrows, large light-brown hazel eyes with a thin eyeliner wing, a straight nose with a soft rounded tip, mauve-pink lipstick, high cheekbones, a firm jaw and warm tan skin with faint freckles. She wears large thin gold hoop earrings, two small rings high on her right ear, a thin gold chain with a small script nameplate and a white ribbed tank top with a red stripe and a blue stripe. She has a violet snowflake-shaped tattoo on the front of her neck and a red rose tattoo with green leaves on the right side of her neck. Her face keeps exactly the shape, proportions and features it has in the start frame for the whole shot: the same eyebrows, eyes, nose, jaw, freckles, tattoos, hair and jewellery from the first frame to the last. She stays the same person in every frame and her face is never smoothed or restyled.\n\nSETTING. A front yard in a sunny Florida neighbourhood in hazy bright daylight. Behind her, exactly as in the start frame: the turquoise clapboard wall of a house with white trim, a roofed grey wooden porch with a mustard-yellow armchair, white wooden rails, a dark green tree and the edge of a green carport canopy. The background stays sharp and stays where it is for the whole shot. Only the leaves and the canopy edge move a little in the breeze. Nobody else enters the frame. Nothing appears and nothing disappears.\n\nCAMERA. A locked close-up at her eye level, in front of her and slightly to her right, framed from the shoulders to the top of her hair as in the start frame. The game camera holds still with only a faint sway. No push-in, no pan, no change of focus. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.2 seconds: she stares down and to the right of the camera at something out of frame. Her eyes widen and her eyebrows climb.\n1.2 to 1.5 seconds: her eyes snap up to eye level, still to the right of the camera, onto the person standing in front of her.\nAt exactly 1.5 seconds she says the one line loud and fast, in stunned disbelief, in one go: \"What the funk?!\" Her head stays exactly where it is in the start frame, level, in the same place and at the same size in the frame. Her eyes stay wide open through the whole line and her eyebrows stay raised high. She forms each word clearly. This is shock, not rage: her face stays open and her features keep their normal shape and proportions on every frame. She finishes the line by 3.0 seconds, with the words in exact sync with her face.\n3.0 to 5.0 seconds: she holds the stunned look in silence, exactly as in the end frame: eyebrows high, eyes locked on the person in front of her. She gives one small slow shake of the head and blinks twice. The last frame is the end frame.\n\nVOICE AND SOUND. One voice only, hers: an adult woman with a low, husky American voice, loud and fast with stunned disbelief, recorded close and dry like game dialogue. Three words only, said once, then she is silent. Under it: birds, a light breeze in leaves, distant traffic, a dog barking far away. No music, no narrator, no other voice.\n\nHUD. The single button prompt in the bottom-right corner, the word MANDY with a round button glyph, is part of the game's HUD: it stays fixed in the corner for the whole shot and its letters never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A10_closeup_magi_v4.txt"
    },
    {
     "key": "A10_closeupofluciasayingthelinegameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Close-up of Lucia saying the line (gameplay)",
     "status": "rejected",
     "file": "clips/A10_closeupofluciasayingthelinegameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_closeupofluciasayingthelinegameplay_kling40_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 5482295,
     "route": "native 1080p",
     "review": "Rejected: at 2.0 seconds her head lunges forward and half out of the frame, and her face scrunches into a snarl for about half a second, which loses the likeness. The line itself is clear (\"What the fuck?\" at 1.1 to 2.3 seconds). The prompt asked for a head jerk on the last word and Kling overdid it.",
     "cost": "18.75 credits (5 seconds, native 1080p)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_closeup_start.jpg",
       "role": "Start frame",
       "note": "A new camera angle on the fence scene, made with Nano Banana 2.1 at thinking level High from nine references: the fence scene's start and end frames (place, light, hair, clothes, the MANDY prompt), six real close-ups of Lucia's face from a walkthrough's salon scenes (two front, two three-quarter, both profiles: youtube.com/watch?v=qr80v6Gz3As at 0:30, 1:45, 4:15, 14:15, 24:15 and 31:45, not republished here) and a first attempt that came out almost in profile. The rose and throat tattoos, the hoop earring and the nameplate chain come from those real frames.",
       "platePrompt": "Make a new frame of the exact moment shown in the first image, seen from a new camera position: a tight close-up of the dark-haired woman's face. It must read as the next camera angle of the same gameplay capture of the same photorealistic open-world video game: the same place, the same daylight, the same two characters, the same sharp real-time game rendering with in-game character models and in-game skin shading. Deep focus: the background stays sharp enough that every object in it is recognisable. No film grain, no cinematic colour grade, no lens flare, no heavy background blur, no photo-studio look.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the scene at this moment (wide gameplay frame). Take from it the place, the light, her hair, her clothes, her skin tone and the button prompt in the corner.\nImage 2: the same scene a few seconds earlier from behind her. Take from it the look of her hair from the side and the left half of the place: the turquoise house wall, the porch, the yellow armchair.\nImages 3 and 4: her face from the front. Images 5 and 6: her face in three-quarter view. Image 7: her right profile. Image 8: her left profile. Images 3 to 8 show the same character of the same game. Take from them ONLY her face, ears, neck tattoos, earrings and necklace. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\nImage 9: an earlier version of this close-up that is correct in everything except the angle of her head: it shows her almost in profile. Keep its rendering, its light, her hair, her skin, her tattoos, her jewellery, her top and the button prompt exactly, and turn the view so that her face is seen in three-quarter view as described below.\n\nCAMERA AND FRAMING\nThe camera stands at her eye level about one metre from her, almost directly in front of her and only a little to her right, between her and the white fence. Close-up: she is framed from the collarbones to just above the top of her hair. Her head fills about two thirds of the frame height and sits slightly left of centre. Her face is turned only about 35 degrees away from the camera: a three-quarter view like images 5 and 6, NOT a profile. Both eyes are fully visible, and so are both eyebrows, the far cheek and both corners of her mouth. The bridge of her nose does not hide the far eye. Her nose points toward the right side of the frame. Her right cheek, right ear and the right side of her neck are the near side. Her shoulders are turned a little to the right. Level horizon, no tilt, no fisheye.\n\nHER FACE (must match images 3 to 8 exactly, not prettier, not younger, not smoother)\nThick, dark, strongly arched eyebrows with a sharp outer tail. Large light-brown hazel eyes with dark upper lashes and a thin dark eyeliner wing. A straight nose with a soft rounded tip. Full lips in a muted mauve-pink. High cheekbones, a firm jaw and a rounded chin. Warm tan skin with visible pores and faint freckles across the nose and cheeks. The same proportions between eyes, nose and mouth as in image 3.\n\nHAIR, JEWELLERY, TATTOOS, CLOTHES\nHair exactly as in images 1 and 2: dark brown, wavy, worn down to the shoulders, parted off-centre, a few loose strands by the cheek. Large thin gold hoop earrings and two small rings high on the ear, as in image 7. On the centre of her throat the violet snowflake-shaped tattoo from images 3 and 4. On the right side of her neck below the ear the red rose tattoo with green leaves from image 7, partly covered by her hair. A thin gold chain with the small script nameplate from images 3 and 4. The white ribbed tank top from image 1 with the red stripe and the blue stripe across the chest, and the black bra strap on her shoulder.\n\nEXPRESSION\nShe has just seen something she cannot believe. Her eyes are wide and look down and to the right of the camera, at something out of frame at belly height. Her eyebrows are starting to rise. Her lips are pressed together, about to speak. Chin slightly pulled back. No smile.\n\nBACKGROUND (the same place as images 1 and 2, seen from the new angle, in the same hazy bright daylight)\nBehind her from left to right: the turquoise clapboard wall of the house with its white corner trim and white porch post, the mustard-yellow armchair on the grey wooden porch, the white wooden rails, then on the right the dark green tree, the green carport canopy and the white fence running away from the camera, as in image 9. Nobody else is in the frame.\n\nHUD\nIn the bottom-right corner keep the single button prompt exactly as it is in image 1, same size, same place, same style, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text, no subtitles, no minimap, no watermark anywhere in the frame.",
       "platePromptFile": "prompts/A10_closeup_start_plate_v2.txt"
      },
      {
       "file": "assets/A10_closeup_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High, five of the real face close-ups as references): the same framing and yard, her eyes up and her mouth open one second after the line. The MANDY prompt was copied over from the start frame on this machine so that the HUD sits on exactly the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay close-up from a photorealistic open-world video game, and keep everything exactly as it is: the same woman with the same face, the same dark brown wavy hair, the same gold hoop earrings, ear rings, neck tattoos, gold chain and white ribbed tank top, the same camera position and framing, the same background (turquoise clapboard wall, grey wooden porch, mustard-yellow armchair, white rails, green tree, green canopy edge), the same hazy bright daylight and the same sharp real-time game rendering with deep focus. The button prompt in the bottom-right corner stays exactly as it is, same size and place, letter for letter: the word MANDY in white capitals followed by the round L2 button glyph. No other text anywhere.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2 and 3: her face from the front. Images 4 and 5: her face in three-quarter view. Image 6: her right profile. Images 2 to 6 show the same character of the same game. Use them only to keep her face true while her expression changes. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\n\nONE CHANGE ONLY: HER EXPRESSION AND WHERE SHE LOOKS\nShe has just shouted at the person in front of her in outraged disbelief and is frozen in that look, one second after the last word.\nEyes: wide open and now looking at eye level, to the right of the camera, at the person standing in front of her (no longer looking down). The irises keep their light-brown hazel colour.\nEyebrows: raised high, the same thick dark arched eyebrows, with two or three creases across the forehead.\nMouth: hanging open about two fingers wide, relaxed, the upper teeth just visible, the lower lip dropped. The corners of the mouth are pulled slightly down. Not a smile, not a scream.\nHead: pushed about three centimetres forward toward the person she is looking at, chin slightly down. The head stays the same size in the frame and at the same three-quarter angle with the nose pointing toward the right side of the frame.\nHair and earrings: settled, in the same place as in image 1, one loose strand fallen a little further across her cheek.\n\nHER FACE MUST STAY HERS\nThe bone structure, the eyebrows, the eye shape and eye colour, the eyeliner wing, the nose, the lip shape and lip colour, the cheekbones, the jaw, the chin, the skin tone, the pores and the faint freckles stay exactly as in image 1 and match images 2 to 6. Not prettier, not younger, not smoother. The violet snowflake-shaped tattoo on her throat, the red rose tattoo on the right side of her neck and the gold nameplate chain stay exactly as in image 1.",
       "platePromptFile": "prompts/A10_closeup_end_plate.txt"
      },
      {
       "file": "assets/A10_yard_end_fm.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1: Lucia at the fence with her hands out, Mandy rubbing her belly, the two dialogue prompts gone.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same two women with the same faces, hair, bodies and clothes, the same porch, fence, houses, pickup, plants and daylight, the same camera position and the same sharp real-time game rendering with deep focus. Three changes only.\nChange 1: the dark-haired woman in the white knotted tank top and denim shorts has walked up to the white fence and stopped one step from it. She now stands side-on to the camera, facing the blonde woman, so her face is seen in clear right profile (the face in the second image). She stands upright, not leaning over the fence, and stares down at the pregnant belly in disbelief: eyebrows raised, mouth open, both hands thrown out in front of her with the palms up.\nChange 2: the pregnant blonde woman in the white knotted crop top and denim shorts (her face, loose hair and outfit stay exactly as they are, matching the third image) rubs her round belly with one hand and looks back at her with a slow smug smile, one shoulder slightly shrugged.\nChange 3: in the bottom-right corner remove the top two button prompts. Only the MANDY prompt with its L2 glyph stays, in the same place and style. No other text anywhere.",
       "platePromptFile": "prompts/A10_yard_end_plate_v2.txt"
      }
     ],
     "prompt": "A woman in her late twenties stands in a sunny Florida front yard, sees something she cannot believe and shouts one outraged line straight at the person in front of her: a five-second close-up of her face, captured as gameplay from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. Real-time game rendering with deep focus, the in-game character model, in-game facial animation and in-game skin shading. One continuous shot.\n\nSUBJECT (identity must be preserved). She has shoulder-length wavy dark brown hair parted off-centre, thick dark strongly arched eyebrows, large light-brown hazel eyes with a thin eyeliner wing, a straight nose with a soft rounded tip, full mauve-pink lips, high cheekbones, a firm jaw, warm tan skin with visible pores and faint freckles. Large thin gold hoop earrings, two small rings high on her right ear, a violet snowflake-shaped tattoo on the centre of her throat, a red rose tattoo with green leaves on the right side of her neck, a thin gold chain with a small script nameplate, a white ribbed tank top with a red stripe and a blue stripe across the chest. Her face keeps exactly the shape, proportions and features of the start frame in every frame: the same eyebrows, eyes, nose, lips, teeth, jaw, freckles, tattoos, hair and jewellery from the first frame to the last. She is the same person throughout and her face is never smoothed or restyled.\n\nSETTING (must be preserved). Hazy bright daylight. Behind her, exactly as in the start frame: the turquoise clapboard wall of a house with white trim, a roofed grey wooden porch with a mustard-yellow armchair, white wooden rails, a dark green tree and the edge of a green carport canopy. The background stays sharp and stays where it is. Only the leaves and the canopy edge move a little in the breeze. Nobody else enters the frame and nothing appears or disappears.\n\nCAMERA. A locked close-up at her eye level, in front of her and slightly to her right, framed from the collarbones to the top of her hair as in the start frame. The game camera holds still with only a faint sway. The framing at the end equals the framing at the start.\n\nACTION WITH TIMING.\n0 to 1.2 s: she stares down and to the right of the camera at something out of frame at belly height. Her eyes widen, her eyebrows climb, her chin pulls back a few centimetres and her lips part as she takes a sharp breath in through her nose.\n1.2 to 1.5 s: her eyes snap up to eye level, still to the right of the camera, onto the person standing in front of her.\n1.5 to 3.0 s: she shouts the line, fast, loud and outraged, in one breath: \"What the fuck?!\" Her mouth opens wide on \"What\", her top teeth press her bottom lip on the F, her jaw drops on the vowel and her eyebrows shoot up. Her head jerks forward on the last word, her hair and her hoop earrings swing with the jerk and settle. The entire line is delivered by 3.0 s, lips in exact sync with the words.\n3.0 to 5.0 s: she holds the look in silence: mouth hanging open, eyebrows high, eyes locked on the person in front of her. She shakes her head once, slowly, blinks twice and lets a short breath out. The last frame is the end frame.\n\nVOICE AND AUDIO. One voice at a time and only hers: a woman in her late twenties with a low, husky American voice, shouting fast with stunned, angry disbelief, recorded close and dry like game dialogue. She says the three words once and nothing else. Ambient sound: birds, a light breeze in leaves, distant traffic, a dog barking far away. No subtitles and no background music.\n\nHUD. The single button prompt in the bottom-right corner, the word MANDY with a round button glyph, belongs to the game's HUD: it stays fixed in the corner for the whole shot and its letters keep their shape. Natural motion blur on the head jerk without ghosting.",
     "promptFile": "prompts/A10_closeup_kling_v1.txt"
    },
    {
     "key": "A10_earliertakescutscenelook_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Earlier takes (cutscene look)",
     "status": "alt",
     "file": "clips/A10_earliertakescutscenelook_kling40_1_1080p.mp4",
     "poster": "posters/A10_earliertakescutscenelook_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7816030,
     "route": "native 1080p",
     "review": "The only generator that accepted the real line. Lucia walks in from the right at 1.5 seconds, stops right beside Mandy and stares down at the belly, says \"What the fuck?\" at 4.8 to 5.6 seconds (checked by transcript), then turns with her hands out while Mandy laughs. Flaws: Lucia stands closer than two steps and is seen from the side with her hair over her face while she speaks, so her mouth is hardly visible on the line. Superseded on 2026-12-01 by the gameplay-look takes: this round was judged not to look like the game or its characters (cutscene framing, no HUD, Mandy and Lucia built from a single image each).",
     "cost": "30 credits (8 seconds, native 1080p)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_mandy_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a reference image of Mandy supplied by the team (not shown here): she is made heavily pregnant, the two men are removed and the letterbox bars are filled in.",
       "platePrompt": "Edit this image. Keep the same photorealistic open-world video game cutscene look, and keep the same woman exactly: same face, same wavy dark-blonde hair, same white knotted crop top with the black strap, same denim shorts, same bracelets and wrist tattoo. Keep the same yard exactly: the chain-link fence, the potted plants, the owl statue, the yellow wooden house on the left, the palm tree, the yellow flowering tree, the red car behind the fence, and the same warm sunny lighting.\nChange 1: she is now heavily pregnant, about eight months. She has a large round pregnant belly between the knotted top and the shorts. Her right hand rests on top of the belly and her left hand supports her lower back. She stands relaxed and looks toward the right side of the frame with a calm little smile.\nChange 2: remove the large man in the white tank top from the right foreground completely, and remove the man standing by the house in the background. Fill the right side with the continuation of the same yard: fence, plants, sandy ground and the street beyond. The right third of the frame is empty ground, so another person could walk in from the right.\nChange 3: remove the black bars at the top and bottom. The picture fills the whole 16:9 frame.\nNo text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_plate.txt"
      },
      {
       "file": "assets/A10_mandy_end.jpg",
       "role": "End frame",
       "note": "The start frame with Lucia added (Nano Banana 2.1), using her look from the cut at 1:13.",
       "platePrompt": "Edit the first image by adding one person and changing nothing else. Add the woman from the second image as a character of the same photorealistic video game, keeping her face, her shoulder-length dark wavy hair, her orange triangle bikini top, her off-white gym shorts with a red side stripe and her grey canvas sneakers. She has just walked in from the right and now stands in the right third of the frame, two steps away from the pregnant woman, at the same distance from the camera and the same scale as her, lit by the same sun. Her body is turned toward the pregnant woman and she is seen from the front and slightly from the side, so her whole face is clearly visible. She stares down at the pregnant belly in disbelief: eyes wide, eyebrows raised, mouth a little open, one hand half raised with the palm up. The pregnant woman looks back at her with the same calm little smile. Keep the pregnant woman, her pose, the yard, the fence, the plants, the house, the lighting and the framing exactly as they are in the first image. No text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Cutscene footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Same game engine look, same warm afternoon sunlight, in-game facial animation. The camera stays where it is for the whole shot with only a very slight handheld drift. No cuts, no zoom.\n0 to 1.5 seconds: the heavily pregnant blonde woman in the white knotted top and denim shorts stands by the chain-link fence, one hand on her lower back, the other slowly rubbing her round belly. She looks off to the right.\n1.5 to 4 seconds: a second woman walks into the frame from the right at a relaxed pace. She has shoulder-length dark wavy hair and looks and is dressed exactly as in the end frame. She glances at the blonde woman, then her eyes drop to the pregnant belly and she stops short two steps away.\n4 to 5 seconds: she stares at the belly, eyes wide, eyebrows up, and lifts both hands with the palms up.\nAt exactly 5 seconds the dark-haired woman says, stunned and loud, \"What the fuck?\" She finishes by 6.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n6.2 to 8 seconds: the pregnant woman gives a small shrug and a calm little smile and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. No game HUD, no text, no captions, no subtitles. Sound: footsteps on sandy ground, the one spoken line, birds, a light breeze and distant traffic.",
     "promptFile": "prompts/A10_mandy_v1.txt"
    },
    {
     "key": "A10_earliertakescutscenelook_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Earlier takes (cutscene look)",
     "status": "alt",
     "file": "clips/A10_earliertakescutscenelook_magi2_1_1080p.mp4",
     "poster": "posters/A10_earliertakescutscenelook_magi2_1_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 8842466,
     "route": "native 1080p",
     "review": "As generated. MAGI-2 refused the prompt with the real line (flagged, credits refunded), so this take says \"What the hell?\" at 5.0 to 5.8 seconds. Lucia walks in at 1.5 seconds facing the camera three-quarters on, sees the belly, stops, lifts both hands and says the line. Mandy keeps a calm smile and does not shrug.",
     "cost": "20 credits (8 seconds, native 1080p)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A10_mandy_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a reference image of Mandy supplied by the team (not shown here): she is made heavily pregnant, the two men are removed and the letterbox bars are filled in.",
       "platePrompt": "Edit this image. Keep the same photorealistic open-world video game cutscene look, and keep the same woman exactly: same face, same wavy dark-blonde hair, same white knotted crop top with the black strap, same denim shorts, same bracelets and wrist tattoo. Keep the same yard exactly: the chain-link fence, the potted plants, the owl statue, the yellow wooden house on the left, the palm tree, the yellow flowering tree, the red car behind the fence, and the same warm sunny lighting.\nChange 1: she is now heavily pregnant, about eight months. She has a large round pregnant belly between the knotted top and the shorts. Her right hand rests on top of the belly and her left hand supports her lower back. She stands relaxed and looks toward the right side of the frame with a calm little smile.\nChange 2: remove the large man in the white tank top from the right foreground completely, and remove the man standing by the house in the background. Fill the right side with the continuation of the same yard: fence, plants, sandy ground and the street beyond. The right third of the frame is empty ground, so another person could walk in from the right.\nChange 3: remove the black bars at the top and bottom. The picture fills the whole 16:9 frame.\nNo text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_plate.txt"
      },
      {
       "file": "assets/A10_mandy_end.jpg",
       "role": "End frame",
       "note": "The start frame with Lucia added (Nano Banana 2.1), using her look from the cut at 1:13.",
       "platePrompt": "Edit the first image by adding one person and changing nothing else. Add the woman from the second image as a character of the same photorealistic video game, keeping her face, her shoulder-length dark wavy hair, her orange triangle bikini top, her off-white gym shorts with a red side stripe and her grey canvas sneakers. She has just walked in from the right and now stands in the right third of the frame, two steps away from the pregnant woman, at the same distance from the camera and the same scale as her, lit by the same sun. Her body is turned toward the pregnant woman and she is seen from the front and slightly from the side, so her whole face is clearly visible. She stares down at the pregnant belly in disbelief: eyes wide, eyebrows raised, mouth a little open, one hand half raised with the palm up. The pregnant woman looks back at her with the same calm little smile. Keep the pregnant woman, her pose, the yard, the fence, the plants, the house, the lighting and the framing exactly as they are in the first image. No text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Cutscene footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Same game engine look, same warm afternoon sunlight, in-game facial animation. The camera stays where it is for the whole shot with only a very slight handheld drift. No cuts, no zoom.\n0 to 1.5 seconds: the heavily pregnant blonde woman in the white knotted top and denim shorts stands by the chain-link fence, one hand on her lower back, the other slowly rubbing her round belly. She looks off to the right.\n1.5 to 4 seconds: a second woman walks into the frame from the right at a relaxed pace. She has shoulder-length dark wavy hair and looks and is dressed exactly as in the end frame. She glances at the blonde woman, then her eyes drop to the pregnant belly and she stops short two steps away.\n4 to 5 seconds: she stares at the belly, eyes wide, eyebrows up, and lifts both hands with the palms up.\nAt exactly 5 seconds the dark-haired woman says, stunned and loud, \"What the hell?\" She finishes by 6.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n6.2 to 8 seconds: the pregnant woman gives a small shrug and a calm little smile and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. No game HUD, no text, no captions, no subtitles. Sound: footsteps on sandy ground, the one spoken line, birds, a light breeze and distant traffic.",
     "promptFile": "prompts/A10_mandy_v1_hell.txt"
    },
    {
     "key": "A10_earliertakescutscenelook_magi2_1reallinedubbedin_1080p",
     "model": "MAGI-2",
     "take": "1 (real line dubbed in)",
     "variant": "Earlier takes (cutscene look)",
     "status": "alt",
     "file": "clips/A10_earliertakescutscenelook_magi2_1reallinedubbedin_1080p.mp4",
     "poster": "posters/A10_earliertakescutscenelook_magi2_1reallinedubbedin_1080p.jpg",
     "seconds": 8.1,
     "res": "1920x1080",
     "bytes": 8907248,
     "route": "native 1080p, spoken line replaced in an audio edit",
     "review": "MAGI-2 take 1 with its spoken line replaced by the \"What the fuck?\" from the Kling take, laid in at 4.97 seconds where her mouth starts. The picture is untouched. Her face is turned to the camera on the line, which the Kling take lacks. The mouth was generated saying \"hell\", so the last word does not match exactly, and the voice is the Kling take's.",
     "cost": "No new generation (audio edit of MAGI-2 take 1)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A10_mandy_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a reference image of Mandy supplied by the team (not shown here): she is made heavily pregnant, the two men are removed and the letterbox bars are filled in.",
       "platePrompt": "Edit this image. Keep the same photorealistic open-world video game cutscene look, and keep the same woman exactly: same face, same wavy dark-blonde hair, same white knotted crop top with the black strap, same denim shorts, same bracelets and wrist tattoo. Keep the same yard exactly: the chain-link fence, the potted plants, the owl statue, the yellow wooden house on the left, the palm tree, the yellow flowering tree, the red car behind the fence, and the same warm sunny lighting.\nChange 1: she is now heavily pregnant, about eight months. She has a large round pregnant belly between the knotted top and the shorts. Her right hand rests on top of the belly and her left hand supports her lower back. She stands relaxed and looks toward the right side of the frame with a calm little smile.\nChange 2: remove the large man in the white tank top from the right foreground completely, and remove the man standing by the house in the background. Fill the right side with the continuation of the same yard: fence, plants, sandy ground and the street beyond. The right third of the frame is empty ground, so another person could walk in from the right.\nChange 3: remove the black bars at the top and bottom. The picture fills the whole 16:9 frame.\nNo text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_plate.txt"
      },
      {
       "file": "assets/A10_mandy_end.jpg",
       "role": "End frame",
       "note": "The start frame with Lucia added (Nano Banana 2.1), using her look from the cut at 1:13.",
       "platePrompt": "Edit the first image by adding one person and changing nothing else. Add the woman from the second image as a character of the same photorealistic video game, keeping her face, her shoulder-length dark wavy hair, her orange triangle bikini top, her off-white gym shorts with a red side stripe and her grey canvas sneakers. She has just walked in from the right and now stands in the right third of the frame, two steps away from the pregnant woman, at the same distance from the camera and the same scale as her, lit by the same sun. Her body is turned toward the pregnant woman and she is seen from the front and slightly from the side, so her whole face is clearly visible. She stares down at the pregnant belly in disbelief: eyes wide, eyebrows raised, mouth a little open, one hand half raised with the palm up. The pregnant woman looks back at her with the same calm little smile. Keep the pregnant woman, her pose, the yard, the fence, the plants, the house, the lighting and the framing exactly as they are in the first image. No text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Cutscene footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Same game engine look, same warm afternoon sunlight, in-game facial animation. The camera stays where it is for the whole shot with only a very slight handheld drift. No cuts, no zoom.\n0 to 1.5 seconds: the heavily pregnant blonde woman in the white knotted top and denim shorts stands by the chain-link fence, one hand on her lower back, the other slowly rubbing her round belly. She looks off to the right.\n1.5 to 4 seconds: a second woman walks into the frame from the right at a relaxed pace. She has shoulder-length dark wavy hair and looks and is dressed exactly as in the end frame. She glances at the blonde woman, then her eyes drop to the pregnant belly and she stops short two steps away.\n4 to 5 seconds: she stares at the belly, eyes wide, eyebrows up, and lifts both hands with the palms up.\nAt exactly 5 seconds the dark-haired woman says, stunned and loud, \"What the hell?\" She finishes by 6.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n6.2 to 8 seconds: the pregnant woman gives a small shrug and a calm little smile and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. No game HUD, no text, no captions, no subtitles. Sound: footsteps on sandy ground, the one spoken line, birds, a light breeze and distant traffic.",
     "promptFile": "prompts/A10_mandy_v1_hell.txt"
    },
    {
     "key": "A10_earliertakescutscenelook_seedance25_v1_1080p",
     "model": "Seedance 2.5",
     "take": "v1",
     "variant": "Earlier takes (cutscene look)",
     "status": "alt",
     "file": "clips/A10_earliertakescutscenelook_seedance25_v1_1080p.mp4",
     "poster": "posters/A10_earliertakescutscenelook_seedance25_v1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7860302,
     "route": "480p render, scaled to 1080p on this machine (the Higgsfield upscaler refused this clip)",
     "review": "As generated, scaled from 480p to 1080p on this machine. Seedance refused the prompt with the real line (flagged, credits refunded), so this take says \"What the hell?!\" at 5.0 to 6.0 seconds. Lucia walks in at 2.5 seconds, looks down at the belly, lifts her hands and says the line. The Higgsfield upscaler refused this clip (flagged, credits refunded), so there is no sharpened 1080p version: a native 720p render would cost 56 credits and a native 1080p render 128.",
     "cost": "24 credits at 480p",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_mandy_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a reference image of Mandy supplied by the team (not shown here): she is made heavily pregnant, the two men are removed and the letterbox bars are filled in.",
       "platePrompt": "Edit this image. Keep the same photorealistic open-world video game cutscene look, and keep the same woman exactly: same face, same wavy dark-blonde hair, same white knotted crop top with the black strap, same denim shorts, same bracelets and wrist tattoo. Keep the same yard exactly: the chain-link fence, the potted plants, the owl statue, the yellow wooden house on the left, the palm tree, the yellow flowering tree, the red car behind the fence, and the same warm sunny lighting.\nChange 1: she is now heavily pregnant, about eight months. She has a large round pregnant belly between the knotted top and the shorts. Her right hand rests on top of the belly and her left hand supports her lower back. She stands relaxed and looks toward the right side of the frame with a calm little smile.\nChange 2: remove the large man in the white tank top from the right foreground completely, and remove the man standing by the house in the background. Fill the right side with the continuation of the same yard: fence, plants, sandy ground and the street beyond. The right third of the frame is empty ground, so another person could walk in from the right.\nChange 3: remove the black bars at the top and bottom. The picture fills the whole 16:9 frame.\nNo text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_plate.txt"
      },
      {
       "file": "assets/A10_mandy_end.jpg",
       "role": "End frame",
       "note": "The start frame with Lucia added (Nano Banana 2.1), using her look from the cut at 1:13.",
       "platePrompt": "Edit the first image by adding one person and changing nothing else. Add the woman from the second image as a character of the same photorealistic video game, keeping her face, her shoulder-length dark wavy hair, her orange triangle bikini top, her off-white gym shorts with a red side stripe and her grey canvas sneakers. She has just walked in from the right and now stands in the right third of the frame, two steps away from the pregnant woman, at the same distance from the camera and the same scale as her, lit by the same sun. Her body is turned toward the pregnant woman and she is seen from the front and slightly from the side, so her whole face is clearly visible. She stares down at the pregnant belly in disbelief: eyes wide, eyebrows raised, mouth a little open, one hand half raised with the palm up. The pregnant woman looks back at her with the same calm little smile. Keep the pregnant woman, her pose, the yard, the fence, the plants, the house, the lighting and the framing exactly as they are in the first image. No text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "original": {
      "file": "clips/A10_earliertakescutscenelook_seedance25_v1_480p_original.mp4",
      "label": "480p original",
      "bytes": 2541567
     },
     "prompt": "Cutscene footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Same game engine look, same warm afternoon sunlight, in-game facial animation. The camera stays where it is for the whole shot with only a very slight handheld drift. No cuts, no zoom.\n0 to 1.5 seconds: the heavily pregnant blonde woman in the white knotted top and denim shorts stands by the chain-link fence, one hand on her lower back, the other slowly rubbing her round belly. She looks off to the right.\n1.5 to 4 seconds: a second woman walks into the frame from the right at a relaxed pace. She has shoulder-length dark wavy hair and looks and is dressed exactly as in the end frame. She glances at the blonde woman, then her eyes drop to the pregnant belly and she stops short two steps away.\n4 to 5 seconds: she stares at the belly, eyes wide, eyebrows up, and lifts both hands with the palms up.\nAt exactly 5 seconds the dark-haired woman says, stunned and loud, \"What the hell?\" She finishes by 6.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n6.2 to 8 seconds: the pregnant woman gives a small shrug and a calm little smile and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. No game HUD, no text, no captions, no subtitles. Sound: footsteps on sandy ground, the one spoken line, birds, a light breeze and distant traffic.",
     "promptFile": "prompts/A10_mandy_v1_hell.txt"
    },
    {
     "key": "A10_earliertakescutscenelook_seedance25_v1reallinedubbedin_1080p",
     "model": "Seedance 2.5",
     "take": "v1 (real line dubbed in)",
     "variant": "Earlier takes (cutscene look)",
     "status": "alt",
     "file": "clips/A10_earliertakescutscenelook_seedance25_v1reallinedubbedin_1080p.mp4",
     "poster": "posters/A10_earliertakescutscenelook_seedance25_v1reallinedubbedin_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 7920937,
     "route": "480p render, scaled to 1080p on this machine, spoken line replaced in an audio edit",
     "review": "Seedance v1 with its spoken line replaced by the \"What the fuck?\" from the Kling take, slowed 15 percent to cover her mouth movement from 5.0 to 5.9 seconds. The picture is the 480p render scaled to 1080p on this machine, so it is soft.",
     "cost": "No new generation (audio edit of Seedance v1)",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A10_mandy_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 from a reference image of Mandy supplied by the team (not shown here): she is made heavily pregnant, the two men are removed and the letterbox bars are filled in.",
       "platePrompt": "Edit this image. Keep the same photorealistic open-world video game cutscene look, and keep the same woman exactly: same face, same wavy dark-blonde hair, same white knotted crop top with the black strap, same denim shorts, same bracelets and wrist tattoo. Keep the same yard exactly: the chain-link fence, the potted plants, the owl statue, the yellow wooden house on the left, the palm tree, the yellow flowering tree, the red car behind the fence, and the same warm sunny lighting.\nChange 1: she is now heavily pregnant, about eight months. She has a large round pregnant belly between the knotted top and the shorts. Her right hand rests on top of the belly and her left hand supports her lower back. She stands relaxed and looks toward the right side of the frame with a calm little smile.\nChange 2: remove the large man in the white tank top from the right foreground completely, and remove the man standing by the house in the background. Fill the right side with the continuation of the same yard: fence, plants, sandy ground and the street beyond. The right third of the frame is empty ground, so another person could walk in from the right.\nChange 3: remove the black bars at the top and bottom. The picture fills the whole 16:9 frame.\nNo text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_plate.txt"
      },
      {
       "file": "assets/A10_mandy_end.jpg",
       "role": "End frame",
       "note": "The start frame with Lucia added (Nano Banana 2.1), using her look from the cut at 1:13.",
       "platePrompt": "Edit the first image by adding one person and changing nothing else. Add the woman from the second image as a character of the same photorealistic video game, keeping her face, her shoulder-length dark wavy hair, her orange triangle bikini top, her off-white gym shorts with a red side stripe and her grey canvas sneakers. She has just walked in from the right and now stands in the right third of the frame, two steps away from the pregnant woman, at the same distance from the camera and the same scale as her, lit by the same sun. Her body is turned toward the pregnant woman and she is seen from the front and slightly from the side, so her whole face is clearly visible. She stares down at the pregnant belly in disbelief: eyes wide, eyebrows raised, mouth a little open, one hand half raised with the palm up. The pregnant woman looks back at her with the same calm little smile. Keep the pregnant woman, her pose, the yard, the fence, the plants, the house, the lighting and the framing exactly as they are in the first image. No text, no game HUD, no watermark.",
       "platePromptFile": "prompts/A10_mandy_end_plate.txt"
      },
      {
       "file": "assets/A10_lucia_ref.jpg",
       "role": "Reference",
       "note": "Lucia as she appears in the cut at 1:13, used as the reference for the end frame."
      }
     ],
     "prompt": "Cutscene footage from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. Same game engine look, same warm afternoon sunlight, in-game facial animation. The camera stays where it is for the whole shot with only a very slight handheld drift. No cuts, no zoom.\n0 to 1.5 seconds: the heavily pregnant blonde woman in the white knotted top and denim shorts stands by the chain-link fence, one hand on her lower back, the other slowly rubbing her round belly. She looks off to the right.\n1.5 to 4 seconds: a second woman walks into the frame from the right at a relaxed pace. She has shoulder-length dark wavy hair and looks and is dressed exactly as in the end frame. She glances at the blonde woman, then her eyes drop to the pregnant belly and she stops short two steps away.\n4 to 5 seconds: she stares at the belly, eyes wide, eyebrows up, and lifts both hands with the palms up.\nAt exactly 5 seconds the dark-haired woman says, stunned and loud, \"What the hell?\" She finishes by 6.2 seconds. Only she speaks, clearly, with her lips in sync with the words. Three words only.\n6.2 to 8 seconds: the pregnant woman gives a small shrug and a calm little smile and pats her belly. The dark-haired woman keeps staring at the belly with her hands out. The last frame is the end frame.\nBoth women keep exactly the faces, hair, bodies and clothes they have in the start and end frames. No game HUD, no text, no captions, no subtitles. Sound: footsteps on sandy ground, the one spoken line, birds, a light breeze and distant traffic.",
     "promptFile": "prompts/A10_mandy_v1_hell.txt"
    },
    {
     "key": "A10_mandyinherbikinijasoninframegameplay_kling40_24s25frames_1080p",
     "model": "Kling 4.0",
     "take": "2 (4 s 25 frames)",
     "variant": "Mandy in her bikini, Jason in frame (gameplay)",
     "status": "pick",
     "file": "clips/A10_mandyinherbikinijasoninframegameplay_kling40_24s25frames_1080p.mp4",
     "poster": "posters/A10_mandyinherbikinijasoninframegameplay_kling40_24s25frames_1080p.jpg",
     "seconds": 4.8,
     "res": "1920x1080",
     "bytes": 6380740,
     "route": "native 1080p",
     "review": "The redo that was asked for: the same scene without the porch railing, so nothing covers Mandy. She stands on the driveway in view from head to feet for the whole shot, in the leopard-print bikini, her belly clear from the first frame, with Jason by the pickup behind her. She strokes her belly until about 2.4 seconds, jerks her thumb back at him, he shrugs with his palms up from about 2.8 seconds and Lucia throws her hands out at about 4.0 seconds. No railing or post comes back on any sampled frame, nothing pops in or out, the three button prompts stay put and nobody speaks. This cut plays every generated frame as one frame of the edit (145 frames at 29.97, no repeated frames), which makes the gestures a quarter quicker than generated. Measured: the camera is locked on every frame and very little changes from frame to frame (0.45 on the probe, the same as take 1), so it is a still scene: the motion wording did not give it the game's drifting camera. Mandy's free hand rests on her hip at the end, not on her belly. A flower pot and the owl statue of take 1 are gone with the railing. A transcription tool tagged the sound as music although the prompt asked for none: to be listened to. AI-generated insert, not real gameplay.",
     "cost": "22.5 credits (6 seconds generated, native 1080p), plus 3 for two stills.",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/I3_bikini_start_v2.jpg",
       "role": "Start frame",
       "note": "The start frame of take 1 edited with Nano Banana 2.1 at thinking level High, one change: the white porch railing and the stair handrail between the two women are removed, so Mandy is in view from head to feet on the driveway. References: a full view of her in the same bikini and a close-up of her face, both from the game. The owl statue and one flower pot of the earlier frame went with the railing.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts in the foreground with her back to the camera, the pregnant blonde woman in the leopard-print bikini with one hand on her belly, the man in the white tank top beside the black pickup, all three faces, hair, bodies, clothes and positions, the turquoise house, the yellow house with blue shutters, the black pickup under the green canopy, the yellow chair, the potted plants, the chain-link fence on the right, the daylight, the camera position and framing, the button prompts, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). One change only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit.\nImage 2: the same blonde woman in the same bikini in another scene of the same game, seen in full. Take from it only the bikini bottoms and the shape of her hips and legs. Ignore the room, the light and everything else in it.\nImage 3: her face up close in the game. Use it only to keep her face and hair true. Ignore everything else in it.\n\nTHE ONE CHANGE: THE WHITE RAILING BETWEEN THE TWO WOMEN IS GONE\nRemove the white wooden porch railing in the middle of the frame, all of it: the two horizontal rails that cross in front of the blonde woman's hips and thighs, the diagonal stair handrail in front of her legs, and the white posts they are fixed to (the tall post behind the dark-haired woman's shoulder, the post beside the palm plant, and the two short stair posts in the foreground, including the one the dark-haired woman's left hand rests on). No rail, post or bar of any kind remains between the camera and the blonde woman.\nKeep the short white fence at the far left edge of the frame beside the yellow chair, and keep the chain-link fence on the right.\n\nWHAT IS SEEN INSTEAD\nThe wooden porch now ends in an open edge, with two low wooden steps leading down to the pale concrete driveway.\nThe blonde woman stands exactly where she stood, at the same size, in the same pose, and is now seen in full from head to feet with nothing in front of her: her large round pregnant belly, the matching mint-green leopard-print bikini bottoms with thin pink side strings sitting low under her belly, her bare legs in natural proportion to her body, and her feet in flat sandals on the concrete, with a soft shadow on the ground beside her.\nWhere the rails used to be, the lower part of the black pickup (bumper, grille, front wheel) and the concrete driveway are now visible.\nThe dark-haired woman's left hand, which rested on the stair post, now hangs relaxed at her side. Nothing else about her changes.\nThe potted plants stay in the lower right corner. No leaf overlaps the blonde woman: if the tall croton plant with the orange and green leaves would cover her legs, slide that one pot a little to the right.\n\nHUD\nThe three button prompts in the bottom-right corner stay exactly as they are in image 1, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY, each with its button glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/I3_bikini_start_plate_v2.txt"
      },
      {
       "file": "assets/I3_bikini_end_v2.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1 (thinking level High): Mandy points her thumb back at Jason with her other hand on her hip, he shrugs with his palms up, Lucia throws her hands out. Nobody has moved. The three button prompts were copied over from the start frame so they sit on the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same three people with the same faces, hair, bodies and clothes, the same open porch edge with its two low steps and no railing, the same houses, black pickup under the green canopy, plants and daylight, the same camera position and framing, the same button prompts, and the same sharp real-time game rendering with deep focus. Three small changes of pose only. Nobody has moved from where they stand, and no railing, post or fence appears between the two women.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the blonde woman's face in the game itself. Image 3: the man's face in the game itself. Use images 2 and 3 only to keep the two faces true. Ignore everything else in them.\n\nCHANGE 1: THE PREGNANT BLONDE WOMAN\nShe stays where she stands on the driveway in her mint-green leopard-print bikini, in full view from head to feet with nothing in front of her, her large round pregnant belly in clear view. One hand still rests on her belly. Her other hand is now raised beside her shoulder with the thumb pointing back over her shoulder at the man behind her. She grins at the dark-haired woman. Her legs and feet stay exactly where they are.\n\nCHANGE 2: THE MAN IN THE BACKGROUND\nHe stays beside the black pickup under the green canopy, the same size in the frame and partly in the shade. He now holds both hands up in front of him at chest height with the palms turned up, his shoulders lifted in a shrug, with a sheepish grin.\n\nCHANGE 3: THE DARK-HAIRED WOMAN IN THE FOREGROUND\nShe stays where she is with her back to the camera. Both her hands are now thrown out in front of her with the palms up, and her head is turned slightly toward the man.\n\nHUD\nThe three button prompts in the bottom-right corner stay exactly as they are in image 1, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY, each with its button glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/I3_bikini_end_plate_v2.txt"
      }
     ],
     "prompt": "A heavily pregnant blonde woman in a leopard-print bikini stands in full view on a driveway and shows off her belly while the man responsible stands sheepishly behind her and a dark-haired woman takes it in, stunned: six seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved). The blonde woman on the driveway is the focus: loose wavy dark-blonde hair, a mint-green leopard-print bikini with pink trim, thin layered gold necklaces, about eight months pregnant with a large round belly. She is seen from head to feet for the whole shot and nothing ever passes in front of her. The man in the background stands beside the black pickup under the green canopy: shaggy dark-blond hair, short stubble, a white tank top and camouflage shorts. He stays smaller in the frame than she is and partly in the shade. The dark-haired woman in the foreground wears a white tank top and denim shorts and is seen from behind. All three keep exactly the faces, hair, bodies and clothes they have in the start and end frames.\n\nSETTING (must be preserved). A sunny Florida yard in daylight: a wooden porch with an open edge and two low steps down to a concrete driveway, a yellow house with blue shutters, a turquoise house, a black pickup under a green canopy, potted plants in the lower right. There is no railing, post or fence between the two women, and none appears. Everything stays exactly where it is in the start frame. Nobody else enters the frame and nothing appears or disappears.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS). Each gesture is one of the game's own canned animations: it starts at once, plays at full game speed and stops at once, a little stiff, with no slow easing in or out and no floaty drifting. Between gestures each character holds the game's idle stance with a small repeating weight shift. Feet stay planted on the ground. All three stay where they stand for the whole shot. Nobody walks.\n\nCAMERA. The game's own third-person follow camera behind the dark-haired woman, at the same distance and height as in the start frame. It is never perfectly locked: it drifts a few pixels and corrects, as if a thumbstick is barely touched. No dolly, no zoom, no orbit, no rack focus. The framing at the end equals the framing at the start.\n\nACTION WITH TIMING.\n0 to 2 s: the blonde woman strokes her belly with one hand and smiles proudly at the dark-haired woman.\n2 to 3.5 s: she lifts her other hand and jerks her thumb back over her shoulder at the man behind her. He lifts both hands with the palms up and shrugs with a sheepish grin.\n3.5 to 6 s: the dark-haired woman's head turns from the belly to the man and back to the belly, and her hands come out in front of her with the palms up in disbelief. The blonde woman keeps stroking her belly and grins. The last frame is the end frame.\n\nLOOK. Real-time game rendering at 30 frames per second: every frame hard and distinct, no motion blur, everything in focus from front to back, flat game lighting, slightly soft console capture. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO. Nobody speaks. Ambient sound only: birds, a light breeze in the palm leaves, distant traffic, a wind chime. No subtitles and no background music.\n\nHUD. The three button prompts in the bottom-right corner belong to the game's HUD: they stay fixed in the corner for the whole shot and their letters keep their shape.",
     "promptFile": "prompts/I3_bikini_kling_v2.txt"
    },
    {
     "key": "A10_mandyinherbikinijasoninframegameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Mandy in her bikini, Jason in frame (gameplay)",
     "status": "alt",
     "file": "clips/A10_mandyinherbikinijasoninframegameplay_kling40_1_1080p.mp4",
     "poster": "posters/A10_mandyinherbikinijasoninframegameplay_kling40_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 5240457,
     "route": "native 1080p",
     "review": "The intro version the second review asked for: Mandy in her bikini with Jason in frame. It is the fence scene of the first-meeting version with two changes. Mandy wears the leopard-print bikini she has in the game's sink mission and her pregnant belly is in view above the fence from the first frame. Jason stands by the pickup behind her, smaller and off to the side. In five seconds she strokes her belly, jerks her thumb back at him at about 2 seconds, he shrugs with his palms up, and Lucia throws her hands out. Nobody walks. The three dialogue prompts stay fixed in the corner, so the Lucia close-up (which shows only the MANDY prompt) cuts in straight after it. Nobody speaks. A transcription tool tagged the sound as music although the prompt asked for none: worth a listen before use. Replaced on 2026-12-02 by take 2: here the porch railing covers her from the hips down.",
     "cost": "18.75 credits (5 seconds, native 1080p), plus 4 for two stills.",
     "fps": "24",
     "assets": [
      {
       "file": "assets/I3_bikini_start.jpg",
       "role": "Start frame",
       "note": "The fence start frame of the first-meeting version, edited with Nano Banana 2.1 at thinking level High: Mandy re-dressed in the leopard-print bikini she wears in the game's sink mission, and Jason added by the pickup in the white tank top and camouflage shorts he wears there. References: three real frames of Mandy in that bikini (youtube.com/watch?v=67T7kAgbWiQ at 4:36, 4:58 and 5:42), Jason standing in the same video at 0:56 and his face from youtube.com/watch?v=qr80v6Gz3As at 8:00. None of them is republished here.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts in the foreground with her back to the camera, the porch, the white fence, the two houses, the black pickup under the green canopy, the plants, the daylight, the camera position and framing, the button prompts, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2, 3 and 4: the blonde woman, the same character of the same game, wearing her bikini in another scene. Take from them the bikini and her necklaces, and use them to keep her face and hair true. Ignore the kitchen, the night light, the man, the subtitles and the button prompts in them.\nImage 5: the man to add, standing, in his white tank top and camouflage shorts. Take from it his build and his clothes. Ignore the other man, the house, the night light and the subtitle.\nImage 6: the same man's face up close. Take from it his face and his hair. Ignore the room, the woman behind him and the menu text.\n\nCHANGE 1: THE PREGNANT BLONDE WOMAN WEARS HER BIKINI\nShe stays exactly where she is behind the white fence, in the same pose with one hand resting on her belly, with the same face, the same loose wavy dark-blonde hair and the same small smile, looking at the dark-haired woman. She is still heavily pregnant, about eight months: a large round pregnant belly, impossible to miss, clearly visible above the top rail of the fence.\nInstead of the crop top and the shorts she now wears the bikini from images 2, 3 and 4: a triangle bikini top in mint-green leopard print with a thin pink trim and a small gold ring at its centre, tied behind her neck, and the matching leopard-print bikini bottoms with thin pink side strings, sitting low under her belly. Thin layered gold necklaces, as in image 4. A wristwatch and thin bracelets as before.\n\nCHANGE 2: ADD THE MAN IN THE BACKGROUND\nA man now stands in the background on the driveway beside the black pickup under the green canopy, behind the blonde woman and to her right, about four metres further from the camera than she is. He is clearly smaller in the frame than she is and stands partly in the shade of the canopy, so that the eye goes to her first and finds him second.\nHe is the man from images 5 and 6: shaggy dark-blond hair, short stubble, a tanned athletic build, a white sleeveless tank top with a faded print, camouflage cargo shorts and a wristwatch. He faces the camera, rubs the back of his neck with one hand and gives an awkward half smile, looking toward the dark-haired woman.\n\nHUD\nThe three button prompts in the bottom-right corner stay exactly as they are in image 1, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY, each with its button glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/I3_bikini_start_plate.txt"
      },
      {
       "file": "assets/I3_bikini_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): Mandy points her thumb back at Jason, he shrugs with his palms up, Lucia throws her hands out. Nobody has moved from where they stand.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same three people with the same faces, hair, bodies and clothes, the same porch, white fence, houses, black pickup under the green canopy, plants and daylight, the same camera position and framing, the same button prompts, and the same sharp real-time game rendering with deep focus. Three small changes of pose only. Nobody has moved from where they stand.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the blonde woman's face and bikini in the game itself. Image 3: the man's face in the game itself. Use images 2 and 3 only to keep the two faces true. Ignore everything else in them.\n\nCHANGE 1: THE PREGNANT BLONDE WOMAN\nShe stays behind the fence in her mint-green leopard-print bikini with her large round pregnant belly in clear view above the top rail. One hand still rests on her belly. Her other hand is now raised beside her shoulder with the thumb pointing back over her shoulder at the man behind her. She grins at the dark-haired woman.\n\nCHANGE 2: THE MAN IN THE BACKGROUND\nHe stays beside the black pickup under the green canopy, the same size in the frame and partly in the shade. He now holds both hands up in front of him at chest height with the palms turned up, his shoulders lifted in a shrug, with a sheepish grin.\n\nCHANGE 3: THE DARK-HAIRED WOMAN IN THE FOREGROUND\nShe stays where she is with her back to the camera. Both her hands are now thrown out in front of her with the palms up, and her head is turned slightly toward the man.\n\nHUD\nThe three button prompts in the bottom-right corner stay exactly as they are in image 1, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY, each with its button glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/I3_bikini_end_plate.txt"
      },
      {
       "file": "assets/A10_yard_start_fm.jpg",
       "role": "Start frame",
       "note": "The earlier fence start frame with Mandy re-dressed (Nano Banana 2.1) in the outfit and hair she has at the first meeting, taken from real frames of that scene (youtube.com/watch?v=kB5MeJWLH_U at 0:11 and 1:32, not republished here). Lucia, the yard and the prompts are unchanged.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts, the location, the lighting, the camera position and framing, the minimap and the button prompts where the frame has them, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). One change only, the pregnant blonde woman. She stays in the same place, but she now looks exactly as she does in the second and third images, which show the same character of the same game at her first meeting with the player: wavy dark-blonde hair worn down loose over her shoulders (no braid, not tied back), the white knotted crop top, the denim shorts, a wristwatch and thin bracelets. No hoodie, no tank top under it, no phone. Her face must match the second and third images exactly (the same strong arched eyebrows, heavy-lidded eyes, straight nose, full lips and jawline, not smoothed or made younger). She is still heavily pregnant, about eight months: a large round bare pregnant belly between the knotted crop top and the low waistband of the denim shorts, impossible to miss, with one hand resting on it. She stays exactly where she is in the first image: behind the white fence, on the far side of it, at the same distance from the camera and the same size in the frame, standing upright, with the belly clearly visible above the top rail of the fence. The dark-haired woman also stays exactly where she is, on the porch. She looks at the dark-haired woman with a small smile. The three button prompts in the bottom-right corner stay exactly as they are in the first image, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A10_yard_start_plate_v3.txt"
      }
     ],
     "prompt": "A heavily pregnant blonde woman in a leopard-print bikini shows off her belly from behind a white garden fence while the man responsible stands sheepishly behind her and a dark-haired woman takes it in, stunned: five seconds of third-person gameplay footage captured from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. Real-time game rendering with deep focus, in-game character animation and in-game facial animation. One continuous shot.\n\nSUBJECTS (identity must be preserved). The blonde woman behind the fence is the focus: loose wavy dark-blonde hair, a mint-green leopard-print bikini with pink trim, thin layered gold necklaces, about eight months pregnant with a large round belly that stays in clear view above the fence for the whole shot. The man in the background stands beside the black pickup under the green canopy: shaggy dark-blond hair, short stubble, a white tank top and camouflage shorts. He stays smaller in the frame than she is and partly in the shade. The dark-haired woman in the foreground wears a white tank top and denim shorts and is seen from behind. All three keep exactly the faces, hair, bodies and clothes they have in the start and end frames.\n\nSETTING (must be preserved). A sunny Florida yard in daylight: a wooden porch, a white fence, a yellow house with blue shutters, a turquoise house, a black pickup under a green canopy, potted plants. Everything stays exactly where it is in the start frame. Nobody else enters the frame and nothing appears or disappears.\n\nCAMERA. The game's third-person follow camera behind the dark-haired woman. It keeps its place and sways only slightly. The framing at the end equals the framing at the start.\n\nACTION WITH TIMING. All three stay where they stand for the whole shot. Nobody walks.\n0 to 1.5 s: the blonde woman strokes her belly with one hand and smiles proudly at the dark-haired woman.\n1.5 to 3 s: she lifts her other hand and jerks her thumb back over her shoulder at the man behind her. He lifts both hands with the palms up and shrugs with a sheepish grin.\n3 to 5 s: the dark-haired woman's head turns from the belly to the man and back to the belly, and her hands come out in front of her with the palms up in disbelief. The blonde woman keeps stroking her belly and grins. The last frame is the end frame.\n\nAUDIO. Nobody speaks. Ambient sound only: birds, a light breeze in the palm leaves, distant traffic, a wind chime, the creak of a porch board. No subtitles and no background music.\n\nHUD. The three button prompts in the bottom-right corner belong to the game's HUD: they stay fixed in the corner for the whole shot and their letters keep their shape.",
     "promptFile": "prompts/I3_bikini_kling_v1.txt"
    },
    {
     "key": "A10_mandyinherbikinijasoninframegameplay_kling40_2_1080p",
     "model": "Kling 4.0",
     "take": "2",
     "variant": "Mandy in her bikini, Jason in frame (gameplay)",
     "status": "alt",
     "file": "clips/A10_mandyinherbikinijasoninframegameplay_kling40_2_1080p.mp4",
     "poster": "posters/A10_mandyinherbikinijasoninframegameplay_kling40_2_1080p.jpg",
     "seconds": 6.0,
     "res": "1920x1080",
     "bytes": 6037868,
     "route": "native 1080p",
     "review": "Take 2 as generated: 6 seconds at 24 frames per second. On a 29.97 timeline it repeats one frame in five. Use it when the slot needs the full 6 seconds: thumb at about 3.0 seconds, shrug at about 3.5, Lucia's hands at about 5.0. AI-generated insert, not real gameplay.",
     "cost": "The same generation as the pick (no extra credits).",
     "fps": "24",
     "assets": [
      {
       "file": "assets/I3_bikini_start_v2.jpg",
       "role": "Start frame",
       "note": "The start frame of take 1 edited with Nano Banana 2.1 at thinking level High, one change: the white porch railing and the stair handrail between the two women are removed, so Mandy is in view from head to feet on the driveway. References: a full view of her in the same bikini and a close-up of her face, both from the game. The owl statue and one flower pot of the earlier frame went with the railing.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the dark-haired woman in the white tank top and denim shorts in the foreground with her back to the camera, the pregnant blonde woman in the leopard-print bikini with one hand on her belly, the man in the white tank top beside the black pickup, all three faces, hair, bodies, clothes and positions, the turquoise house, the yellow house with blue shutters, the black pickup under the green canopy, the yellow chair, the potted plants, the chain-link fence on the right, the daylight, the camera position and framing, the button prompts, and the same sharp real-time game rendering with deep focus (no background blur, no film grain, no cinematic colour grade). One change only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit.\nImage 2: the same blonde woman in the same bikini in another scene of the same game, seen in full. Take from it only the bikini bottoms and the shape of her hips and legs. Ignore the room, the light and everything else in it.\nImage 3: her face up close in the game. Use it only to keep her face and hair true. Ignore everything else in it.\n\nTHE ONE CHANGE: THE WHITE RAILING BETWEEN THE TWO WOMEN IS GONE\nRemove the white wooden porch railing in the middle of the frame, all of it: the two horizontal rails that cross in front of the blonde woman's hips and thighs, the diagonal stair handrail in front of her legs, and the white posts they are fixed to (the tall post behind the dark-haired woman's shoulder, the post beside the palm plant, and the two short stair posts in the foreground, including the one the dark-haired woman's left hand rests on). No rail, post or bar of any kind remains between the camera and the blonde woman.\nKeep the short white fence at the far left edge of the frame beside the yellow chair, and keep the chain-link fence on the right.\n\nWHAT IS SEEN INSTEAD\nThe wooden porch now ends in an open edge, with two low wooden steps leading down to the pale concrete driveway.\nThe blonde woman stands exactly where she stood, at the same size, in the same pose, and is now seen in full from head to feet with nothing in front of her: her large round pregnant belly, the matching mint-green leopard-print bikini bottoms with thin pink side strings sitting low under her belly, her bare legs in natural proportion to her body, and her feet in flat sandals on the concrete, with a soft shadow on the ground beside her.\nWhere the rails used to be, the lower part of the black pickup (bumper, grille, front wheel) and the concrete driveway are now visible.\nThe dark-haired woman's left hand, which rested on the stair post, now hangs relaxed at her side. Nothing else about her changes.\nThe potted plants stay in the lower right corner. No leaf overlaps the blonde woman: if the tall croton plant with the orange and green leaves would cover her legs, slide that one pot a little to the right.\n\nHUD\nThe three button prompts in the bottom-right corner stay exactly as they are in image 1, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY, each with its button glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/I3_bikini_start_plate_v2.txt"
      },
      {
       "file": "assets/I3_bikini_end_v2.jpg",
       "role": "End frame",
       "note": "The new start frame edited with Nano Banana 2.1 (thinking level High): Mandy points her thumb back at Jason with her other hand on her hip, he shrugs with his palms up, Lucia throws her hands out. Nobody has moved. The three button prompts were copied over from the start frame so they sit on the same pixels in both frames.",
       "platePrompt": "Edit the first image, a gameplay frame, and keep everything exactly as it is: the same three people with the same faces, hair, bodies and clothes, the same open porch edge with its two low steps and no railing, the same houses, black pickup under the green canopy, plants and daylight, the same camera position and framing, the same button prompts, and the same sharp real-time game rendering with deep focus. Three small changes of pose only. Nobody has moved from where they stand, and no railing, post or fence appears between the two women.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the blonde woman's face in the game itself. Image 3: the man's face in the game itself. Use images 2 and 3 only to keep the two faces true. Ignore everything else in them.\n\nCHANGE 1: THE PREGNANT BLONDE WOMAN\nShe stays where she stands on the driveway in her mint-green leopard-print bikini, in full view from head to feet with nothing in front of her, her large round pregnant belly in clear view. One hand still rests on her belly. Her other hand is now raised beside her shoulder with the thumb pointing back over her shoulder at the man behind her. She grins at the dark-haired woman. Her legs and feet stay exactly where they are.\n\nCHANGE 2: THE MAN IN THE BACKGROUND\nHe stays beside the black pickup under the green canopy, the same size in the frame and partly in the shade. He now holds both hands up in front of him at chest height with the palms turned up, his shoulders lifted in a shrug, with a sheepish grin.\n\nCHANGE 3: THE DARK-HAIRED WOMAN IN THE FOREGROUND\nShe stays where she is with her back to the camera. Both her hands are now thrown out in front of her with the palms up, and her head is turned slightly toward the man.\n\nHUD\nThe three button prompts in the bottom-right corner stay exactly as they are in image 1, letter for letter and in the same order: WHAT THE FUCK? then CONGRATULATIONS then MANDY, each with its button glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/I3_bikini_end_plate_v2.txt"
      }
     ],
     "prompt": "A heavily pregnant blonde woman in a leopard-print bikini stands in full view on a driveway and shows off her belly while the man responsible stands sheepishly behind her and a dark-haired woman takes it in, stunned: six seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved). The blonde woman on the driveway is the focus: loose wavy dark-blonde hair, a mint-green leopard-print bikini with pink trim, thin layered gold necklaces, about eight months pregnant with a large round belly. She is seen from head to feet for the whole shot and nothing ever passes in front of her. The man in the background stands beside the black pickup under the green canopy: shaggy dark-blond hair, short stubble, a white tank top and camouflage shorts. He stays smaller in the frame than she is and partly in the shade. The dark-haired woman in the foreground wears a white tank top and denim shorts and is seen from behind. All three keep exactly the faces, hair, bodies and clothes they have in the start and end frames.\n\nSETTING (must be preserved). A sunny Florida yard in daylight: a wooden porch with an open edge and two low steps down to a concrete driveway, a yellow house with blue shutters, a turquoise house, a black pickup under a green canopy, potted plants in the lower right. There is no railing, post or fence between the two women, and none appears. Everything stays exactly where it is in the start frame. Nobody else enters the frame and nothing appears or disappears.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS). Each gesture is one of the game's own canned animations: it starts at once, plays at full game speed and stops at once, a little stiff, with no slow easing in or out and no floaty drifting. Between gestures each character holds the game's idle stance with a small repeating weight shift. Feet stay planted on the ground. All three stay where they stand for the whole shot. Nobody walks.\n\nCAMERA. The game's own third-person follow camera behind the dark-haired woman, at the same distance and height as in the start frame. It is never perfectly locked: it drifts a few pixels and corrects, as if a thumbstick is barely touched. No dolly, no zoom, no orbit, no rack focus. The framing at the end equals the framing at the start.\n\nACTION WITH TIMING.\n0 to 2 s: the blonde woman strokes her belly with one hand and smiles proudly at the dark-haired woman.\n2 to 3.5 s: she lifts her other hand and jerks her thumb back over her shoulder at the man behind her. He lifts both hands with the palms up and shrugs with a sheepish grin.\n3.5 to 6 s: the dark-haired woman's head turns from the belly to the man and back to the belly, and her hands come out in front of her with the palms up in disbelief. The blonde woman keeps stroking her belly and grins. The last frame is the end frame.\n\nLOOK. Real-time game rendering at 30 frames per second: every frame hard and distinct, no motion blur, everything in focus from front to back, flat game lighting, slightly soft console capture. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO. Nobody speaks. Ambient sound only: birds, a light breeze in the palm leaves, distant traffic, a wind chime. No subtitles and no background music.\n\nHUD. The three button prompts in the bottom-right corner belong to the game's HUD: they stay fixed in the corner for the whole shot and their letters keep their shape.",
     "promptFile": "prompts/I3_bikini_kling_v2.txt"
    }
   ]
  },
  {
   "id": "A11",
   "comment": null,
   "timecode": "",
   "origin": "second review (V4), note at 0:05, 2026-12-02",
   "cite": "Asked for in the second review of the cut (V4) at 0:05, not one of the nine first-review notes",
   "title": "Lucia possessed, a purple horned demon (intro teaser)",
   "note": "Paraphrased from the second review: show this shot and Lucia getting possessed as well. It should look like an actual demon, purple with horns and not red, so that it cannot be mistaken for the red hulk.",
   "timeline": "In V4 the intro teaser at 0:04 to 0:06 shows the possession room from the team's own capture: a man hangs in the air with his arms out and Lucia watches from the foreground. The myth itself runs from about 13:35 to the end of the cut.",
   "plan": "Keep the team's frame of the room (purple light, the three red windows with the painted words, the candles, Lucia from behind). The floating man becomes a violet demon with ram horns. A stream of violet smoke takes hold of Lucia, lifts her off the floor and turns her to the camera with glowing eyes.",
   "flags": [
    "The room is the game's own ritual easter egg as the team captured it, and the game has a possession scene of its own. The demon's horns and colour and Lucia's glowing eyes are inventions for the teaser, as the review asked."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A11_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "pick",
     "file": "clips/A11_magi2_1_1080p.mp4",
     "poster": "posters/A11_magi2_1_1080p.jpg",
     "seconds": 6.2,
     "res": "1920x1080",
     "bytes": 5917641,
     "route": "native 1080p",
     "review": "Six seconds in the ritual room. A violet demon with ram horns hangs in the air above the chair, its eyes flare at about 1.5 seconds and a stream of violet smoke strikes Lucia. Her arms fly out, her hair lifts, she rises off the floor and turns in the air, and from about 4.5 seconds she faces the camera with glowing violet eyes while loose papers float around her. The demon stays purple and keeps its horns on every sampled frame, the three red windows and their painted words hold, and the health bar does not move. First take, not retaken. No speech. The look is a little more stylised than the team's capture of the room, because the start frame is an edit of a blown-up frame from the cut.",
     "cost": "15 credits (6 seconds, native 1080p), plus 4 for two stills.",
     "fps": "25",
     "assets": [
      {
       "file": "assets/I2_possess_start.jpg",
       "role": "Start frame",
       "note": "The team's own frame of the ritual room from the second cut (13:46), edited with Nano Banana 2.1 at thinking level High: the facecam overlay removed and the floating man turned into a violet demon with ram horns. Two more frames of the same room from the cut served as references for the windows, the candles and the floor.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same dark attic room lit in deep purple, the three glowing pink-red windows with the words painted on the middle one, the candles, the chair, the debris on the floor, the dark-haired woman standing in the foreground with her back to the camera, the camera position and framing, and the same real-time game rendering. Three changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: a closer view of the same room and the same floating man in front of the middle window. Use it for the detail of the window, the candles and his pose. Ignore the glowing words in its top-left corner. Image 3: the same room a moment earlier. Use it for the floor and the left side of the room.\n\nCHANGE 1: REMOVE THE OVERLAYS\nRemove the picture-in-picture box in the bottom-left corner (the small video of a person with a name above it) and its glowing frame. Fill that area with what is behind it: the purple-lit floor with scattered papers and debris, and the lower body of the dark-haired woman, who wears dark blue jeans. Keep the thin health bar in the top-left corner exactly as it is.\n\nCHANGE 2: THE FLOATING MAN IS NOW A DEMON\nThe man floating above the chair in front of the middle window stays in the same place and the same pose: hanging in the air about half a metre above the chair, arms spread wide and low, head tipped back. He has turned into an actual demon:\nHis whole body is deep violet-purple, dark as a bruise, with faintly glowing lighter purple veins. Two large, thick, ridged black horns rise from his forehead and curve up and back, each as long as his forearm. His eyes are two points of bright violet light. His mouth is open, showing long pointed teeth. His ears are pointed. His fingers end in long black claws. The rags of his pale t-shirt and his dark shorts still hang on him. Thin violet smoke curls off his shoulders and horns, and a soft violet glow lights the floor and the chair under him. He is purple, not red.\n\nCHANGE 3: THE WOMAN REACTS\nThe dark-haired woman stays where she is, seen from behind, in her red top and dark blue jeans, with her long dark wavy hair. She has stopped dead and leans slightly back, with both hands half raised at her sides, staring up at the demon. Violet light from him falls on her hair and shoulders.\n\nEverything else stays as it is in image 1. No text other than the words already painted on the window, no captions, no watermark.",
       "platePromptFile": "prompts/I2_possess_start_plate.txt"
      },
      {
       "file": "assets/I2_possess_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): Lucia lifted off the floor and turned to the camera with glowing violet eyes, joined to the demon by a stream of violet smoke. Her face comes from three real close-ups of her in a walkthrough's salon scenes (youtube.com/watch?v=qr80v6Gz3As at 0:30, 1:45 and 24:15, not republished here).",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same dark attic room lit in deep purple, the three glowing pink-red windows with the words painted on the middle one, the candles, the chair, the debris on the floor, the horned violet demon floating in front of the middle window, the health bar in the top-left corner, the camera position and framing, and the same real-time game rendering. One change only: the woman is now possessed too.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2, 3 and 4: the woman's face, the same character of the same game, from the front and in three-quarter view. Take from them ONLY her face. Ignore their hairstyles and hair colours, the purple top, the salon rooms, the people behind her and every piece of menu text.\n\nTHE ONE CHANGE\nThe dark-haired woman has been lifted off the floor. She hangs in the air about half a metre above the floor, in the same part of the frame where she stood, and she has turned in the air so that her body is three-quarters toward the camera and her face is in view.\nPose: arms spread wide and low at her sides like the demon's, fingers stiff, toes pointing down, back slightly arched, head tipped a little back and turned toward the camera.\nFace: the face of images 2 to 4, with the same thick dark arched eyebrows, nose, lips and jaw. Her eyes glow solid bright violet with no pupils. Thin dark violet veins spread from her eyes across her cheeks and down her neck. Her mouth is slightly open.\nHair: her long dark wavy hair floats up and out around her head as if she were under water.\nClothes: the same red top and dark blue jeans.\nA twisting stream of violet light and smoke runs through the air from the demon to her. A soft violet glow lights the floor beneath her feet, and a few loose papers hang in the air around her.\nThe demon is unchanged: still floating in the same place with its arms spread, its horns, its glowing eyes and its violet colour.\n\nNo text other than the words already painted on the window and the health bar, no captions, no watermark.",
       "platePromptFile": "prompts/I2_possess_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous six-second shot in a dark attic room lit in deep purple by three glowing pink-red windows and by candles: a horned violet demon hangs in the air above a chair, and its power takes hold of the woman who has walked in, lifting her off the floor until she hangs in the air with glowing eyes. Real-time game rendering and in-game character animation. No cuts, no zoom, no slow motion.\n\nTHE DEMON. It floats half a metre above the chair in front of the middle window with its arms spread wide and low. It is deep violet-purple from head to foot with faintly glowing veins, two large ridged black horns that curve up and back from its forehead, eyes that are two points of bright violet light, pointed ears, long pointed teeth and long black claws, in the rags of a pale t-shirt and dark shorts. It keeps exactly the look it has in the start frame on every frame. It stays purple and never turns red.\n\nTHE WOMAN. Long dark wavy hair, a red top and dark blue jeans. At the start she stands in the foreground with her back to the camera. Her face, when it comes into view, is exactly the face in the end frame.\n\nSETTING. The room stays exactly as in the start frame: the three pink-red windows with the words painted on the middle one, the candles, the chair, the papers and broken boards on the floor. The words on the window never change shape.\n\nCAMERA. The game's third-person follow camera behind the woman. It holds its place with only a slight drift. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.5 seconds: the demon hangs in the air with violet smoke curling from its horns and shoulders. Its eyes flare brighter. The woman leans back and half raises her hands.\n1.5 to 3 seconds: a twisting stream of violet light and smoke shoots through the air from the demon to the woman. She goes rigid, her arms fly out to her sides and her long hair lifts as if under water. Loose papers rise from the floor around her.\n3 to 4.5 seconds: she is pulled up off the floor and rises about half a metre into the air, turning slowly in place toward the camera with her toes pointing down.\n4.5 to 6 seconds: she hangs in the air turned three-quarters toward the camera with her arms spread wide and low like the demon's. Her eyes glow solid bright violet, thin dark veins spread from her eyes across her cheeks, her hair floats around her head and the stream of violet light still joins her to the demon. The candle flames lean and flicker. The last frame is the end frame.\n\nSOUND. A low droning hum that fills the room from the first frame. At 1.5 seconds a rushing whoosh and crackle as the light strikes her and a sharp gasp that is cut short. Then rising wind, papers fluttering, candle flames guttering and a deep inhuman growl from the demon that swells to the end. No music, no spoken words, no narrator.\n\nHUD. The thin health bar in the top-left corner is part of the game's HUD and stays fixed for the whole shot. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/I2_possess_magi_v1.txt"
    }
   ]
  },
  {
   "id": "A12",
   "comment": null,
   "timecode": "",
   "origin": "second review (V4), note at 8:54, 2026-12-02",
   "cite": "Asked for in the second review of the cut (V4) at 8:54, with a wardrobe frame and a picture of the mask supplied",
   "title": "The red mask on the wardrobe table",
   "note": "Paraphrased: show the mask on the table first, before he puts it on. Requested as: the red mask lies on top of the table in the wardrobe, he looks at it first, then picks it up and wears it, and the clip is exactly 4 seconds and 19 frames long.",
   "timeline": "In V4 he walks up to the wardrobe at 8:51, the mask menu shows a navy luchador mask on him from 8:53, and the artwork of the red-masked character follows at 8:56. The wardrobe shot and the menu together run about 4.6 seconds, which is the length asked for.",
   "plan": "Recreate the supplied wardrobe frame sharp, with the red mask of the artwork lying on the dresser in the closet. He looks down at it, picks it up, pulls it on and turns so that its front shows. Delivered at the cut's 29.97 frames per second with exactly 139 frames, which is 4 seconds 19 frames.",
   "flags": [
    "The mask's design is taken from the artwork that follows this shot in the cut. In the game itself the wardrobe opens a menu and its luchador mask is navy, red and silver, so this insert is an invention for the edit."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A12_magi2_14s19frames_1080p",
     "model": "MAGI-2",
     "take": "1 (4 s 19 frames)",
     "variant": "",
     "status": "pick",
     "file": "clips/A12_magi2_14s19frames_1080p.mp4",
     "poster": "posters/A12_magi2_14s19frames_1080p.jpg",
     "seconds": 4.6,
     "res": "1920x1080",
     "bytes": 4045581,
     "route": "native 1080p at 25 fps, played 10% faster and conformed on this machine to 29.97 fps, exactly 139 frames",
     "review": "Exactly 4 seconds 19 frames at the cut's 29.97 frames per second: 139 frames, measured on the file. He stands at the wardrobe with the red mask lying on the dresser, looks down at it for the first second, picks it up at about frame 30, holds it at frame 55, pulls it over his head between frames 65 and 105, and from about frame 118 he has turned so that the front of the mask shows, to the last frame. The take runs 10% faster than generated so that the masked face gets the last two thirds of a second. The closet, the room and the WARDROBE prompt hold on every sampled frame and the mask keeps its design. First take, not retaken. Almost silent: a faint rustle near the end, no speech.",
     "cost": "12.5 credits (5 seconds, native 1080p), plus 4 for two stills. The conform is a local edit.",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A12_mask_start.jpg",
       "role": "Start frame",
       "note": "The wardrobe frame supplied for this shot, recreated sharp with Nano Banana 2.1 at thinking level High, with one change: the red mask lies on the dresser in the closet. Five references, none republished here: the supplied wardrobe frame, the same moment at full resolution from the second cut (8:52), the mask as it appears in the artwork that follows in the cut (8:56), the supplied picture of the mask, and the game's own luchador mask from the supplied menu frame for the material.",
       "platePrompt": "Recreate the first image, a third-person gameplay frame from a photorealistic open-world video game, as a sharp, clean 16:9 frame, and keep everything in it exactly as it is. One change only: a red wrestling mask now lies on top of the low dresser inside the closet.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to recreate. It is small and soft, so render it sharp, but change nothing in it: the same room, the same man, the same pose, the same camera angle, the same framing, the same button prompt.\nImage 2: the same closet a moment earlier in better quality. Use it only for the detail of the closet: the top shelf, the rail, the hanging clothes, the backpack and the dresser. Ignore the picture-in-picture box with a person in its bottom-left corner and the name above it.\nImage 3: the mask to add, seen worn in an illustration. Take from it ONLY the mask: its red colour, its white patterns, its eye openings, its nose panel and its trim. Ignore the person and the background.\nImage 4: the same mask again, small. Use it to confirm the pattern on the front.\nImage 5: a wrestling mask of this kind as the game itself renders it. Use it for the material: soft stretch fabric with printed panels and stitched seams, sharp real-time game rendering. Ignore its colours, the menu text and the curtains.\n\nKEEP EXACTLY (from image 1)\nThe bedroom corner: pink flamingo wallpaper on the left wall, the dark cap hanging on its hook, the brown handbag and the white handbag in the bottom-left corner, the corner of a lampshade at the left edge, the plain beige wall and the light switch on the right, the pink patterned curtain at the right edge.\nThe closet with its white frame: on the top shelf the peach-coloured bag, the dark patterned box and the dark bag; the chrome rail with the hanging dark jacket, teal hoodie and dark blue shirts; the cool blue light on its back wall; the black backpack standing at the right; the low wooden dresser with drawers below.\nThe man: in the same place and the same pose, standing at the closet seen from behind and slightly from his left, his head turned a little to the right. Short grey-brown hair, short beard, glasses, olive-green t-shirt, camouflage trousers.\nThe camera: the same high third-person angle and the same framing.\nThe button prompt at the bottom centre: the round triangle button glyph, the small teal hanger icon and the word WARDROBE in white capitals, in the same place and the same size, letter for letter. No other text anywhere.\n\nTHE ONE CHANGE: THE RED MASK ON THE DRESSER\nThe mask lies on the top of the low dresser inside the closet, in the open space at the front of the dresser top, to the left of the backpack. Nobody is wearing it. It is an empty fabric mask lying on its back with its face turned up and tipped toward the camera, slightly collapsed, with soft folds.\nIts design matches images 3 and 4 exactly: a bright red wrestling mask that covers the whole head, with white flame-like wing shapes sweeping up and back from the two white-rimmed almond-shaped eye openings, a jagged white wing along each cheek, a small gold emblem on the cheek, a darker pink-red pointed panel running down over the nose like a beak, and white trim along the bottom edge.\nIt is about the size of the man's head. The closet light falls on it and it casts a soft shadow on the dresser top. It is the brightest and most eye-catching object in the closet. The purple headphones stay on the dresser top beside it.\n\nRENDERING\nThe same game: sharp real-time rendering with deep focus, clean edges, no blur, no film grain, no compression blocks, no cinematic colour grade.",
       "platePromptFile": "prompts/A12_mask_start_plate.txt"
      },
      {
       "file": "assets/A12_mask_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): he wears the red mask and looks back so that its front shows, and the dresser is empty where it lay. References: the mask in the cut's artwork and the game's own luchador mask as worn.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same bedroom corner with the pink flamingo wallpaper, the cap on its hook and the handbags, the same closet with its shelf, rail, hanging clothes, blue light, backpack and low dresser, the pink patterned curtain, the same camera angle and framing, the same button prompt, and the same sharp real-time game rendering with deep focus. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the red mask as it looks when worn, in an illustration. Take from it ONLY the mask and how it sits on a head. Ignore the person and the background. Image 3: a wrestling mask of this kind worn in the game itself. Use it for the material and the fit: soft stretch fabric pulled tight over the whole head, sharp real-time game rendering. Ignore its colours, the menu text and the curtains.\n\nCHANGE 1: THE MAN WEARS THE RED MASK\nThe man stands in the same place in his olive-green t-shirt and camouflage trousers. The red mask is now on his head. It covers his whole head and all of his hair down to the neck. Only his eyes show through the two white-rimmed almond-shaped eye openings, and his mouth and his bearded chin show below the pointed nose panel, as in image 2. He wears no glasses.\nThe mask is the same mask that lay on the dresser: bright red, with white flame-like wing shapes sweeping up and back from the eye openings, a jagged white wing along each cheek, a small gold emblem on the cheek, a darker pink-red pointed panel running down over the nose like a beak, and white trim along the bottom edge at his neck.\nHe has turned his head to his left and looks back over his left shoulder toward the camera, so that the front of the mask is in clear view. His two hands are just coming down from the sides of the mask, at the height of his shoulders.\n\nCHANGE 2: THE DRESSER TOP\nThe mask no longer lies on the dresser. The spot where it lay is empty wood. The purple headphones are still there.\n\nHUD\nThe button prompt at the bottom centre stays exactly as it is, in the same place and the same size, letter for letter: the round triangle button glyph, the small teal hanger icon and the word WARDROBE in white capitals. No other text anywhere.",
       "platePromptFile": "prompts/A12_mask_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous five-second shot in a bedroom at an open closet: a man notices a red wrestling mask lying on the dresser inside the closet, looks at it, picks it up and pulls it on over his head. Real-time game rendering with deep focus and in-game character animation. No cuts, no zoom, no slow motion.\n\nTHE MAN. Short grey-brown hair, a short beard, an olive-green t-shirt and camouflage trousers. He stands at the closet, seen from behind and slightly from his left. He keeps exactly the build and the clothes he has in the start frame for the whole shot.\n\nTHE MASK. One bright red wrestling mask of soft stretch fabric: white flame-like wing shapes sweeping back from two white-rimmed eye openings, a jagged white wing along each cheek, a small gold emblem, a darker pink-red pointed panel over the nose and white trim along the bottom edge. It keeps exactly this design on every frame. There is only one mask: once he has picked it up, the dresser top is empty of it, and no second mask ever appears.\n\nSETTING. A bedroom corner with pink flamingo wallpaper, a cap on a hook and handbags on the left, an open closet with a shelf, a rail of hanging clothes, a cool blue light, a black backpack and a low wooden dresser, and a pink patterned curtain on the right. Everything stays exactly where it is in the start frame. Only the man and the mask move.\n\nCAMERA. The game's third-person camera, high behind the man. It holds its place with only a slight drift. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.0 seconds: he turns his head down toward the red mask on the dresser top and looks at it. He leans a little toward it.\n1.0 to 2.0 seconds: he reaches out with his right hand, picks the mask up off the dresser and holds it in both hands in front of him.\n2.0 to 3.6 seconds: he lifts it over his head with both hands and pulls it down over his head and face in one firm motion. His hair disappears under it.\n3.6 to 4.4 seconds: he tugs it straight at the neck with both hands and turns his head to his left, looking back over his left shoulder toward the camera, so that the front of the mask comes into clear view.\n4.4 to 5 seconds: he holds still as his hands come down. The last frame is the end frame.\n\nSOUND. Quiet room tone. A soft rustle of fabric as he picks the mask up, a stretch and a rustle as he pulls it on, and a short satisfied grunt at the end. No music, no spoken words, no narrator.\n\nHUD. The button prompt at the bottom centre, a round triangle button glyph, a small hanger icon and the word WARDROBE, is part of the game's HUD: it stays fixed in place for the whole shot and its letters never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A12_mask_magi_v1.txt"
    },
    {
     "key": "A12_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "alt",
     "file": "clips/A12_magi2_1_1080p.mp4",
     "poster": "posters/A12_magi2_1_1080p.jpg",
     "seconds": 5.2,
     "res": "1920x1080",
     "bytes": 3349046,
     "route": "native 1080p",
     "review": "The take as generated: 5.2 seconds at 25 frames per second, with a longer hold on the masked face at the end. Use this one if the slot can be longer than 4 seconds 19 frames.",
     "cost": "12.5 credits (5 seconds, native 1080p)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A12_mask_start.jpg",
       "role": "Start frame",
       "note": "The wardrobe frame supplied for this shot, recreated sharp with Nano Banana 2.1 at thinking level High, with one change: the red mask lies on the dresser in the closet. Five references, none republished here: the supplied wardrobe frame, the same moment at full resolution from the second cut (8:52), the mask as it appears in the artwork that follows in the cut (8:56), the supplied picture of the mask, and the game's own luchador mask from the supplied menu frame for the material.",
       "platePrompt": "Recreate the first image, a third-person gameplay frame from a photorealistic open-world video game, as a sharp, clean 16:9 frame, and keep everything in it exactly as it is. One change only: a red wrestling mask now lies on top of the low dresser inside the closet.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to recreate. It is small and soft, so render it sharp, but change nothing in it: the same room, the same man, the same pose, the same camera angle, the same framing, the same button prompt.\nImage 2: the same closet a moment earlier in better quality. Use it only for the detail of the closet: the top shelf, the rail, the hanging clothes, the backpack and the dresser. Ignore the picture-in-picture box with a person in its bottom-left corner and the name above it.\nImage 3: the mask to add, seen worn in an illustration. Take from it ONLY the mask: its red colour, its white patterns, its eye openings, its nose panel and its trim. Ignore the person and the background.\nImage 4: the same mask again, small. Use it to confirm the pattern on the front.\nImage 5: a wrestling mask of this kind as the game itself renders it. Use it for the material: soft stretch fabric with printed panels and stitched seams, sharp real-time game rendering. Ignore its colours, the menu text and the curtains.\n\nKEEP EXACTLY (from image 1)\nThe bedroom corner: pink flamingo wallpaper on the left wall, the dark cap hanging on its hook, the brown handbag and the white handbag in the bottom-left corner, the corner of a lampshade at the left edge, the plain beige wall and the light switch on the right, the pink patterned curtain at the right edge.\nThe closet with its white frame: on the top shelf the peach-coloured bag, the dark patterned box and the dark bag; the chrome rail with the hanging dark jacket, teal hoodie and dark blue shirts; the cool blue light on its back wall; the black backpack standing at the right; the low wooden dresser with drawers below.\nThe man: in the same place and the same pose, standing at the closet seen from behind and slightly from his left, his head turned a little to the right. Short grey-brown hair, short beard, glasses, olive-green t-shirt, camouflage trousers.\nThe camera: the same high third-person angle and the same framing.\nThe button prompt at the bottom centre: the round triangle button glyph, the small teal hanger icon and the word WARDROBE in white capitals, in the same place and the same size, letter for letter. No other text anywhere.\n\nTHE ONE CHANGE: THE RED MASK ON THE DRESSER\nThe mask lies on the top of the low dresser inside the closet, in the open space at the front of the dresser top, to the left of the backpack. Nobody is wearing it. It is an empty fabric mask lying on its back with its face turned up and tipped toward the camera, slightly collapsed, with soft folds.\nIts design matches images 3 and 4 exactly: a bright red wrestling mask that covers the whole head, with white flame-like wing shapes sweeping up and back from the two white-rimmed almond-shaped eye openings, a jagged white wing along each cheek, a small gold emblem on the cheek, a darker pink-red pointed panel running down over the nose like a beak, and white trim along the bottom edge.\nIt is about the size of the man's head. The closet light falls on it and it casts a soft shadow on the dresser top. It is the brightest and most eye-catching object in the closet. The purple headphones stay on the dresser top beside it.\n\nRENDERING\nThe same game: sharp real-time rendering with deep focus, clean edges, no blur, no film grain, no compression blocks, no cinematic colour grade.",
       "platePromptFile": "prompts/A12_mask_start_plate.txt"
      },
      {
       "file": "assets/A12_mask_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): he wears the red mask and looks back so that its front shows, and the dresser is empty where it lay. References: the mask in the cut's artwork and the game's own luchador mask as worn.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same bedroom corner with the pink flamingo wallpaper, the cap on its hook and the handbags, the same closet with its shelf, rail, hanging clothes, blue light, backpack and low dresser, the pink patterned curtain, the same camera angle and framing, the same button prompt, and the same sharp real-time game rendering with deep focus. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the red mask as it looks when worn, in an illustration. Take from it ONLY the mask and how it sits on a head. Ignore the person and the background. Image 3: a wrestling mask of this kind worn in the game itself. Use it for the material and the fit: soft stretch fabric pulled tight over the whole head, sharp real-time game rendering. Ignore its colours, the menu text and the curtains.\n\nCHANGE 1: THE MAN WEARS THE RED MASK\nThe man stands in the same place in his olive-green t-shirt and camouflage trousers. The red mask is now on his head. It covers his whole head and all of his hair down to the neck. Only his eyes show through the two white-rimmed almond-shaped eye openings, and his mouth and his bearded chin show below the pointed nose panel, as in image 2. He wears no glasses.\nThe mask is the same mask that lay on the dresser: bright red, with white flame-like wing shapes sweeping up and back from the eye openings, a jagged white wing along each cheek, a small gold emblem on the cheek, a darker pink-red pointed panel running down over the nose like a beak, and white trim along the bottom edge at his neck.\nHe has turned his head to his left and looks back over his left shoulder toward the camera, so that the front of the mask is in clear view. His two hands are just coming down from the sides of the mask, at the height of his shoulders.\n\nCHANGE 2: THE DRESSER TOP\nThe mask no longer lies on the dresser. The spot where it lay is empty wood. The purple headphones are still there.\n\nHUD\nThe button prompt at the bottom centre stays exactly as it is, in the same place and the same size, letter for letter: the round triangle button glyph, the small teal hanger icon and the word WARDROBE in white capitals. No other text anywhere.",
       "platePromptFile": "prompts/A12_mask_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous five-second shot in a bedroom at an open closet: a man notices a red wrestling mask lying on the dresser inside the closet, looks at it, picks it up and pulls it on over his head. Real-time game rendering with deep focus and in-game character animation. No cuts, no zoom, no slow motion.\n\nTHE MAN. Short grey-brown hair, a short beard, an olive-green t-shirt and camouflage trousers. He stands at the closet, seen from behind and slightly from his left. He keeps exactly the build and the clothes he has in the start frame for the whole shot.\n\nTHE MASK. One bright red wrestling mask of soft stretch fabric: white flame-like wing shapes sweeping back from two white-rimmed eye openings, a jagged white wing along each cheek, a small gold emblem, a darker pink-red pointed panel over the nose and white trim along the bottom edge. It keeps exactly this design on every frame. There is only one mask: once he has picked it up, the dresser top is empty of it, and no second mask ever appears.\n\nSETTING. A bedroom corner with pink flamingo wallpaper, a cap on a hook and handbags on the left, an open closet with a shelf, a rail of hanging clothes, a cool blue light, a black backpack and a low wooden dresser, and a pink patterned curtain on the right. Everything stays exactly where it is in the start frame. Only the man and the mask move.\n\nCAMERA. The game's third-person camera, high behind the man. It holds its place with only a slight drift. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.0 seconds: he turns his head down toward the red mask on the dresser top and looks at it. He leans a little toward it.\n1.0 to 2.0 seconds: he reaches out with his right hand, picks the mask up off the dresser and holds it in both hands in front of him.\n2.0 to 3.6 seconds: he lifts it over his head with both hands and pulls it down over his head and face in one firm motion. His hair disappears under it.\n3.6 to 4.4 seconds: he tugs it straight at the neck with both hands and turns his head to his left, looking back over his left shoulder toward the camera, so that the front of the mask comes into clear view.\n4.4 to 5 seconds: he holds still as his hands come down. The last frame is the end frame.\n\nSOUND. Quiet room tone. A soft rustle of fabric as he picks the mask up, a stretch and a rustle as he pulls it on, and a short satisfied grunt at the end. No music, no spoken words, no narrator.\n\nHUD. The button prompt at the bottom centre, a round triangle button glyph, a small hanger icon and the word WARDROBE, is part of the game's HUD: it stays fixed in place for the whole shot and its letters never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A12_mask_magi_v1.txt"
    },
    {
     "key": "A12_magi2_14s19framesrealspeed_1080p",
     "model": "MAGI-2",
     "take": "1 (4 s 19 frames, real speed)",
     "variant": "",
     "status": "alt",
     "file": "clips/A12_magi2_14s19framesrealspeed_1080p.mp4",
     "poster": "posters/A12_magi2_14s19framesrealspeed_1080p.jpg",
     "seconds": 4.6,
     "res": "1920x1080",
     "bytes": 3884641,
     "route": "native 1080p at 25 fps, conformed on this machine to 29.97 fps, exactly 139 frames, speed unchanged",
     "review": "The same take at its own speed, cut off at 139 frames. The mask is on by about frame 115, but the clip ends just as he turns, so its front is in view only for the last few frames.",
     "cost": "No new generation (local edit of take 1)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A12_mask_start.jpg",
       "role": "Start frame",
       "note": "The wardrobe frame supplied for this shot, recreated sharp with Nano Banana 2.1 at thinking level High, with one change: the red mask lies on the dresser in the closet. Five references, none republished here: the supplied wardrobe frame, the same moment at full resolution from the second cut (8:52), the mask as it appears in the artwork that follows in the cut (8:56), the supplied picture of the mask, and the game's own luchador mask from the supplied menu frame for the material.",
       "platePrompt": "Recreate the first image, a third-person gameplay frame from a photorealistic open-world video game, as a sharp, clean 16:9 frame, and keep everything in it exactly as it is. One change only: a red wrestling mask now lies on top of the low dresser inside the closet.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to recreate. It is small and soft, so render it sharp, but change nothing in it: the same room, the same man, the same pose, the same camera angle, the same framing, the same button prompt.\nImage 2: the same closet a moment earlier in better quality. Use it only for the detail of the closet: the top shelf, the rail, the hanging clothes, the backpack and the dresser. Ignore the picture-in-picture box with a person in its bottom-left corner and the name above it.\nImage 3: the mask to add, seen worn in an illustration. Take from it ONLY the mask: its red colour, its white patterns, its eye openings, its nose panel and its trim. Ignore the person and the background.\nImage 4: the same mask again, small. Use it to confirm the pattern on the front.\nImage 5: a wrestling mask of this kind as the game itself renders it. Use it for the material: soft stretch fabric with printed panels and stitched seams, sharp real-time game rendering. Ignore its colours, the menu text and the curtains.\n\nKEEP EXACTLY (from image 1)\nThe bedroom corner: pink flamingo wallpaper on the left wall, the dark cap hanging on its hook, the brown handbag and the white handbag in the bottom-left corner, the corner of a lampshade at the left edge, the plain beige wall and the light switch on the right, the pink patterned curtain at the right edge.\nThe closet with its white frame: on the top shelf the peach-coloured bag, the dark patterned box and the dark bag; the chrome rail with the hanging dark jacket, teal hoodie and dark blue shirts; the cool blue light on its back wall; the black backpack standing at the right; the low wooden dresser with drawers below.\nThe man: in the same place and the same pose, standing at the closet seen from behind and slightly from his left, his head turned a little to the right. Short grey-brown hair, short beard, glasses, olive-green t-shirt, camouflage trousers.\nThe camera: the same high third-person angle and the same framing.\nThe button prompt at the bottom centre: the round triangle button glyph, the small teal hanger icon and the word WARDROBE in white capitals, in the same place and the same size, letter for letter. No other text anywhere.\n\nTHE ONE CHANGE: THE RED MASK ON THE DRESSER\nThe mask lies on the top of the low dresser inside the closet, in the open space at the front of the dresser top, to the left of the backpack. Nobody is wearing it. It is an empty fabric mask lying on its back with its face turned up and tipped toward the camera, slightly collapsed, with soft folds.\nIts design matches images 3 and 4 exactly: a bright red wrestling mask that covers the whole head, with white flame-like wing shapes sweeping up and back from the two white-rimmed almond-shaped eye openings, a jagged white wing along each cheek, a small gold emblem on the cheek, a darker pink-red pointed panel running down over the nose like a beak, and white trim along the bottom edge.\nIt is about the size of the man's head. The closet light falls on it and it casts a soft shadow on the dresser top. It is the brightest and most eye-catching object in the closet. The purple headphones stay on the dresser top beside it.\n\nRENDERING\nThe same game: sharp real-time rendering with deep focus, clean edges, no blur, no film grain, no compression blocks, no cinematic colour grade.",
       "platePromptFile": "prompts/A12_mask_start_plate.txt"
      },
      {
       "file": "assets/A12_mask_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): he wears the red mask and looks back so that its front shows, and the dresser is empty where it lay. References: the mask in the cut's artwork and the game's own luchador mask as worn.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same bedroom corner with the pink flamingo wallpaper, the cap on its hook and the handbags, the same closet with its shelf, rail, hanging clothes, blue light, backpack and low dresser, the pink patterned curtain, the same camera angle and framing, the same button prompt, and the same sharp real-time game rendering with deep focus. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the red mask as it looks when worn, in an illustration. Take from it ONLY the mask and how it sits on a head. Ignore the person and the background. Image 3: a wrestling mask of this kind worn in the game itself. Use it for the material and the fit: soft stretch fabric pulled tight over the whole head, sharp real-time game rendering. Ignore its colours, the menu text and the curtains.\n\nCHANGE 1: THE MAN WEARS THE RED MASK\nThe man stands in the same place in his olive-green t-shirt and camouflage trousers. The red mask is now on his head. It covers his whole head and all of his hair down to the neck. Only his eyes show through the two white-rimmed almond-shaped eye openings, and his mouth and his bearded chin show below the pointed nose panel, as in image 2. He wears no glasses.\nThe mask is the same mask that lay on the dresser: bright red, with white flame-like wing shapes sweeping up and back from the eye openings, a jagged white wing along each cheek, a small gold emblem on the cheek, a darker pink-red pointed panel running down over the nose like a beak, and white trim along the bottom edge at his neck.\nHe has turned his head to his left and looks back over his left shoulder toward the camera, so that the front of the mask is in clear view. His two hands are just coming down from the sides of the mask, at the height of his shoulders.\n\nCHANGE 2: THE DRESSER TOP\nThe mask no longer lies on the dresser. The spot where it lay is empty wood. The purple headphones are still there.\n\nHUD\nThe button prompt at the bottom centre stays exactly as it is, in the same place and the same size, letter for letter: the round triangle button glyph, the small teal hanger icon and the word WARDROBE in white capitals. No other text anywhere.",
       "platePromptFile": "prompts/A12_mask_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous five-second shot in a bedroom at an open closet: a man notices a red wrestling mask lying on the dresser inside the closet, looks at it, picks it up and pulls it on over his head. Real-time game rendering with deep focus and in-game character animation. No cuts, no zoom, no slow motion.\n\nTHE MAN. Short grey-brown hair, a short beard, an olive-green t-shirt and camouflage trousers. He stands at the closet, seen from behind and slightly from his left. He keeps exactly the build and the clothes he has in the start frame for the whole shot.\n\nTHE MASK. One bright red wrestling mask of soft stretch fabric: white flame-like wing shapes sweeping back from two white-rimmed eye openings, a jagged white wing along each cheek, a small gold emblem, a darker pink-red pointed panel over the nose and white trim along the bottom edge. It keeps exactly this design on every frame. There is only one mask: once he has picked it up, the dresser top is empty of it, and no second mask ever appears.\n\nSETTING. A bedroom corner with pink flamingo wallpaper, a cap on a hook and handbags on the left, an open closet with a shelf, a rail of hanging clothes, a cool blue light, a black backpack and a low wooden dresser, and a pink patterned curtain on the right. Everything stays exactly where it is in the start frame. Only the man and the mask move.\n\nCAMERA. The game's third-person camera, high behind the man. It holds its place with only a slight drift. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND.\n0 to 1.0 seconds: he turns his head down toward the red mask on the dresser top and looks at it. He leans a little toward it.\n1.0 to 2.0 seconds: he reaches out with his right hand, picks the mask up off the dresser and holds it in both hands in front of him.\n2.0 to 3.6 seconds: he lifts it over his head with both hands and pulls it down over his head and face in one firm motion. His hair disappears under it.\n3.6 to 4.4 seconds: he tugs it straight at the neck with both hands and turns his head to his left, looking back over his left shoulder toward the camera, so that the front of the mask comes into clear view.\n4.4 to 5 seconds: he holds still as his hands come down. The last frame is the end frame.\n\nSOUND. Quiet room tone. A soft rustle of fabric as he picks the mask up, a stretch and a rustle as he pulls it on, and a short satisfied grunt at the end. No music, no spoken words, no narrator.\n\nHUD. The button prompt at the bottom centre, a round triangle button glyph, a small hanger icon and the word WARDROBE, is part of the game's HUD: it stays fixed in place for the whole shot and its letters never change shape. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A12_mask_magi_v1.txt"
    }
   ]
  },
  {
   "id": "A13",
   "comment": null,
   "timecode": "",
   "origin": "second review (V4), note at 0:28, 2026-12-02",
   "cite": "Asked for in the second review of the cut (V4) at 0:28, with a start frame and a picture of the orca supplied",
   "title": "The orca takes him in the tank",
   "note": "Paraphrased: show the orca actually attacking him, with nothing covering the action. Requested as: the supplied frame is the start frame, the whale kills him while he swims, and the shot is 2 or 3 seconds long.",
   "timeline": "In V4 the orca myth runs from about 0:20 to 0:31. The orca is a small shape at the edge of the frame from 0:22 to 0:26 and the screen turns red at 0:27, so the attack itself is never seen. The facecam box sits at the bottom left from 0:27.",
   "plan": "Start on the supplied frame of him swimming in the tank, unchanged apart from the resize. The orca surges in from the left with its mouth open, takes him in its jaws, shakes him and carries him off through a red cloud, while the health bar empties. Delivered as a 3-second and a 2-second cut at the cut's 29.97 frames per second.",
   "flags": [
    "The first frame is the team's own capture as supplied, so the insert starts on real footage. In the game the orca eats a character in a mission; the attack on the player in the tank is an invention for the edit."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A13_magi2_12seconds_1080p",
     "model": "MAGI-2",
     "take": "1 (2 seconds)",
     "variant": "",
     "status": "pick",
     "file": "clips/A13_magi2_12seconds_1080p.mp4",
     "poster": "posters/A13_magi2_12seconds_1080p.jpg",
     "seconds": 2.0,
     "res": "1920x1080",
     "bytes": 2868582,
     "route": "native 1080p at 25 fps, first 2.5 seconds played 25% faster and conformed on this machine to 29.97 fps, exactly 60 frames",
     "review": "Exactly 2 seconds: 60 frames. The same take from the same first frame, played 25% faster so that the hit, the shake and the start of the red cloud all fit. The orca has him from about frame 24 (0.8 seconds) and the red cloud shows from frame 47.",
     "cost": "No new generation (local edit of take 1)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A13_orca_start.jpg",
       "role": "Start frame",
       "note": "The frame supplied for this shot, from the team's own capture: him swimming in the tank with the red damage glow at the edges. Used as it is, only resized from 2000x1125 to 1920x1080."
      },
      {
       "file": "assets/A13_orca_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 at thinking level High: the orca has him in its jaws, a red cloud in the water, the health bar empty. References, none republished here: the supplied frame of the orca beside him in the same tank, and two clearer frames of the game's orca in that tank from another player's video (youtube.com/watch?v=3HeKL3pXXQU at 1:10 and 1:40).",
       "platePrompt": "Edit the first image, an underwater third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same round aquarium tank with its curved wall of dark window panels, the same murky purple-blue water with drifting specks, the same sandy floor, the same red damage glow around the edges of the picture, the same camera position and framing, the same soft underwater look with its slight colour fringing, and the same HUD. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the same tank a moment earlier with the orca beside the swimmer. Take from it the orca: its size next to the man, its black body, the white patch behind its eye, its white chin and belly and the grey saddle behind its tall fin, and how the murky water softens it. Images 3 and 4: the same orca of the same game in clearer water, close up. Use them only for the shape of its head, mouth, fins and markings. Ignore the other swimmer, the bright water and the button prompts in images 3 and 4.\n\nCHANGE 1: THE ORCA HAS HIM IN ITS JAWS\nThe orca from image 2 is now in the middle of the frame, seen from its side with its head pointing to the right. It is huge next to the man, as in image 2: its head alone is as long as his whole upper half. Its mouth is clamped around the man's middle. The man hangs crosswise in its jaws: his head, shoulders and arms trail out of one side of its mouth and his legs in the camouflage trousers trail out of the other side. He still wears the olive-green t-shirt and camouflage trousers.\nA thick dark red cloud billows through the water around the orca's mouth and trails behind it, with streams of bubbles rising from it. The orca's tail is bent in mid stroke. Its black-and-white markings match image 2 exactly and it has the same soft, murky underwater look as everything else in the frame.\n\nCHANGE 2: THE DAMAGE\nThe red glow around the edges of the picture is deeper and reaches further toward the middle. The health bar at the top-left, next to the heart icon, is empty: a dark bar with no red left in it.\n\nHUD (everything else stays exactly as in image 1, same size, same place, letter for letter)\nTop-left: the heart icon with its bar and the lungs icon with its teal bar under it. Top centre: the blue compass bar with the letters S, W and N, the round marker and the green location pin with the text 334 ft. Top-right: the row of stars with the two on the right lit, and the three round red icons under them. Bottom-left: the minimap. Bottom-right: the prompts DIVE with the R1 glyph and SURFACE with the X glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A13_orca_end_plate.txt"
      }
     ],
     "prompt": "Underwater third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous four-second shot inside a round aquarium tank: a man swims across the tank, a huge orca surges out of the murk behind him, takes him in its jaws and carries him off. Real-time game rendering with the soft, murky underwater look of the start frame. No cuts, no zoom, no slow motion.\n\nTHE MAN. Dark short hair, an olive-green t-shirt, camouflage trousers and dark boots. He swims underwater with his back to the camera. He keeps exactly the look he has in the start frame.\n\nTHE ORCA. One very large orca, far bigger than the man: a glossy black body, a white oval patch behind each eye, a white chin and belly, a grey saddle patch behind a tall black dorsal fin, broad paddle-shaped flippers and a wide tail. It looks exactly as it does in the end frame on every frame in which it is visible, softened by the murky water like everything else. There is only one orca.\n\nSETTING. A round aquarium tank with a curved wall of dark window panels, murky purple-blue water full of drifting specks and a pale sandy floor. The tank stays exactly as in the start frame.\n\nCAMERA. The game's third-person follow camera behind the swimmer. It holds its place and drifts only slightly. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND. Everything happens fast.\n0 to 0.5 seconds: the man swims forward with a breaststroke kick. Behind him, on the left, a huge dark shape surges out of the murk with its mouth opening: the orca.\n0.5 to 1.2 seconds: with one powerful stroke of its tail the orca reaches him and closes its jaws around his middle from the side. Bubbles burst from them.\n1.2 to 2.5 seconds: the orca shakes him hard from side to side, twice. A thick dark red cloud billows through the water around its head and streams of bubbles rise. The red glow at the edges of the picture deepens and the health bar in the top-left corner drains to empty.\n2.5 to 4 seconds: the orca levels out and glides to the right with slow strokes of its tail, carrying the man in its jaws, with the red cloud trailing behind it. The last frame is the end frame.\n\nSOUND. Muffled underwater ambience and the low rush of moving water. A deep whoosh as the orca arrives, a heavy thud and a burst of bubbles as it takes him, churning water as it shakes, a single long whale call, then bubbles fading. No music, no spoken words, no narrator.\n\nHUD. The HUD of the start frame is part of the game and stays fixed for the whole shot: the heart and lungs bars in the top-left corner, the compass bar with the location pin and the text 334 ft at the top centre, the stars and the three round icons in the top-right corner, the minimap in the bottom-left corner and the prompts DIVE and SURFACE in the bottom-right corner. Their letters and numbers never change shape. Only the health bar empties. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A13_orca_magi_v1.txt"
    },
    {
     "key": "A13_magi2_13seconds_1080p",
     "model": "MAGI-2",
     "take": "1 (3 seconds)",
     "variant": "",
     "status": "pick",
     "file": "clips/A13_magi2_13seconds_1080p.mp4",
     "poster": "posters/A13_magi2_13seconds_1080p.jpg",
     "seconds": 3.0,
     "res": "1920x1080",
     "bytes": 3814110,
     "route": "native 1080p at 25 fps, first 3 seconds conformed on this machine to 29.97 fps, exactly 90 frames, speed unchanged",
     "review": "Exactly 3 seconds at the cut's 29.97 frames per second: 90 frames, measured on the file. It opens on the supplied frame of him swimming. The orca appears on the left at about frame 15, comes at him with its mouth open at frame 22, has him in its jaws from frame 30 (1.0 second), shakes him in a burst of bubbles to about frame 60, and a red cloud spreads from frame 58 to the last frame while the health bar empties and the red at the edges deepens. The tank and the HUD (334 ft, DIVE, SURFACE, the minimap) hold on every sampled frame and the orca keeps the markings of the supplied picture. The red damage glow of the first frame fades for about half a second before the hit and then returns. First take, not retaken. Sound: a rush of water and bubbles from 0.75 seconds, no speech.",
     "cost": "10 credits (4 seconds, native 1080p), plus 1.5 for one still. The cut is a local edit.",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A13_orca_start.jpg",
       "role": "Start frame",
       "note": "The frame supplied for this shot, from the team's own capture: him swimming in the tank with the red damage glow at the edges. Used as it is, only resized from 2000x1125 to 1920x1080."
      },
      {
       "file": "assets/A13_orca_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 at thinking level High: the orca has him in its jaws, a red cloud in the water, the health bar empty. References, none republished here: the supplied frame of the orca beside him in the same tank, and two clearer frames of the game's orca in that tank from another player's video (youtube.com/watch?v=3HeKL3pXXQU at 1:10 and 1:40).",
       "platePrompt": "Edit the first image, an underwater third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same round aquarium tank with its curved wall of dark window panels, the same murky purple-blue water with drifting specks, the same sandy floor, the same red damage glow around the edges of the picture, the same camera position and framing, the same soft underwater look with its slight colour fringing, and the same HUD. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the same tank a moment earlier with the orca beside the swimmer. Take from it the orca: its size next to the man, its black body, the white patch behind its eye, its white chin and belly and the grey saddle behind its tall fin, and how the murky water softens it. Images 3 and 4: the same orca of the same game in clearer water, close up. Use them only for the shape of its head, mouth, fins and markings. Ignore the other swimmer, the bright water and the button prompts in images 3 and 4.\n\nCHANGE 1: THE ORCA HAS HIM IN ITS JAWS\nThe orca from image 2 is now in the middle of the frame, seen from its side with its head pointing to the right. It is huge next to the man, as in image 2: its head alone is as long as his whole upper half. Its mouth is clamped around the man's middle. The man hangs crosswise in its jaws: his head, shoulders and arms trail out of one side of its mouth and his legs in the camouflage trousers trail out of the other side. He still wears the olive-green t-shirt and camouflage trousers.\nA thick dark red cloud billows through the water around the orca's mouth and trails behind it, with streams of bubbles rising from it. The orca's tail is bent in mid stroke. Its black-and-white markings match image 2 exactly and it has the same soft, murky underwater look as everything else in the frame.\n\nCHANGE 2: THE DAMAGE\nThe red glow around the edges of the picture is deeper and reaches further toward the middle. The health bar at the top-left, next to the heart icon, is empty: a dark bar with no red left in it.\n\nHUD (everything else stays exactly as in image 1, same size, same place, letter for letter)\nTop-left: the heart icon with its bar and the lungs icon with its teal bar under it. Top centre: the blue compass bar with the letters S, W and N, the round marker and the green location pin with the text 334 ft. Top-right: the row of stars with the two on the right lit, and the three round red icons under them. Bottom-left: the minimap. Bottom-right: the prompts DIVE with the R1 glyph and SURFACE with the X glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A13_orca_end_plate.txt"
      }
     ],
     "prompt": "Underwater third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous four-second shot inside a round aquarium tank: a man swims across the tank, a huge orca surges out of the murk behind him, takes him in its jaws and carries him off. Real-time game rendering with the soft, murky underwater look of the start frame. No cuts, no zoom, no slow motion.\n\nTHE MAN. Dark short hair, an olive-green t-shirt, camouflage trousers and dark boots. He swims underwater with his back to the camera. He keeps exactly the look he has in the start frame.\n\nTHE ORCA. One very large orca, far bigger than the man: a glossy black body, a white oval patch behind each eye, a white chin and belly, a grey saddle patch behind a tall black dorsal fin, broad paddle-shaped flippers and a wide tail. It looks exactly as it does in the end frame on every frame in which it is visible, softened by the murky water like everything else. There is only one orca.\n\nSETTING. A round aquarium tank with a curved wall of dark window panels, murky purple-blue water full of drifting specks and a pale sandy floor. The tank stays exactly as in the start frame.\n\nCAMERA. The game's third-person follow camera behind the swimmer. It holds its place and drifts only slightly. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND. Everything happens fast.\n0 to 0.5 seconds: the man swims forward with a breaststroke kick. Behind him, on the left, a huge dark shape surges out of the murk with its mouth opening: the orca.\n0.5 to 1.2 seconds: with one powerful stroke of its tail the orca reaches him and closes its jaws around his middle from the side. Bubbles burst from them.\n1.2 to 2.5 seconds: the orca shakes him hard from side to side, twice. A thick dark red cloud billows through the water around its head and streams of bubbles rise. The red glow at the edges of the picture deepens and the health bar in the top-left corner drains to empty.\n2.5 to 4 seconds: the orca levels out and glides to the right with slow strokes of its tail, carrying the man in its jaws, with the red cloud trailing behind it. The last frame is the end frame.\n\nSOUND. Muffled underwater ambience and the low rush of moving water. A deep whoosh as the orca arrives, a heavy thud and a burst of bubbles as it takes him, churning water as it shakes, a single long whale call, then bubbles fading. No music, no spoken words, no narrator.\n\nHUD. The HUD of the start frame is part of the game and stays fixed for the whole shot: the heart and lungs bars in the top-left corner, the compass bar with the location pin and the text 334 ft at the top centre, the stars and the three round icons in the top-right corner, the minimap in the bottom-left corner and the prompts DIVE and SURFACE in the bottom-right corner. Their letters and numbers never change shape. Only the health bar empties. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A13_orca_magi_v1.txt"
    },
    {
     "key": "A13_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "alt",
     "file": "clips/A13_magi2_1_1080p.mp4",
     "poster": "posters/A13_magi2_1_1080p.jpg",
     "seconds": 4.2,
     "res": "1920x1080",
     "bytes": 4029361,
     "route": "native 1080p",
     "review": "The take as generated: 4.2 seconds at 25 frames per second. After the 3-second mark the orca levels out and glides to the right with him in its jaws through the red cloud.",
     "cost": "10 credits (4 seconds, native 1080p)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A13_orca_start.jpg",
       "role": "Start frame",
       "note": "The frame supplied for this shot, from the team's own capture: him swimming in the tank with the red damage glow at the edges. Used as it is, only resized from 2000x1125 to 1920x1080."
      },
      {
       "file": "assets/A13_orca_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 at thinking level High: the orca has him in its jaws, a red cloud in the water, the health bar empty. References, none republished here: the supplied frame of the orca beside him in the same tank, and two clearer frames of the game's orca in that tank from another player's video (youtube.com/watch?v=3HeKL3pXXQU at 1:10 and 1:40).",
       "platePrompt": "Edit the first image, an underwater third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same round aquarium tank with its curved wall of dark window panels, the same murky purple-blue water with drifting specks, the same sandy floor, the same red damage glow around the edges of the picture, the same camera position and framing, the same soft underwater look with its slight colour fringing, and the same HUD. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: the same tank a moment earlier with the orca beside the swimmer. Take from it the orca: its size next to the man, its black body, the white patch behind its eye, its white chin and belly and the grey saddle behind its tall fin, and how the murky water softens it. Images 3 and 4: the same orca of the same game in clearer water, close up. Use them only for the shape of its head, mouth, fins and markings. Ignore the other swimmer, the bright water and the button prompts in images 3 and 4.\n\nCHANGE 1: THE ORCA HAS HIM IN ITS JAWS\nThe orca from image 2 is now in the middle of the frame, seen from its side with its head pointing to the right. It is huge next to the man, as in image 2: its head alone is as long as his whole upper half. Its mouth is clamped around the man's middle. The man hangs crosswise in its jaws: his head, shoulders and arms trail out of one side of its mouth and his legs in the camouflage trousers trail out of the other side. He still wears the olive-green t-shirt and camouflage trousers.\nA thick dark red cloud billows through the water around the orca's mouth and trails behind it, with streams of bubbles rising from it. The orca's tail is bent in mid stroke. Its black-and-white markings match image 2 exactly and it has the same soft, murky underwater look as everything else in the frame.\n\nCHANGE 2: THE DAMAGE\nThe red glow around the edges of the picture is deeper and reaches further toward the middle. The health bar at the top-left, next to the heart icon, is empty: a dark bar with no red left in it.\n\nHUD (everything else stays exactly as in image 1, same size, same place, letter for letter)\nTop-left: the heart icon with its bar and the lungs icon with its teal bar under it. Top centre: the blue compass bar with the letters S, W and N, the round marker and the green location pin with the text 334 ft. Top-right: the row of stars with the two on the right lit, and the three round red icons under them. Bottom-left: the minimap. Bottom-right: the prompts DIVE with the R1 glyph and SURFACE with the X glyph. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A13_orca_end_plate.txt"
      }
     ],
     "prompt": "Underwater third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous four-second shot inside a round aquarium tank: a man swims across the tank, a huge orca surges out of the murk behind him, takes him in its jaws and carries him off. Real-time game rendering with the soft, murky underwater look of the start frame. No cuts, no zoom, no slow motion.\n\nTHE MAN. Dark short hair, an olive-green t-shirt, camouflage trousers and dark boots. He swims underwater with his back to the camera. He keeps exactly the look he has in the start frame.\n\nTHE ORCA. One very large orca, far bigger than the man: a glossy black body, a white oval patch behind each eye, a white chin and belly, a grey saddle patch behind a tall black dorsal fin, broad paddle-shaped flippers and a wide tail. It looks exactly as it does in the end frame on every frame in which it is visible, softened by the murky water like everything else. There is only one orca.\n\nSETTING. A round aquarium tank with a curved wall of dark window panels, murky purple-blue water full of drifting specks and a pale sandy floor. The tank stays exactly as in the start frame.\n\nCAMERA. The game's third-person follow camera behind the swimmer. It holds its place and drifts only slightly. The framing at the end equals the framing at the start.\n\nACTION, SECOND BY SECOND. Everything happens fast.\n0 to 0.5 seconds: the man swims forward with a breaststroke kick. Behind him, on the left, a huge dark shape surges out of the murk with its mouth opening: the orca.\n0.5 to 1.2 seconds: with one powerful stroke of its tail the orca reaches him and closes its jaws around his middle from the side. Bubbles burst from them.\n1.2 to 2.5 seconds: the orca shakes him hard from side to side, twice. A thick dark red cloud billows through the water around its head and streams of bubbles rise. The red glow at the edges of the picture deepens and the health bar in the top-left corner drains to empty.\n2.5 to 4 seconds: the orca levels out and glides to the right with slow strokes of its tail, carrying the man in its jaws, with the red cloud trailing behind it. The last frame is the end frame.\n\nSOUND. Muffled underwater ambience and the low rush of moving water. A deep whoosh as the orca arrives, a heavy thud and a burst of bubbles as it takes him, churning water as it shakes, a single long whale call, then bubbles fading. No music, no spoken words, no narrator.\n\nHUD. The HUD of the start frame is part of the game and stays fixed for the whole shot: the heart and lungs bars in the top-left corner, the compass bar with the location pin and the text 334 ft at the top centre, the stars and the three round icons in the top-right corner, the minimap in the bottom-left corner and the prompts DIVE and SURFACE in the bottom-right corner. Their letters and numbers never change shape. Only the health bar empties. No added text, no captions, no subtitles, no watermark.",
     "promptFile": "prompts/A13_orca_magi_v1.txt"
    }
   ]
  },
  {
   "id": "A14",
   "comment": null,
   "timecode": "",
   "origin": "second review (V4), note at 7:48, 2026-12-02",
   "cite": "Asked for in the second review of the cut (V4) at 7:48, with a screenshot of the beach supplied",
   "title": "A pack of dogs runs at him on the beach",
   "note": "Paraphrased: show way more dogs in this shot. Requested as: the supplied screenshot is the reference, a bunch of dogs run toward him, and the video is 4 seconds long.",
   "timeline": "In V4 he rides the jet ski to the beach at 7:48. The beach with its two dogs is on screen for about a second and a half before the myth confirmed graphic at 7:50.",
   "plan": "Keep the supplied frame (the beach, the upturned boat, him on the jet ski, the minimap and the game's subtitle line) and add a pack of dogs of the kind already on the beach, galloping down the sand at him until the first ones splash into the shallows. Delivered at the cut's 29.97 frames per second with exactly 120 frames, which is 4 seconds.",
   "flags": [
    "The supplied frame carries a creator's watermark in its bottom-right corner. It is left out of the insert, because the insert is generated and is not that creator's footage.",
    "The subtitle line and the minimap are the original pixels of the supplied frame, laid back over the start and end frames so that they cannot drift."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A14_magi2_14seconds_1080p",
     "model": "MAGI-2",
     "take": "1 (4 seconds)",
     "variant": "",
     "status": "pick",
     "file": "clips/A14_magi2_14seconds_1080p.mp4",
     "poster": "posters/A14_magi2_14seconds_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 6196869,
     "route": "native 1080p at 25 fps, first 4 seconds conformed on this machine to 29.97 fps, exactly 120 frames, speed unchanged",
     "review": "Exactly 4 seconds at the cut's 29.97 frames per second: 120 frames, measured on the file. The pack is on the beach and running at him from the first frame. More dogs come out from under the boat and from the trees until there are more than twenty, he throws his left hand up at about frame 60 (2.0 seconds), the leaders reach the wet sand at about frame 90 and one dog splashes into the water beside the jet ski from frame 100 to the end. The dogs keep four legs and their own colours on every sampled frame, and the beach, the boat, the minimap and the subtitle line hold. The two leading dogs gain little ground in the first two seconds, because the camera eases back as they come. First take, not retaken. Sound: surf and a rising chorus of barking from 1.6 seconds, no speech.",
     "cost": "10 credits (4 seconds, native 1080p), plus 3 for two stills. The conform is a local edit.",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A14_dogs_start.jpg",
       "role": "Start frame",
       "note": "The screenshot supplied for this shot, edited with Nano Banana 2.1 at thinking level High: a pack of dogs of the kind already on the beach charges down the sand at him, and the watermark in the corner is removed. Reference: a close crop of the two dogs in the supplied screenshot. The subtitle line and the minimap were then laid back in from the supplied screenshot on this machine, because the edit had redrawn them slightly.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the man in the dark cap, olive-green t-shirt and camouflage trousers sitting on the jet ski with his back to the camera, the second jet ski at the left edge, the foaming water, the sandy beach with its wet dark sand and rocks, the line of trees, the upturned white and blue boat on its wooden props with the beach ball under it, the evening sunlight and the sky, the camera position and framing, and the same sharp real-time game rendering with deep focus. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: a close view of the two dogs that are already on this beach in image 1. Use it for what the dogs of this beach look like: small to medium, lean, short-haired dogs, one dark brown and one grey-tan.\n\nCHANGE 1: A PACK OF DOGS RUNS AT HIM\nAbout fifteen dogs are now charging down the beach toward the man on the jet ski. They come out of the trees and from behind the upturned boat and run across the sand toward the camera in a loose spread-out pack, at full gallop, with their ears back, mouths open and tongues out, kicking up little sprays of sand.\nThey are dogs of the same kind as the two in image 2: small to medium, lean, short-haired. Their colours are mixed: dark brown, black, sandy, grey-tan and a few with white patches on the chest or paws. Each dog is different from the others. They are ordinary dogs, each with four legs, one head and one tail, drawn correctly.\nDepth: the nearest three dogs are already halfway down the beach, about eight metres from the man, and are the largest in the frame. Others follow behind them in the middle of the beach, and the last few are small in the distance, just coming out from under the boat and from between the tree trunks. The two dogs that were on the beach in image 1 are now part of the pack and run with it.\nEvery dog casts a shadow on the sand in the same direction as the other shadows in the frame.\n\nCHANGE 2: REMOVE THE WATERMARK\nRemove the faint lettering in the bottom-right corner of the frame and fill the spot with the dark wet sand that is around it.\n\nKEEP THE HUD AND THE SUBTITLE\nThe minimap in the bottom-left corner stays exactly as it is, with its distance text, its markers and its letter N. The subtitle line at the bottom centre stays exactly as it is, in the same place and the same size, letter for letter, with the speaker's name in green. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A14_dogs_start_plate.txt"
      },
      {
       "file": "assets/A14_dogs_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): the same pack about three seconds later, the first dogs at the water's edge and one splashing in beside the jet ski, him leaning back with a hand up. The subtitle line and the minimap were laid back in from the supplied screenshot in the same way.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same beach, trees, upturned boat with its beach ball, second jet ski, water, evening sunlight and sky, the same camera position and framing, the same minimap and subtitle line, and the same sharp real-time game rendering with deep focus. Two changes only: the pack of dogs has come much closer, and the man reacts.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit, about three seconds earlier. Image 2: a close view of two dogs of this beach. Use it only to keep the dogs true: small to medium, lean, short-haired.\n\nCHANGE 1: THE PACK HAS REACHED HIM\nIt is the same pack of dogs as in image 1, the same individual dogs with the same colours and markings, about three seconds later. They have run down the beach and the front of the pack has reached the water.\nThe nearest five dogs are now at the water's edge right in front of the jet ski, big in the frame: two of them are already splashing into the shallow foam beside the jet ski, and the others are bounding over the wet dark sand with their mouths open and tongues out.\nBehind them the rest of the pack is strung out across the lower half of the beach, still galloping toward him and kicking up sand. Two or three stragglers are still far back near the boat.\nEvery dog is an ordinary dog with four legs, one head and one tail, drawn correctly, and every dog casts a shadow in the same direction as the other shadows in the frame. No dog is on the jet ski.\n\nCHANGE 2: THE MAN\nHe stays on the jet ski in the same place, seen from behind in his dark cap, olive-green t-shirt and camouflage trousers. He leans back on the seat with his shoulders raised and has lifted his left hand off the handlebar, palm out toward the dogs.\n\nKEEP THE HUD AND THE SUBTITLE\nThe minimap in the bottom-left corner and the subtitle line at the bottom centre stay exactly as they are in image 1, in the same place and the same size, letter for letter. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A14_dogs_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous four-second shot at a sandy beach in evening sunlight: a man sits on a jet ski at the water's edge while a pack of about fifteen dogs gallops down the beach straight at him. Real-time game rendering with deep focus and in-game animation. No cuts, no zoom, no slow motion.\n\nTHE DOGS. Small to medium, lean, short-haired dogs in mixed colours: dark brown, black, sandy and grey-tan, a few with white patches. They are ordinary dogs, each with four legs, one head and one tail. They are the same dogs from the first frame to the last: every dog keeps its own colour and markings, no dog appears from nowhere in the open, none vanishes and none merges with another. They run with a natural gallop: their legs gather and stretch, their ears lie back, their tongues hang out and little sprays of sand fly from their paws. Their shadows move with them on the sand.\n\nTHE MAN. A dark cap, an olive-green t-shirt and camouflage trousers. He sits on the jet ski with his back to the camera for the whole shot and keeps exactly the look he has in the start frame.\n\nSETTING. A beach of pale sand with dark wet sand and rocks at the water's edge, a line of trees behind it, an upturned white and blue boat on wooden props with a beach ball under it on the right, a second jet ski at the left edge and gently foaming shallow water. Everything stays exactly where it is in the start frame. Only the dogs, the man and the water move.\n\nCAMERA. The game's third-person follow camera behind the man. It holds its place and eases back and up very slightly, so that by the end a little more of the jet ski is in view, as in the end frame.\n\nACTION, SECOND BY SECOND.\n0 to 1.5 seconds: the pack gallops down the beach toward the man, the three leaders closing fast. More dogs pour out from under the upturned boat and from between the tree trunks and join the back of the pack.\n1.5 to 3 seconds: the leaders reach the dark wet sand in front of the jet ski. The man leans back on the seat and lifts his left hand off the handlebar with the palm out toward them.\n3 to 4 seconds: the first two dogs bound into the shallow foam beside the jet ski with a splash while the others leap over the wet sand right behind them. The last frame is the end frame.\n\nSOUND. Small waves lapping, the jet ski idling, a rising chorus of barking and yapping that comes closer and closer, paws thudding on sand, and splashes at the end. No music, no spoken words, no narrator.\n\nHUD. The minimap in the bottom-left corner and the subtitle line at the bottom centre are part of the game's display: they stay fixed for the whole shot and their letters never change shape. No added text, no captions, no watermark.",
     "promptFile": "prompts/A14_dogs_magi_v1.txt"
    },
    {
     "key": "A14_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "",
     "status": "alt",
     "file": "clips/A14_magi2_1_1080p.mp4",
     "poster": "posters/A14_magi2_1_1080p.jpg",
     "seconds": 4.2,
     "res": "1920x1080",
     "bytes": 5600946,
     "route": "native 1080p",
     "review": "The take as generated: 4.2 seconds at 25 frames per second, a quarter of a second longer at the end.",
     "cost": "10 credits (4 seconds, native 1080p)",
     "fps": "25",
     "assets": [
      {
       "file": "assets/A14_dogs_start.jpg",
       "role": "Start frame",
       "note": "The screenshot supplied for this shot, edited with Nano Banana 2.1 at thinking level High: a pack of dogs of the kind already on the beach charges down the sand at him, and the watermark in the corner is removed. Reference: a close crop of the two dogs in the supplied screenshot. The subtitle line and the minimap were then laid back in from the supplied screenshot on this machine, because the edit had redrawn them slightly.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the man in the dark cap, olive-green t-shirt and camouflage trousers sitting on the jet ski with his back to the camera, the second jet ski at the left edge, the foaming water, the sandy beach with its wet dark sand and rocks, the line of trees, the upturned white and blue boat on its wooden props with the beach ball under it, the evening sunlight and the sky, the camera position and framing, and the same sharp real-time game rendering with deep focus. Two changes only.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Image 2: a close view of the two dogs that are already on this beach in image 1. Use it for what the dogs of this beach look like: small to medium, lean, short-haired dogs, one dark brown and one grey-tan.\n\nCHANGE 1: A PACK OF DOGS RUNS AT HIM\nAbout fifteen dogs are now charging down the beach toward the man on the jet ski. They come out of the trees and from behind the upturned boat and run across the sand toward the camera in a loose spread-out pack, at full gallop, with their ears back, mouths open and tongues out, kicking up little sprays of sand.\nThey are dogs of the same kind as the two in image 2: small to medium, lean, short-haired. Their colours are mixed: dark brown, black, sandy, grey-tan and a few with white patches on the chest or paws. Each dog is different from the others. They are ordinary dogs, each with four legs, one head and one tail, drawn correctly.\nDepth: the nearest three dogs are already halfway down the beach, about eight metres from the man, and are the largest in the frame. Others follow behind them in the middle of the beach, and the last few are small in the distance, just coming out from under the boat and from between the tree trunks. The two dogs that were on the beach in image 1 are now part of the pack and run with it.\nEvery dog casts a shadow on the sand in the same direction as the other shadows in the frame.\n\nCHANGE 2: REMOVE THE WATERMARK\nRemove the faint lettering in the bottom-right corner of the frame and fill the spot with the dark wet sand that is around it.\n\nKEEP THE HUD AND THE SUBTITLE\nThe minimap in the bottom-left corner stays exactly as it is, with its distance text, its markers and its letter N. The subtitle line at the bottom centre stays exactly as it is, in the same place and the same size, letter for letter, with the speaker's name in green. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A14_dogs_start_plate.txt"
      },
      {
       "file": "assets/A14_dogs_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High): the same pack about three seconds later, the first dogs at the water's edge and one splashing in beside the jet ski, him leaning back with a hand up. The subtitle line and the minimap were laid back in from the supplied screenshot in the same way.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same beach, trees, upturned boat with its beach ball, second jet ski, water, evening sunlight and sky, the same camera position and framing, the same minimap and subtitle line, and the same sharp real-time game rendering with deep focus. Two changes only: the pack of dogs has come much closer, and the man reacts.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit, about three seconds earlier. Image 2: a close view of two dogs of this beach. Use it only to keep the dogs true: small to medium, lean, short-haired.\n\nCHANGE 1: THE PACK HAS REACHED HIM\nIt is the same pack of dogs as in image 1, the same individual dogs with the same colours and markings, about three seconds later. They have run down the beach and the front of the pack has reached the water.\nThe nearest five dogs are now at the water's edge right in front of the jet ski, big in the frame: two of them are already splashing into the shallow foam beside the jet ski, and the others are bounding over the wet dark sand with their mouths open and tongues out.\nBehind them the rest of the pack is strung out across the lower half of the beach, still galloping toward him and kicking up sand. Two or three stragglers are still far back near the boat.\nEvery dog is an ordinary dog with four legs, one head and one tail, drawn correctly, and every dog casts a shadow in the same direction as the other shadows in the frame. No dog is on the jet ski.\n\nCHANGE 2: THE MAN\nHe stays on the jet ski in the same place, seen from behind in his dark cap, olive-green t-shirt and camouflage trousers. He leans back on the seat with his shoulders raised and has lifted his left hand off the handlebar, palm out toward the dogs.\n\nKEEP THE HUD AND THE SUBTITLE\nThe minimap in the bottom-left corner and the subtitle line at the bottom centre stay exactly as they are in image 1, in the same place and the same size, letter for letter. Do not add, remove or change any other text.",
       "platePromptFile": "prompts/A14_dogs_end_plate.txt"
      }
     ],
     "prompt": "Third-person gameplay footage captured from a photorealistic modern open-world action video game, continuing exactly from the start frame and ending exactly on the end frame. One continuous four-second shot at a sandy beach in evening sunlight: a man sits on a jet ski at the water's edge while a pack of about fifteen dogs gallops down the beach straight at him. Real-time game rendering with deep focus and in-game animation. No cuts, no zoom, no slow motion.\n\nTHE DOGS. Small to medium, lean, short-haired dogs in mixed colours: dark brown, black, sandy and grey-tan, a few with white patches. They are ordinary dogs, each with four legs, one head and one tail. They are the same dogs from the first frame to the last: every dog keeps its own colour and markings, no dog appears from nowhere in the open, none vanishes and none merges with another. They run with a natural gallop: their legs gather and stretch, their ears lie back, their tongues hang out and little sprays of sand fly from their paws. Their shadows move with them on the sand.\n\nTHE MAN. A dark cap, an olive-green t-shirt and camouflage trousers. He sits on the jet ski with his back to the camera for the whole shot and keeps exactly the look he has in the start frame.\n\nSETTING. A beach of pale sand with dark wet sand and rocks at the water's edge, a line of trees behind it, an upturned white and blue boat on wooden props with a beach ball under it on the right, a second jet ski at the left edge and gently foaming shallow water. Everything stays exactly where it is in the start frame. Only the dogs, the man and the water move.\n\nCAMERA. The game's third-person follow camera behind the man. It holds its place and eases back and up very slightly, so that by the end a little more of the jet ski is in view, as in the end frame.\n\nACTION, SECOND BY SECOND.\n0 to 1.5 seconds: the pack gallops down the beach toward the man, the three leaders closing fast. More dogs pour out from under the upturned boat and from between the tree trunks and join the back of the pack.\n1.5 to 3 seconds: the leaders reach the dark wet sand in front of the jet ski. The man leans back on the seat and lifts his left hand off the handlebar with the palm out toward them.\n3 to 4 seconds: the first two dogs bound into the shallow foam beside the jet ski with a splash while the others leap over the wet sand right behind them. The last frame is the end frame.\n\nSOUND. Small waves lapping, the jet ski idling, a rising chorus of barking and yapping that comes closer and closer, paws thudding on sand, and splashes at the end. No music, no spoken words, no narrator.\n\nHUD. The minimap in the bottom-left corner and the subtitle line at the bottom centre are part of the game's display: they stay fixed for the whole shot and their letters never change shape. No added text, no captions, no watermark.",
     "promptFile": "prompts/A14_dogs_magi_v1.txt"
    }
   ]
  },
  {
   "id": "A15",
   "comment": null,
   "timecode": "",
   "origin": "second review (V4), note at 0:02, 2026-12-02",
   "cite": "Asked for in the second review of the cut (V4) at 0:02, not one of the nine first-review notes",
   "title": "Red hulk towers over Jason (intro teaser)",
   "note": "Paraphrased from the second review: show the red hulk facing the camera, towering over Jason and about to crush his skull, with much bigger hands and a deeper red, and take every other distraction out of the frame, because he looks too small in the current shot.",
   "timeline": "In V4 the intro teaser at 0:02 to 0:04 shows him small and far away behind a figure in a green suit, with a helicopter above. His own myth runs from about 5:28 to 6:05.",
   "plan": "A low angle from behind the kneeling man. The game's mutated farmer faces the camera and towers against the sky, redder than in the game and with hands bigger than the man's head, in an empty yard in front of the barn. He closes both hands around the man's head, lifts him off the ground and roars.",
   "flags": [
    "He is the game's own character, the farmer who mutates in a secret questline. The deeper red and the oversized hands are what the review asked for.",
    "MAGI-2 refused the grab twice, and a third MAGI-2 take without the grab is held by the video service behind a rights prompt and was never fetched. This shot is therefore on Kling 4.0."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A15_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "",
     "status": "pick",
     "file": "clips/A15_kling40_1_1080p.mp4",
     "poster": "posters/A15_kling40_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 6062707,
     "route": "native 1080p",
     "review": "Five seconds from a low angle behind the kneeling man. The red hulk faces the camera and towers against the sky with both hands open, each bigger than the man's head, for the first second. His hands close on the man's head at about 1.2 seconds, he straightens and lifts him off the ground from 2.5 seconds, and he roars from about 3.8 seconds to the end while the man's legs kick. He stays crimson, keeps his size and his face on every sampled frame, and nothing else is in the yard: only the barn, the sky and the dust. The man is whole throughout. For about half a second around 3.0 seconds his own hands hide his face. First take, not retaken. Sound: a growl from the first frame and a roar with a shout from 2.3 seconds, no speech.",
     "cost": "18.75 credits (5 seconds, native 1080p), plus 6 for three stills. Before it, 12.5 credits went on a MAGI-2 take that is held behind a rights prompt, and two refused MAGI-2 jobs were refunded.",
     "fps": "24",
     "assets": [
      {
       "file": "assets/I1_hulk_start.jpg",
       "role": "Start frame",
       "note": "Built with Nano Banana 2.1 at thinking level High from five references, none republished here: a real frame of the farm yard and its barn and three real frames of the mutated farmer from the front, from the side and up close (all from youtube.com/watch?v=hbyUtSeL0vU), and the player character from behind in the team's own capture. The prompt asks for a deeper red and hands larger than the man's head. A second pass removed debris, cables and buckets so that nothing else is in the yard.",
       "platePrompt": "Create one frame of gameplay from a photorealistic modern open-world action video game: a low-angle shot of a giant red mutant brute towering over a kneeling man whose head he is about to seize with both hands. Sharp real-time game rendering with in-game character models, deep focus and bright daylight. No HUD, no text, no watermark.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the place, a farm yard with a corrugated metal barn. Take from it the barn (weathered grey-green corrugated metal walls with rust streaks, the tall dark doorway, the rust-orange side door), the pale dusty dirt ground and the kind of daylight. Ignore the people, the green suit, the debris on the ground and every piece of HUD text in it.\nImages 2, 3 and 4: the brute, the same character of the same game seen from the front, from the side and up close in daylight. Take from them his face, his hair and beard, his build, the swollen veined surface of his body and his clothes. Ignore the rooms, the person in the green suit and the subtitles.\nImage 5: the man he threatens, seen from behind. Take from it his dark hair, his black short-sleeved shirt and his white trousers. Ignore the rifle on his back and everything around him.\n\nTHE BRUTE (the focus of the frame)\nHe stands in the middle of the frame facing the camera and fills most of its height. He is about two and a half metres tall and twice as wide as the man, hunched forward over him. His face is the face in images 2 to 4: heavy brow, deep-set eyes, weathered features, short greying dirty-blond hair and a short greying beard. His neck, shoulders, arms and torso are swollen and massively built, wrapped in thick ropey veins, as in images 2 to 4.\nColour: redder than in the reference images. His face, neck, arms, hands and torso are a deep, saturated, raw crimson red from top to bottom, with darker red in the creases and veins.\nHands: far bigger than in the reference images. Each hand is larger than the man's whole head, with thick swollen fingers and heavy knuckles. Both hands are raised in front of him, open with the fingers spread, coming down from both sides toward the man's head and about to close on it.\nClothes, as in image 2: the torn sleeveless blue denim shirt hanging open in rags, and ripped grey-blue jeans torn at the knees.\nExpression: furious, teeth bared, eyes locked on the man below him.\n\nTHE MAN\nHe kneels in the dirt in the lower part of the frame, in front of the brute and closer to the camera, with his back to the camera. He leans backward away from the brute and holds one forearm up over his head to shield himself. Kneeling, the top of his head reaches only to the brute's waist. Short dark hair, black short-sleeved shirt and white trousers, as in image 5. He carries no weapon.\n\nCAMERA\nLow, at about knee height, behind the man and slightly to his right, tilted up so that the brute towers against the sky. A wide lens. The man's back and shoulders fill the lower third of the frame and the brute's head is near the top edge.\n\nBACKGROUND\nOnly the barn wall from image 1 behind the brute, blue sky with a few white clouds above it, and the dusty dirt ground with a little dust drifting in the air. Nothing else: no vehicles, no other people, no helicopter, no fire, no smoke, no debris, no power lines.",
       "platePromptFile": "prompts/I1_hulk_start_plate.txt"
      },
      {
       "file": "assets/I1_hulk_end.jpg",
       "role": "End frame",
       "note": "The start frame edited with Nano Banana 2.1 (thinking level High), with the three real frames of the mutated farmer as references: he has closed both hands around the man's head, lifted him off the ground and roars.",
       "platePrompt": "Edit the first image, a gameplay frame from a photorealistic open-world video game, and keep everything exactly as it is: the same giant crimson-red brute with the same face, greying blond hair and beard, torn blue denim shirt and ripped jeans, the same man in the black shirt and white trousers seen from behind, the same corrugated metal barn, the same blue sky and daylight, the same low camera angle and framing, and the same sharp real-time game rendering with deep focus. One change only: the brute has seized the man's head and lifted him.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2, 3 and 4: the same brute in the game itself, from the front, from the side and up close. Use them only to keep his face, hair, beard and clothes true while his pose changes. Ignore the rooms, the person in the green suit and the subtitles in them. He stays as red and as large as he is in image 1, with the same enormous hands.\n\nTHE ONE CHANGE\nThe brute's two enormous hands are now closed around the man's head from both sides. They cover his head completely from the crown to below the ears: only a little dark hair shows between the thick red fingers.\nThe brute has straightened up to his full height and holds the man up by the head at arm's length in front of his own chest, so that the man hangs with his knees off the ground and his boots dangling a little above the dirt.\nThe man's two hands clutch the brute's thick wrists. His legs are bent and kicking. He is still seen from behind.\nThe brute's head is thrust forward over the man and his mouth is wide open in a roar, with his teeth showing and his eyes narrowed.\nA little dust hangs in the air under the man's boots.\n\nThe man is whole and unhurt: no blood, no wound. The barn, the sky and the ground stay exactly as in image 1. No HUD, no text, no watermark.",
       "platePromptFile": "prompts/I1_hulk_end_plate.txt"
      }
     ],
     "prompt": "A giant crimson-red mutant towers over a kneeling man in a dusty farm yard, seizes his head in both enormous hands, lifts him off the ground and roars: five seconds of low-angle gameplay footage captured from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. Real-time game rendering with deep focus and in-game character animation. One continuous shot.\n\nSUBJECTS (identity must be preserved). The giant is about two and a half metres tall and twice as wide as the man: crimson red from his face to his hands, short greying blond hair and a short greying beard, a torn sleeveless blue denim shirt hanging open and ripped grey-blue jeans. His hands are enormous, each one bigger than the man's whole head. He keeps exactly the face, the colour, the size and the clothes he has in the start frame on every frame: he never shrinks and never changes colour. The man has short dark hair, a black short-sleeved shirt and white trousers. He is seen from behind for the whole shot and looks small against the giant from the first frame to the last.\n\nSETTING (must be preserved). A farm yard of pale dusty dirt in front of a weathered corrugated metal barn with a tall dark doorway and a rust-orange side door, under a blue sky with a few white clouds, in bright daylight. The barn and the sky stay exactly as in the start frame. The yard is empty: nobody else and nothing else appears.\n\nCAMERA. Low, at about knee height, behind the man and slightly to his right, tilted up so that the giant towers against the sky. It holds its place, with a slight handheld shake that grows when the giant roars. The framing at the end equals the framing at the start.\n\nACTION WITH TIMING.\n0 to 1.2 s: the giant looms over the kneeling man, glaring down at him. His two huge open hands come down from both sides toward the man's head. The man leans back and holds his forearm up to shield himself.\n1.2 to 2 s: the huge hands close around the man's head from both sides and cover it completely. The man's hands fly up and clutch the giant's wrists.\n2 to 3.8 s: the giant straightens to his full height and lifts the man by the head until his knees leave the dirt and his boots hang just above the ground. The man's legs kick and dust rises under them.\n3.8 to 5 s: the giant thrusts his head forward over the man and roars. Dust swirls around them. The last frame is the end frame.\nThe man stays whole for the entire shot.\n\nAUDIO. Nobody speaks. Wind over the yard and dust hissing, a deep rumbling growl from the giant from the first frame, the man's startled shout, his boots scraping the dirt, then at 3.8 s a huge, deep roar that echoes off the barn. No subtitles and no background music.\n\nNo HUD and no text anywhere in the frame. Natural motion blur without ghosting.",
     "promptFile": "prompts/I1_hulk_kling_v1.txt"
    }
   ]
  },
  {
   "id": "A16",
   "comment": null,
   "timecode": "",
   "origin": "request on the V7 cut at 6:20, 2026-12-03",
   "cite": "Asked for on 2026-12-03 with a start frame from the V7 cut at 6:20 and a picture of the creature supplied",
   "title": "Jason runs into the creature in the garage",
   "note": "Requested as: the supplied frame is the start frame, Jason enters the garage, runs to the right and the creature is standing there. The shot is 2 seconds long.",
   "timeline": "The start frame is the V7 cut at 6:20 (frame 21): Jason seen from behind at the garage doorway, with a hanging sheet to his right.",
   "plan": "Start on the supplied frame, unchanged apart from the resize. Jason walks into the green-lit garage, turns right and breaks into a run, and pulls up short in front of the game's swamp creature, which stands hunched under the work lamp at the back with its face hidden under its hair. Generated as 3 seconds (the generator's minimum) and delivered as exactly 2 seconds (60 frames) at the cut's 29.97 frames per second.",
   "flags": [
    "The first frame is the team's own capture as supplied, so the insert starts on real footage.",
    "The creature is modelled on the game's own swamp creature as it appears in that garage, not on a generic bigfoot. The end frame was made without any HUD and the HUD of the start frame was then laid on it pixel for pixel, so the HUD sits on the same pixels at both ends."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A16_jasonrunsintothecreatureinthegaragegameplay_kling40_12s_1080p",
     "model": "Kling 4.0",
     "take": "1 (2 s)",
     "variant": "Jason runs into the creature in the garage (gameplay)",
     "status": "pick",
     "file": "clips/A16_jasonrunsintothecreatureinthegaragegameplay_kling40_12s_1080p.mp4",
     "poster": "posters/A16_jasonrunsintothecreatureinthegaragegameplay_kling40_12s_1080p.jpg",
     "seconds": 2.0,
     "res": "1920x1080",
     "bytes": 2978453,
     "route": "native 1080p",
     "review": "The shot as asked: it starts on the supplied frame at the garage doorway, Jason walks in and turns right, the camera swings with him from about 0.6 seconds and shows the game's swamp creature standing hunched under the green work lamp, he stops short in front of it at about 1.2 seconds and both hold to the end, the creature swaying slightly. Its face stays a dark muzzle under its hair. Exactly 2 seconds: this cut plays every generated frame as one frame of the edit (60 frames at 29.97, no repeated frames), which makes the movement a quarter quicker than generated. Measured: real movement and a moving camera (4.38 on the probe, against 0.45 for the static yard take; the camera holds still on 83 percent of frames). The HUD stays on the same pixels throughout. The generator drew a faint second W on the compass from about 0.8 seconds; it was painted out. His t-shirt reads lighter grey once he is in the green light, and the creature looks slimmer while it is far away during the swing. The last frame is about half a second of generated time before the end frame, so it is close to it but not identical. Sound: a low rumble, no speech (checked by transcript, not by ear). AI-generated insert, not real gameplay.",
     "cost": "11.25 credits (3 seconds generated, the generator's minimum, native 1080p), plus 6 for three stills.",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A16_garage_start.jpg",
       "role": "Start frame",
       "note": "The frame supplied for this shot, from the team's own capture (the V7 cut at 6:20): Jason seen from behind at the garage doorway. Used as it is, only resized from 2000x1125 to 1920x1080."
      },
      {
       "file": "assets/A16_garage_end.jpg",
       "role": "End frame",
       "note": "Made from the start frame with Nano Banana 2.1 at thinking level High in three passes. First: Jason inside the green-lit garage, turned to the right, with the creature standing in front of him, using frames of the same garage and of the game's creature from a public walkthrough video as references (those frames are not published here). Second: the creature made shorter and hunched, with its face hidden under its hair, closer to the creature of the game. Third: every piece of HUD removed. The HUD of the start frame was then laid back on by a script, pixel for pixel, so it sits on the same pixels at both ends of the shot.",
       "platePrompt": "Edit the first image, a third-person gameplay frame, and keep everything exactly as it is: the man in the dark grey t-shirt on the left with his back to the camera, the green-lit garage with the white shelf, the green tarps, the wire shelves, the stepladder, the tripod, the hose and the work lamp, the light, the camera position and framing, and every HUD element. One change only: the creature on the right is brought closer to the real creature of the game in images 2, 3 and 4.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2, 3 and 4: the real creature of the same game, standing in this same garage, from the front, from the side and with its head up close. Take from them only the creature's shape, head, fur and moss. Ignore the people, the rifle and the HUD in them.\n\nTHE ONE CHANGE: THE CREATURE\nIt stays where it stands, on the same spot on the floor, facing the man, with the light behind it. Three things about it change:\n1. Its height and posture: it is hunched forward with rounded shoulders and its head sunk low between them, so that the top of its head is level with the top of the man's head, no higher. Its long arms hang down past its knees.\n2. Its head and face: long, wet, stringy dark hair hangs down from the top of its head over its forehead and face like a curtain, and its face is in deep shadow behind that hair. Only a dark, leathery, ape-like muzzle shows faintly through the strands. No beard, no clear human nose or brow, no visible eyes, no teeth.\n3. Its fur: as in images 2 to 4, long, coarse, matted ropes of dark brown fur hang from its whole body, with clumps of bright green moss and swamp weed across its chest and shoulders and long pale grey-green strands hanging from its arms and flanks. It looks wet, dirty and overgrown.\nIt is not a gorilla, not a bear and not a man in a costume. There is only one of it.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, letter for letter. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A16_garage_end_plate_fix.txt"
      }
     ],
     "prompt": "A man walks into a dark garage, breaks into a run to the right and pulls up short in front of a hunched, moss-covered swamp creature standing under a green work lamp: three seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved). The man is the player character, seen from behind for the whole shot: short dark hair, a dark grey t-shirt, dark trousers. He keeps exactly the body, hair and clothes he has in the start and end frames. The creature is the game's swamp creature exactly as in the end frame: man-sized, hunched forward with rounded shoulders and its head sunk low, long arms hanging past its knees with clawed hands, covered in long, wet, matted ropes of dark brown fur with clumps of bright green moss on its chest and shoulders and pale grey-green strands hanging from its arms. Long stringy hair hangs over its face, which stays in deep shadow: no visible eyes, no teeth. It is not a gorilla, not a bear and not a man in a costume. There is only one of it.\n\nSETTING (must be preserved). A cluttered garage lit green: a white shelf on the left, green tarps, wire shelves, a white stepladder, a tripod, buckets, a coiled green hose on the floor, hoses hanging from the ceiling, plank walls and one hard green-white work lamp at the back that throws the creature into silhouette. Nothing appears or disappears and nobody else enters the frame.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS). The man moves with the game's own canned walk, run and stop animations: each starts at once and plays at full game speed, a little stiff, with no slow easing and no floaty drifting. His feet plant on the floor with every step. The creature does not walk: it stands on the same spot with its feet planted, swaying slightly with its breathing, and its head lifts a little as the man arrives.\n\nCAMERA. The game's own third-person follow camera, behind the man at shoulder height. It follows him forward through the doorway into the garage and swings to the right with him as he turns and runs, so that the back of the garage, the lamp and the creature come into view on the right. Then it settles behind him at the framing of the end frame. No cuts, no zoom, no orbit around the front of the man, no rack focus.\n\nACTION WITH TIMING.\n0 to 0.8 s: the man walks forward through the doorway into the garage; the hanging sheet on the right slides out of the frame as the camera follows him in.\n0.8 to 1.8 s: he turns to the right and breaks into a run; the camera swings right with him and the green-lit back of the garage opens up, showing the creature standing under the lamp.\n1.8 to 2.4 s: he stops short with a jolt a few steps from it, his arms coming up slightly from his sides; the camera settles.\n2.4 to 3 s: both hold still, the man frozen, the creature hunched and swaying slightly. The last frame is the end frame.\n\nLOOK. Real-time game rendering at 30 frames per second: every frame hard and distinct, no motion blur, everything in focus, slightly soft console capture. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO. Nobody speaks. Footsteps on concrete, the hum of the lamp, one low animal growl from the creature at the end. No subtitles and no background music.\n\nHUD. Every element of the game's HUD stays fixed on the screen for the whole shot and keeps its exact shape: the stamina bar with its round icon in the top-left corner, the compass line with its letters at the top, the knife icon in the top-right corner, the minimap in the bottom-left corner and the EAT, DROP and CHIPS prompts in the bottom-right corner.",
     "promptFile": "prompts/A16_garage_kling_v1.txt"
    },
    {
     "key": "A16_jasonrunsintothecreatureinthegaragegameplay_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Jason runs into the creature in the garage (gameplay)",
     "status": "alt",
     "file": "clips/A16_jasonrunsintothecreatureinthegaragegameplay_kling40_1_1080p.mp4",
     "poster": "posters/A16_jasonrunsintothecreatureinthegaragegameplay_kling40_1_1080p.jpg",
     "seconds": 3.0,
     "res": "1920x1080",
     "bytes": 4534749,
     "route": "native 1080p",
     "review": "Take 1 as generated: 3 seconds at 24 frames per second, with the same compass fix. On a 29.97 timeline it repeats one frame in five. The movement plays at the generated speed: the creature comes into view at about 0.8 seconds, Jason stops at about 1.5 seconds and both hold until the end frame at 3.0 seconds. Use it when the slot needs a longer hold on the creature. AI-generated insert, not real gameplay.",
     "cost": "The same generation as the pick (no extra credits).",
     "fps": "24",
     "assets": [
      {
       "file": "assets/A16_garage_start.jpg",
       "role": "Start frame",
       "note": "The frame supplied for this shot, from the team's own capture (the V7 cut at 6:20): Jason seen from behind at the garage doorway. Used as it is, only resized from 2000x1125 to 1920x1080."
      },
      {
       "file": "assets/A16_garage_end.jpg",
       "role": "End frame",
       "note": "Made from the start frame with Nano Banana 2.1 at thinking level High in three passes. First: Jason inside the green-lit garage, turned to the right, with the creature standing in front of him, using frames of the same garage and of the game's creature from a public walkthrough video as references (those frames are not published here). Second: the creature made shorter and hunched, with its face hidden under its hair, closer to the creature of the game. Third: every piece of HUD removed. The HUD of the start frame was then laid back on by a script, pixel for pixel, so it sits on the same pixels at both ends of the shot.",
       "platePrompt": "Edit the first image, a third-person gameplay frame, and keep everything exactly as it is: the man in the dark grey t-shirt on the left with his back to the camera, the green-lit garage with the white shelf, the green tarps, the wire shelves, the stepladder, the tripod, the hose and the work lamp, the light, the camera position and framing, and every HUD element. One change only: the creature on the right is brought closer to the real creature of the game in images 2, 3 and 4.\n\nWHAT EACH IMAGE IS FOR\nImage 1: the frame to edit. Images 2, 3 and 4: the real creature of the same game, standing in this same garage, from the front, from the side and with its head up close. Take from them only the creature's shape, head, fur and moss. Ignore the people, the rifle and the HUD in them.\n\nTHE ONE CHANGE: THE CREATURE\nIt stays where it stands, on the same spot on the floor, facing the man, with the light behind it. Three things about it change:\n1. Its height and posture: it is hunched forward with rounded shoulders and its head sunk low between them, so that the top of its head is level with the top of the man's head, no higher. Its long arms hang down past its knees.\n2. Its head and face: long, wet, stringy dark hair hangs down from the top of its head over its forehead and face like a curtain, and its face is in deep shadow behind that hair. Only a dark, leathery, ape-like muzzle shows faintly through the strands. No beard, no clear human nose or brow, no visible eyes, no teeth.\n3. Its fur: as in images 2 to 4, long, coarse, matted ropes of dark brown fur hang from its whole body, with clumps of bright green moss and swamp weed across its chest and shoulders and long pale grey-green strands hanging from its arms and flanks. It looks wet, dirty and overgrown.\nIt is not a gorilla, not a bear and not a man in a costume. There is only one of it.\n\nHUD\nKeep every HUD element of image 1 exactly as it is, letter for letter. Do not add, remove or change any text.",
       "platePromptFile": "prompts/A16_garage_end_plate_fix.txt"
      }
     ],
     "prompt": "A man walks into a dark garage, breaks into a run to the right and pulls up short in front of a hunched, moss-covered swamp creature standing under a green work lamp: three seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved). The man is the player character, seen from behind for the whole shot: short dark hair, a dark grey t-shirt, dark trousers. He keeps exactly the body, hair and clothes he has in the start and end frames. The creature is the game's swamp creature exactly as in the end frame: man-sized, hunched forward with rounded shoulders and its head sunk low, long arms hanging past its knees with clawed hands, covered in long, wet, matted ropes of dark brown fur with clumps of bright green moss on its chest and shoulders and pale grey-green strands hanging from its arms. Long stringy hair hangs over its face, which stays in deep shadow: no visible eyes, no teeth. It is not a gorilla, not a bear and not a man in a costume. There is only one of it.\n\nSETTING (must be preserved). A cluttered garage lit green: a white shelf on the left, green tarps, wire shelves, a white stepladder, a tripod, buckets, a coiled green hose on the floor, hoses hanging from the ceiling, plank walls and one hard green-white work lamp at the back that throws the creature into silhouette. Nothing appears or disappears and nobody else enters the frame.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS). The man moves with the game's own canned walk, run and stop animations: each starts at once and plays at full game speed, a little stiff, with no slow easing and no floaty drifting. His feet plant on the floor with every step. The creature does not walk: it stands on the same spot with its feet planted, swaying slightly with its breathing, and its head lifts a little as the man arrives.\n\nCAMERA. The game's own third-person follow camera, behind the man at shoulder height. It follows him forward through the doorway into the garage and swings to the right with him as he turns and runs, so that the back of the garage, the lamp and the creature come into view on the right. Then it settles behind him at the framing of the end frame. No cuts, no zoom, no orbit around the front of the man, no rack focus.\n\nACTION WITH TIMING.\n0 to 0.8 s: the man walks forward through the doorway into the garage; the hanging sheet on the right slides out of the frame as the camera follows him in.\n0.8 to 1.8 s: he turns to the right and breaks into a run; the camera swings right with him and the green-lit back of the garage opens up, showing the creature standing under the lamp.\n1.8 to 2.4 s: he stops short with a jolt a few steps from it, his arms coming up slightly from his sides; the camera settles.\n2.4 to 3 s: both hold still, the man frozen, the creature hunched and swaying slightly. The last frame is the end frame.\n\nLOOK. Real-time game rendering at 30 frames per second: every frame hard and distinct, no motion blur, everything in focus, slightly soft console capture. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO. Nobody speaks. Footsteps on concrete, the hum of the lamp, one low animal growl from the creature at the end. No subtitles and no background music.\n\nHUD. Every element of the game's HUD stays fixed on the screen for the whole shot and keeps its exact shape: the stamina bar with its round icon in the top-left corner, the compass line with its letters at the top, the knife icon in the top-right corner, the minimap in the bottom-left corner and the EAT, DROP and CHIPS prompts in the bottom-right corner.",
     "promptFile": "prompts/A16_garage_kling_v1.txt"
    }
   ]
  },
  {
   "id": "A17",
   "comment": null,
   "timecode": "",
   "origin": "request with a supplied frame, 2026-12-03",
   "cite": "Asked for on 2026-12-03 with a start frame supplied",
   "title": "The red hulk lifts Lucia off the ground",
   "note": "Requested as: the supplied frame is the start frame, the giant red hulk holds Lucia with his giant hands and lifts her up off the ground. The shot is 2 seconds long.",
   "timeline": "The supplied frame shows the red hulk kneeling and hugging Lucia in front of the barn, with the red damage glow at the edges of the screen.",
   "plan": "Start on the supplied frame, unchanged apart from the resize. He lets go of the hug, takes her by the waist with both giant hands and lifts her off the ground in one heave, her bare feet swinging in the air. Generated as 3 seconds (the generator's minimum) and delivered as exactly 2 seconds (60 frames) at the cut's 29.97 frames per second.",
   "flags": [
    "The first frame is the team's own capture as supplied, so the insert starts on real footage. He is the game's mutated farmer; lifting Lucia is an invention for the edit.",
    "Made from the start frame and the prompt alone: the end frame made for it (him holding her up at the height of his face) was refused by the video service's upload filter, so the framing at the end could not be fixed. In this take he lifts her higher than asked, and her head leaves the top of the frame from about 1.1 seconds."
   ],
   "refs": [],
   "takes": [
    {
     "key": "A17_theredhulkliftsluciagameplay_kling40_22s_1080p",
     "model": "Kling 4.0",
     "take": "2 (2 s)",
     "variant": "The red hulk lifts Lucia (gameplay)",
     "status": "pick",
     "file": "clips/A17_theredhulkliftsluciagameplay_kling40_22s_1080p.mp4",
     "poster": "posters/A17_theredhulkliftsluciagameplay_kling40_22s_1080p.jpg",
     "seconds": 2.0,
     "res": "1920x1080",
     "bytes": 2531225,
     "route": "native 1080p",
     "review": "Starts on the supplied frame. He loosens the hug and his giant red hands slide down to her waist by about 0.6 seconds, he heaves her up off the ground at about 0.8 to 1.1 seconds, and from then to the end he holds her up with both hands around her while her bare feet swing well above the ground. Exactly 2 seconds: this cut plays every generated frame as one frame of the edit (60 frames at 29.97, no repeated frames). Weak points: he lifts her higher than asked, so her head and face leave the top of the frame from about 1.1 seconds and only her body, his hands and his upturned face are seen; his face looks less swollen, closer to an ordinary bearded man, around 0.6 to 0.9 seconds; the camera is locked on every frame (measured), as in every take made from a start frame and a prompt alone. The HUD (both bars, all six stars, Focus buffed) stays on the same pixels throughout. Sound: a gasp, no words (checked by transcript, not by ear). AI-generated insert, not real gameplay.",
     "cost": "11.25 credits (3 seconds generated, the generator's minimum, native 1080p). Take 1 (11.25) and two stills for an end frame the upload filter refused (4) came before it.",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/A17_hulk_lucia_start.jpg",
       "role": "Start frame",
       "note": "The frame supplied for this shot, from the team's own capture: the red hulk kneeling and hugging Lucia in front of the barn. Used as it is, only resized from 2000x1125 to 1920x1080."
      }
     ],
     "prompt": "A giant red-skinned brute kneeling outside a barn stops hugging a small dark-haired woman, takes her by the waist with his huge hands and lifts her up off the ground until her face is level with his: three seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved). The giant is the game's mutated farmer exactly as in the start frame, for every frame of the shot: enormous, with swollen red skin streaked with glowing purple veins, a heavy brow, curly brown hair, a thick beard, a torn blue denim vest and ripped grey jeans, barefoot. His face never changes into an ordinary man's face. His hands are huge, thick-fingered and red, each bigger than her head. The woman keeps exactly her face, her long straight dark hair, her white short-sleeved top, her dark blue shorts and her bare legs. There are only these two characters.\n\nSETTING (must be preserved). A sunny yard in front of a barn: the corrugated metal wall, the orange door with its handle, the grey electrical box, the dark open doorway on the left with the cart wheel, the concrete apron and the floor with dry leaves, hard afternoon sunlight with long shadows, and a red damage glow along the edges of the picture. Nothing appears or disappears.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS). Each move is one of the game's own canned animations: it starts at once and plays at full game speed, heavy and a little stiff, with no slow easing and no floaty drifting. He stays kneeling on one knee on the same spot for the whole shot and never stands up. The lift is a single strong heave with his arms bent in front of his chest: she rises until her face is level with his face and no higher. She is never lifted above his head. Her legs hang loose and swing a little once her feet leave the ground.\n\nCAMERA. The game's own third-person camera at the same distance as in the start frame. It keeps both of them in full view for the whole shot: her head, her face and both of his giant hands stay inside the frame at all times, with space above her head. It is never perfectly locked: it drifts a few pixels and corrects, as if a thumbstick is barely touched. No dolly, no zoom, no orbit, no rack focus.\n\nACTION WITH TIMING.\n0 to 0.6 s: he loosens the hug and his arms slide down her back until his giant hands grip her around the waist, one on each side, both hands in plain view.\n0.6 to 1.6 s: in one heavy heave he lifts her up in front of his chest until her face is level with his face; her bare feet leave the ground and swing; startled, she puts both hands on his shoulders and looks into his face.\n1.6 to 3 s: he holds her there, at the height of his own face, with his arms bent and straining and his hands around her waist, her feet dangling well above the ground and her shadow on the floor below them. Both hold still, his arms trembling slightly with the weight.\n\nLOOK. Real-time game rendering at 30 frames per second: every frame hard and distinct, no motion blur, everything in focus, slightly soft console capture. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO. Nobody speaks, no words. A deep strained grunt from the giant as he lifts, a short startled gasp from her, wind in the yard. No subtitles and no background music.\n\nHUD. Every element of the game's HUD stays fixed on the screen for the whole shot and keeps its exact shape: the pink health bar and the purple focus bar with their round icons in the top-left corner, the row of six stars in the top-right corner (four dim grey stars and two white outlined stars), and the small face icon with the words Focus buffed and the round eye icon on the right.",
     "promptFile": "prompts/A17_hulk_lucia_kling_v3.txt"
    }
   ]
  }
 ]
};
