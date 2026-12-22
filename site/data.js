window.BENCH = {
 "generated": "2026-12-21",
 "models": [
  {
   "id": "qwen-4-max",
   "name": "Qwen 4 Max",
   "lab": "Alibaba",
   "icon": "logos/qwen-color.svg",
   "released": "2026-11-16",
   "price_in": 1.875,
   "price_out": 5.625,
   "vision": true,
   "alpaca": {
    "out_tokens": 46040,
    "cost": 0.25934625,
    "seconds": 725.0,
    "finish": "stop",
    "status": "ok",
    "score": 12.1,
    "criteria": {
     "anatomy": 2,
     "craft": 2,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 55.0
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 1.95",
     "craft": "level 2.50; A visible gap separates the flecked lower neck from the torso.",
     "pace": "3.33 cycles/s (confidence 0.63), 6.93% change per frame",
     "smoothness": "frame change [7.19, 6.71, 5.99], spread 0.18",
     "proportions": "neck 1.89, head 0.35, leg/depth 1.83 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a flecked neck and four walking legs appears in a grassy scene with purple hills, clouds, and a sun."
    },
    "setting": null,
    "ratios": {
     "body_len": 152.3,
     "neck_len": 285.6,
     "head_len": 54.1,
     "leg_len": 152,
     "neck_body": 1.887,
     "head_body": 0.355,
     "leg_depth": 1.826
    },
    "smoothness": {
     "changed": [
      7.19,
      6.71,
      5.99
     ],
     "mean": 6.63,
     "spread": 0.18,
     "score": 4
    },
    "pace": {
     "cadence": 3.33,
     "strength": 0.63,
     "mean_change": 6.93,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 3.38,
    "motion_changed": 9.25,
    "motion_leg": 10.9,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 12.1,
    "record": [
     7,
     57,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "status": "failed",
    "error": "Venice closed the stream at 15 minutes, before the model finished. Output incomplete, not scored."
   },
   "recreate": {
    "out_tokens": 2185,
    "cost": 0.01411875,
    "seconds": 44.1,
    "finish": "stop",
    "status": "ok",
    "score": 61.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 5.5,
     "colour": 6.5,
     "style": 5.0,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 60.0,
     "openai-gpt-6-sol": 62.0
    },
    "notes": {
     "claude-opus-5-5": "Every element is present in roughly the right region, but the recreation uses a stylized digital-illustration look instead of photoreal rendering, enlarges the figures and towers, adds a second elevated monorail track and palm trees, and places the OASIS sign on the tower face rather than beside it.",
     "openai-gpt-6-sol": "Nearly all subjects are present, but the towers, track, and pool shift substantially, and the recreation is brighter and more stylized."
    },
    "judges": 2,
    "prompt": "Cinematic 16:9 digital sci-fi concept art, retro-futuristic neon desert at twilight. Sky gradients from starry deep navy at top through lavender to glowing orange at the right horizon; a large pale crescent moon, lit on its right edge with faint earthshine, hangs upper-left. Center distance: a futuristic oasis city of three tapering glass skyscrapers \u2014 the tallest central teal spire encircled near its tip by a glowing cyan neon halo ring; a slimmer teal tower to its left bearing a vertical cyan neon sign reading \"OASIS\"; a magenta-purple tower right edged in pink neon. Tiered circular ziggurat buildings with glowing teal bands and clusters of tiny lit windows form the city base. Four thin cyan searchlight beams shoot diagonally skyward, two on each side of the towers. Left foreground, on a dune crest at the left third: a person seen from behind, dark hair, wearing a long dark-crimson cloak, standing beside one shaggy grey-brown llama, both gazing toward the city. Right foreground: a tall green saguaro cactus outlined in glowing pink neon, a smaller neon-edged saguaro behind it. Below them a vivid turquoise oasis pool with tiny palms on its far bank. An elevated monorail on slender pylons, rails glowing amber-orange, curves from the bottom-right corner toward the city; one small sleek white-and-teal train rides it mid-frame. Foreground: wind-rippled orange sand dunes with drifting dust wisps, warm sunset rim-light from the right, cool purple shadows. Painterly, polished, synthwave palette, serene epic mood."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 47.1,
    "tps_min": 46.7,
    "tps_max": 50.4,
    "ttft": 20.33,
    "seconds": 31.4,
    "out_tokens": 1463
   },
   "value": {
    "out_tokens": 4021,
    "cost": 0.023289375,
    "seconds": 59.3,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 2.98,
    "per_dollar": 515,
    "per_correct_cost": 0.001941,
    "index": 3.3,
    "index_rank": 30
   }
  },
  {
   "id": "gemini-4-hydrogen",
   "name": "Gemini 4 Hydrogen",
   "lab": "Google",
   "icon": "logos/gemini-color.svg",
   "released": "2026-11-14",
   "price_in": 1.875,
   "price_out": 9.375,
   "vision": true,
   "alpaca": {
    "out_tokens": 29306,
    "cost": 0.27511875,
    "seconds": 188.5,
    "finish": "stop",
    "status": "ok",
    "score": 65.6,
    "criteria": {
     "anatomy": 3,
     "craft": 3,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 73.8
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.33",
     "craft": "level 2.91; Thin curved outlines are visible behind and alongside the neck.",
     "pace": "3.33 cycles/s (confidence 0.44), 4.36% change per frame",
     "smoothness": "frame change [5.0, 5.64, 4.48], spread 0.23",
     "proportions": "neck 1.55, head 0.57, leg/depth 3.18 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks along a grassy path with mountains and a low sun behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 140.0,
     "neck_len": 155.2,
     "head_len": 57.0,
     "leg_len": 175,
     "neck_body": 1.552,
     "head_body": 0.57,
     "leg_depth": 3.182
    },
    "smoothness": {
     "changed": [
      5.0,
      5.64,
      4.48
     ],
     "mean": 5.04,
     "spread": 0.23,
     "score": 4
    },
    "pace": {
     "cadence": 3.33,
     "strength": 0.44,
     "mean_change": 4.36,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.76,
    "motion_changed": 5.73,
    "motion_leg": 8.91,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 65.6,
    "record": [
     41,
     21,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 25377,
    "cost": 0.23824125,
    "seconds": 162.9,
    "finish": "stop",
    "status": "ok",
    "score": 77.0,
    "criteria": {
     "typography": 8.0,
     "layout": 6.0,
     "colour": 8.0,
     "completeness": 8.5,
     "originality": 8.0
    },
    "by_judge": {
     "claude-opus-5-5": 72.0,
     "openai-gpt-6-sol": 82.0
    },
    "notes": {
     "claude-opus-5-5": "A polished serif-and-mono system, a warm amber/teal night palette and a charming train illustration with route timeline lift this well above template; it is undermined by a broken hero, where the headline and intro paragraph are clipped under the nav, leaving a strip of dead space above it.",
     "openai-gpt-6-sol": "A distinctive, cohesive page with all seven sections, though the hero copy appears clipped beneath the navigation and some small text lacks contrast."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1220,
    "cost": 0.0137775,
    "seconds": 12.3,
    "finish": "stop",
    "status": "ok",
    "score": 62.0,
    "criteria": {
     "subjects": 7.5,
     "layout": 5.0,
     "colour": 7.0,
     "style": 6.5,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 60.0,
     "openai-gpt-6-sol": 64.0
    },
    "notes": {
     "claude-opus-5-5": "Most elements are present, but the crescent moon became a full moon. The traveller, alpaca and cactus are much larger and closer, the monorail curves toward the lower left instead of the lower right, and the pool sits below the cactus rather than beside it, all rendered in a more saturated, busier s",
     "openai-gpt-6-sol": "The main elements and neon desert palette are present, but the crescent is nearly full, the figures are much larger, and the track and pool occupy different parts of the frame."
    },
    "judges": 2,
    "prompt": "Digital sci-fi illustration of a futuristic desert at dusk, wide cinematic shot. On a rippled sand dune in the left foreground, a man in a dark red cape stands next to a brown llama, both viewed from behind facing a distant city. In the right foreground, a saguaro cactus outlined in glowing pink neon stands beside a glowing turquoise pond, with a smaller dark cactus to its right. An elevated, orange-lit monorail track with a sleek silver train curves from the bottom right across the dunes toward the city. In the center-right background, a cyberpunk metropolis rises with three towering spires: a central spire encircled by a glowing cyan halo ring, a left spire displaying a vertical cyan neon sign reading \"OASIS\", and a right spire lit in purple, above tiered circular buildings and four diagonal cyan spotlights. The sky transitions from starry deep blue at top-left to a warm orange horizon, featuring a large crescent moon in the upper left."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 157.1,
    "tps_min": 156.0,
    "tps_max": 157.3,
    "ttft": 30.36,
    "seconds": 34.1,
    "out_tokens": 5362
   },
   "value": {
    "out_tokens": 7944,
    "cost": 0.07515,
    "seconds": 50.2,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.51,
    "per_dollar": 160,
    "per_correct_cost": 0.006262,
    "index": 1.3,
    "index_rank": 38
   }
  },
  {
   "id": "glm-5-3-flash-uncensored",
   "name": "GLM 5.3 Flash Uncensored",
   "lab": "Z.ai",
   "icon": "logos/zai.svg",
   "released": "2026-11-13",
   "price_in": 0.0825,
   "price_out": 0.275,
   "vision": true,
   "alpaca": {
    "out_tokens": 24510,
    "cost": 0.013510035000000002,
    "seconds": 94.9,
    "finish": "stop",
    "status": "ok",
    "score": 16.2,
    "criteria": {
     "anatomy": 1,
     "craft": 3,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 51.2
    },
    "rationale": {
     "anatomy": "joints 0/3, chest and rump; level 1.03",
     "craft": "level 3.29; A shadow appears well below the feet.",
     "pace": "0.95 cycles/s (confidence 0.3), 2.28% change per frame",
     "smoothness": "frame change [2.3, 2.06, 2.36], spread 0.13",
     "proportions": "neck 1.23, head 0.48, leg/depth 1.27 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream alpaca with two short pointed ears faces right in a grassy scene while its legs change position across four frames."
    },
    "setting": null,
    "ratios": {
     "body_len": 158.1,
     "neck_len": 195.0,
     "head_len": 76.1,
     "leg_len": 105,
     "neck_body": 1.234,
     "head_body": 0.481,
     "leg_depth": 1.269
    },
    "smoothness": {
     "changed": [
      2.3,
      2.06,
      2.36
     ],
     "mean": 2.24,
     "spread": 0.13,
     "score": 2
    },
    "pace": {
     "cadence": 0.95,
     "strength": 0.3,
     "mean_change": 2.28,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.96,
    "motion_changed": 2.5,
    "motion_leg": 4.92,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 16.2,
    "record": [
     10,
     56,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 32938,
    "cost": 0.018141145,
    "seconds": 117.9,
    "finish": "stop",
    "status": "ok",
    "score": 82.0,
    "criteria": {
     "typography": 8.5,
     "layout": 7.5,
     "colour": 9.0,
     "completeness": 7.0,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 86.0,
     "openai-gpt-6-sol": 78.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "Beautiful editorial design with a strong theme, though the timetable section seems to be missing the actual departure times, replacing them instead with a testimonial block in that section.",
     "openai-gpt-6-sol": "The distinctive desert-railway art direction is strong, but the timetable has a heading and no four departure entries."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 278,
    "cost": 0.000363605,
    "seconds": 2.4,
    "finish": "stop",
    "status": "ok",
    "score": 63.0,
    "criteria": {
     "subjects": 8.0,
     "layout": 6.5,
     "colour": 6.5,
     "style": 5.5,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 58.0,
     "openai-gpt-6-sol": 68.0
    },
    "notes": {
     "claude-opus-5-5": "All the key elements are present and roughly placed, but the recreation turns the three sparse towers into a dense skyline, makes the searchlights purple instead of cyan, adds extra cacti, and uses a more saturated, illustrative style than the original's smoother, more photoreal look.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the recreation shifts their positions and makes the city, neon lighting, and foreground much brighter and more stylized."
    },
    "judges": 2,
    "prompt": "A cinematic sci-fi digital painting of a futuristic neon city rising from golden desert sand dunes at twilight. Wide panoramic composition. Upper left: deep indigo-blue starry sky with a large glowing crescent moon, fading to warm orange sunset on the right horizon. Center-right: a cluster of sleek glass skyscrapers \u2014 a tall cyan-lit tower crowned by a bright teal glowing ring halo, flanked by a slim spire with a vertical cyan neon sign reading \"OASIS\" and a magenta-pink lit angular tower with purple light beams shooting upward into the sky. Tiered rounded saucer-like building bases surrounded by small low-rise skyline with tiny window lights. Foreground lower left: rolling rippled sand dunes in amber tones; a person in a long dark red cloak stands beside a light brown llama/alpaca, both seen from behind on a dune ridge looking toward the city. Right side: a giant saguaro cactus outlined in glowing pink neon, with a smaller neon cactus behind it near a small turquoise oasis pond reflecting city lights. A curved elevated monorail track with golden-yellow lighting sweeps across the lower right foreground, carrying a small white train car. Soft atmospheric haze, volumetric glow, retro-futurism meets vaporwave aesthetic, highly detailed matte painting, symmetrical central skyline, dreamy serene mood."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 208.0,
    "tps_min": 177.1,
    "tps_max": 214.9,
    "ttft": 0.64,
    "seconds": 3.3,
    "out_tokens": 687
   },
   "value": {
    "out_tokens": 1699,
    "cost": 0.0009852700000000001,
    "seconds": 6.2,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 7.06,
    "per_dollar": 12179,
    "per_correct_cost": 8.2e-05,
    "index": 24.8,
    "index_rank": 4
   }
  },
  {
   "id": "gemini-4-carbon",
   "name": "Gemini 4 Carbon",
   "lab": "Google",
   "icon": "logos/gemini-color.svg",
   "released": "2026-11-10",
   "price_in": 5,
   "price_out": 25,
   "vision": true,
   "alpaca": {
    "out_tokens": 19310,
    "cost": 0.241875,
    "seconds": 252.3,
    "finish": "stop",
    "status": "ok",
    "score": 58.8,
    "criteria": {
     "anatomy": 4,
     "craft": 2,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 85.0
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.66",
     "craft": "level 2.37; The green hill layer has an abrupt vertical edge to the right of the alpaca.",
     "pace": "0.95 cycles/s (confidence 0.42), 9.71% change per frame",
     "smoothness": "frame change [8.93, 9.66, 9.02], spread 0.08",
     "proportions": "neck 1.73, head 0.58, leg/depth 2.69 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with pointed ears and a colorful collar walks to the right through a scene of hills and mountains."
    },
    "setting": null,
    "ratios": {
     "body_len": 153.9,
     "neck_len": 215.1,
     "head_len": 71.1,
     "leg_len": 181,
     "neck_body": 1.734,
     "head_body": 0.584,
     "leg_depth": 2.69
    },
    "smoothness": {
     "changed": [
      8.93,
      9.66,
      9.02
     ],
     "mean": 9.2,
     "spread": 0.08,
     "score": 4
    },
    "pace": {
     "cadence": 0.95,
     "strength": 0.42,
     "mean_change": 9.71,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 5.05,
    "motion_changed": 10.61,
    "motion_leg": 15.58,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 58.8,
    "record": [
     39,
     27,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 25067,
    "cost": 0.31378,
    "seconds": 348.6,
    "finish": "stop",
    "status": "ok",
    "score": 79.0,
    "criteria": {
     "typography": 8.0,
     "layout": 6.0,
     "colour": 8.0,
     "completeness": 9.0,
     "originality": 8.5
    },
    "by_judge": {
     "claude-opus-5-5": 74.0,
     "openai-gpt-6-sol": 84.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, atmospheric dark design with refined serif and mono pairing and rich, specific content, but the sticky nav renders mid-hero, overlapping the headline and hero illustration, a clear broken-layout flaw.",
     "openai-gpt-6-sol": "A distinctive, cohesive design with all required sections, though the navigation interrupts the hero and some small text lacks contrast."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1059,
    "cost": 0.0163575,
    "seconds": 25.9,
    "finish": "stop",
    "status": "ok",
    "score": 64.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 6.0,
     "colour": 6.5,
     "style": 6.0,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 62.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present and roughly placed, but the recreation renders the traveller and alpaca much larger and closer, shrinks the saguaro and turns it fully neon pink, moves the monorail track toward the centre, uses a more illustrated digital-painting look instead of the photoreal original, ",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the traveller and alpaca are much larger, the track follows a different route, and the recreation is brighter and more saturated."
    },
    "judges": 2,
    "prompt": "A cinematic sci-fi digital illustration in a wide-angle composition. In the left foreground, atop a misty, wind-rippled orange sand dune, a dark-haired figure wearing a dark red cape stands beside a fluffy beige llama, both seen from behind looking toward a futuristic desert metropolis in the center-right background. The city features tiered circular bases, smaller skyscrapers, and three towering spires: a tallest central spire crowned with a glowing horizontal cyan halo ring, a left spire with a vertical cyan neon sign reading \"OASIS\", and a right spire lit with purple neon accents. Two bright cyan searchlights beam diagonally outward into the sky from either side of the city. Winding through the dunes from the city to the bottom-right corner is an elevated, orange-lit monorail track carrying a single sleek train toward the foreground. On the right, a turquoise oasis pond sits near a large saguaro cactus outlined in glowing pink neon, with a smaller unlit saguaro behind it. A massive crescent moon, illuminated on its lower-right curve, hangs in the upper-left sky. The starry twilight sky gradients from warm sunset orange on the right horizon through purple to deep navy blue above, blending vibrant neon highlights with warm atmospheric dusk lighting."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 66.2,
    "tps_min": 24.0,
    "tps_max": 81.5,
    "ttft": 83.74,
    "seconds": 89.9,
    "out_tokens": 5119
   },
   "value": {
    "out_tokens": 4436,
    "cost": 0.05635,
    "seconds": 59.3,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 2.71,
    "per_dollar": 213,
    "per_correct_cost": 0.004696,
    "index": 2.0,
    "index_rank": 36
   }
  },
  {
   "id": "claude-fable-5-2",
   "name": "Claude Fable 5.2",
   "lab": "Anthropic",
   "icon": "logos/claude-color.svg",
   "released": "2026-11-09",
   "price_in": 8,
   "price_out": 40,
   "vision": true,
   "alpaca": {
    "out_tokens": 64074,
    "cost": 2.565056,
    "seconds": 699.1,
    "finish": "stop",
    "status": "ok",
    "score": 57.4,
    "criteria": {
     "anatomy": 3,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 88.8
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.48",
     "craft": "level 3.95; none",
     "pace": "1.33 cycles/s (confidence 0.35), 11.63% change per frame",
     "smoothness": "frame change [12.03, 11.97, 12.46], spread 0.04",
     "proportions": "neck 1.75, head 0.53, leg/depth 2.57 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks along a path in a grassy mountain scene."
    },
    "setting": null,
    "ratios": {
     "body_len": 176.5,
     "neck_len": 232.9,
     "head_len": 70.8,
     "leg_len": 180,
     "neck_body": 1.754,
     "head_body": 0.528,
     "leg_depth": 2.567
    },
    "smoothness": {
     "changed": [
      12.03,
      11.97,
      12.46
     ],
     "mean": 12.15,
     "spread": 0.04,
     "score": 4
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.35,
     "mean_change": 11.63,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 5.19,
    "motion_changed": 13.69,
    "motion_leg": 23.31,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 57.4,
    "record": [
     38,
     28,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 71250,
    "cost": 2.851792,
    "seconds": 723.4,
    "finish": "stop",
    "status": "ok",
    "score": 91.0,
    "criteria": {
     "typography": 9.0,
     "layout": 8.5,
     "colour": 9.0,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "claude-opus-5-5": 90.0,
     "openai-gpt-6-sol": 92.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, atmospheric page: the serif-and-italic headline pairing, monospace timetable details and the dusk-to-neon palette give it a distinctive, cohesive identity, with only minor issues like the large empty gap before the fares section and some small low-contrast captions.",
     "openai-gpt-6-sol": "A distinctive, cohesive page with every required section; some small secondary text has weak contrast."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 594,
    "cost": 0.034184,
    "seconds": 8.1,
    "finish": "stop",
    "status": "ok",
    "score": 73.0,
    "criteria": {
     "subjects": 9.5,
     "layout": 6.0,
     "colour": 7.0,
     "style": 8.0,
     "overall": 6.0
    },
    "by_judge": {
     "claude-opus-5-5": 72.0,
     "openai-gpt-6-sol": 74.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present in a similar digital-painting style, but the recreation shifts the city right, enlarges the moon, moves the pool to centre-left of the track, pushes the cactus to the bottom-right edge, places the traveller and alpaca further right, and uses a more saturated purple-orang",
     "openai-gpt-6-sol": "All key subjects are present, but the larger moon, shifted pool and dramatically rerouted monorail make the recreation noticeably different."
    },
    "judges": 2,
    "prompt": "Cinematic wide-angle sci-fi digital concept art, 16:9, photorealistic matte painting style. A futuristic desert city at dusk. Sky: deep indigo-navy at top with scattered tiny stars, fading through violet and magenta to glowing orange at the horizon on the right. Upper left: a huge thin crescent moon, lit on its lower-right edge, the dark disc faintly visible.\n\nCentre-right: three slender, tapering glass skyscrapers rising from a cluster of tiered, saucer-shaped retro-futuristic buildings with teal light bands and a small low skyline of lit buildings. The central tower is tallest, teal-glass, with a glowing cyan neon halo ring floating around its spire near the top. The left tower is shorter, teal, with a vertical cyan neon sign reading \"OASIS\" on its left side. The right tower is shorter, lit in purple-magenta neon. Four thin teal searchlight beams shoot diagonally into the sky from behind the city.\n\nLeft midground: on a dune crest, a lone figure seen from behind in a long dark red cloak stands beside a fluffy brown alpaca on his left, both looking toward the city, silhouetted in dim light.\n\nForeground: sweeping orange sand dunes with fine wind ripples, sand blowing off crests, a sharp dune ridge running diagonally from lower left.\n\nRight: an elevated monorail track with glowing amber edge-lights curving in an S-shape from the lower right toward the city, a sleek silver train on it. Beside it, a glowing turquoise oasis pool. Far right foreground: a tall saguaro cactus outlined with pink neon rim light, a small cactus behind it.\n\nWarm amber and teal palette, atmospheric haze, dramatic lighting."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 85.4,
    "tps_min": 84.5,
    "tps_max": 85.9,
    "ttft": 4.22,
    "seconds": 13.0,
    "out_tokens": 1102
   },
   "value": {
    "out_tokens": 886,
    "cost": 0.03884,
    "seconds": 8.3,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 13.54,
    "per_dollar": 309,
    "per_correct_cost": 0.003237,
    "index": 5.5,
    "index_rank": 26
   }
  },
  {
   "id": "e2ee-deepseek-v4-1-flash-1017-abliterated",
   "name": "DeepSeek V4.1 Flash 1017 Abliterated",
   "lab": "DeepSeek",
   "icon": "logos/deepseek-color.svg",
   "released": "2026-11-05",
   "price_in": 0.1875,
   "price_out": 0.75,
   "vision": false,
   "alpaca": {
    "status": "failed",
    "error": "empty: no content returned"
   },
   "design": {
    "out_tokens": 37488,
    "cost": 0.056296875,
    "seconds": 570.8,
    "finish": "stop",
    "status": "ok",
    "score": 89.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 86.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly polished and atmospheric design with excellent typographic hierarchy, a consistent grid, and a beautiful dark mode colour palette perfectly suited to the fictional brief.",
     "openai-gpt-6-sol": "A polished, distinctive page with every required section, though some small muted text is hard to read against the dark background."
    },
    "judges": 2
   },
   "recreate": {
    "status": "no vision",
    "error": "This model cannot take image input."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 41.0,
    "tps_min": 39.6,
    "tps_max": 46.7,
    "ttft": 14.11,
    "seconds": 24.0,
    "out_tokens": 952
   },
   "value": {
    "out_tokens": 2839,
    "cost": 0.00438075,
    "seconds": 48.7,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.23,
    "per_dollar": 2739,
    "per_correct_cost": 0.000365,
    "index": 9.1,
    "index_rank": 19
   }
  },
  {
   "id": "deepseek-v4-1-flash-1017-uncensored",
   "name": "DeepSeek V4.1 Flash 1017 Uncensored",
   "lab": "DeepSeek",
   "icon": "logos/deepseek-color.svg",
   "released": "2026-10-27",
   "price_in": 0.165,
   "price_out": 0.66,
   "vision": true,
   "alpaca": {
    "out_tokens": 30559,
    "cost": 0.040402560000000004,
    "seconds": 267.9,
    "finish": "stop",
    "status": "ok",
    "score": 38.6,
    "criteria": {
     "anatomy": 2,
     "craft": 2,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 62.5
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.89",
     "craft": "level 2.47; A thin darker stripe along the neck ends inside the chest.",
     "pace": "1.33 cycles/s (confidence 0.27), 6.68% change per frame",
     "smoothness": "frame change [6.75, 6.6, 6.86], spread 0.04",
     "proportions": "neck 0.97, head 0.53, leg/depth 1.26 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with long upright ears and a round tail moves its legs in a grassy scene."
    },
    "setting": null,
    "ratios": {
     "body_len": 205.1,
     "neck_len": 167.6,
     "head_len": 91.9,
     "leg_len": 120,
     "neck_body": 0.971,
     "head_body": 0.533,
     "leg_depth": 1.264
    },
    "smoothness": {
     "changed": [
      6.75,
      6.6,
      6.86
     ],
     "mean": 6.74,
     "spread": 0.04,
     "score": 4
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.27,
     "mean_change": 6.68,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.62,
    "motion_changed": 6.77,
    "motion_leg": 13.96,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 38.6,
    "record": [
     26,
     42,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 29089,
    "cost": 0.03845457,
    "seconds": 197.9,
    "finish": "stop",
    "status": "ok",
    "score": 87.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 82.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly polished, thematic design with excellent use of typography, subtle gradients, and a clear, atmospheric structure.",
     "openai-gpt-6-sol": "Evocative art direction and all required sections are present, but the stray Continue control and faint secondary text detract from an otherwise polished page."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 929,
    "cost": 0.00143847,
    "seconds": 4.8,
    "finish": "stop",
    "status": "ok",
    "score": 60.0,
    "criteria": {
     "subjects": 8.0,
     "layout": 5.5,
     "colour": 6.5,
     "style": 5.5,
     "overall": 4.5
    },
    "by_judge": {
     "claude-opus-5-5": 54.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present, but the recreation is a denser, more saturated neon cityscape: the OASIS sign is built into a tower, the moon faces the other way, the alpaca reads as a pack llama, the cactus lacks a neon outline, and the pool, monorail, and figures are larger and repositioned, so it d",
     "openai-gpt-6-sol": "Nearly all key subjects are present, but the towers, moon, pool, and train have shifted, and the recreation is sharper and more saturated than the original."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic sci-fi concept art, desert at twilight. Foreground left: a lone figure in a long flowing red cloak stands on a rippled sand dune, back to viewer, beside one woolly llama/alpaca to their left, both silhouetted and facing a distant futuristic city. Sky: deep navy starry upper left, gradient to peach/orange sunset lower right; huge thin white crescent moon upper left with faint glow. Center background: glowing neon metropolis, central ultra-tall spire with translucent cyan halo ring floating above; left cyan skyscraper with vertical neon text \"OASIS\"; right magenta-lit tower; curved terraced bases and low city lights. Multiple cyan/magenta searchlight beams sweep upward. Right foreground: curved elevated road with glowing yellow edges and a blue train car, turquoise oasis pool, large saguaro cactus with magenta rim light and a smaller cactus. Warm orange dunes with fine wind ripples. Digital illustration, futuristic synthwave lighting, high detail, dramatic scale, sharp focus, centered composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 64.2,
    "tps_min": 61.8,
    "tps_max": 155.2,
    "ttft": 6.39,
    "seconds": 12.8,
    "out_tokens": 898
   },
   "value": {
    "out_tokens": 2607,
    "cost": 0.0035488200000000003,
    "seconds": 14.9,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.6,
    "per_dollar": 3381,
    "per_correct_cost": 0.000296,
    "index": 10.6,
    "index_rank": 17
   }
  },
  {
   "id": "openai-gpt-61-terra",
   "name": "GPT-6.1 Terra",
   "lab": "OpenAI",
   "icon": "logos/openai.svg",
   "released": "2026-10-26",
   "price_in": 1,
   "price_out": 5,
   "vision": true,
   "alpaca": {
    "out_tokens": 9614,
    "cost": 0.048238,
    "seconds": 118.1,
    "finish": "stop",
    "status": "ok",
    "score": 60.0,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 62.5
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.90",
     "craft": "level 3.94; none",
     "pace": "3.33 cycles/s (confidence 0.8), 1.14% change per frame",
     "smoothness": "frame change [1.4, 0.95, 1.54], spread 0.45",
     "proportions": "neck 0.73, head 0.69, leg/depth 1.54 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks in place in a pastel landscape across four frames."
    },
    "setting": null,
    "ratios": {
     "body_len": 230.5,
     "neck_len": 137.3,
     "head_len": 129.0,
     "leg_len": 165,
     "neck_body": 0.729,
     "head_body": 0.685,
     "leg_depth": 1.545
    },
    "smoothness": {
     "changed": [
      1.4,
      0.95,
      1.54
     ],
     "mean": 1.3,
     "spread": 0.45,
     "score": 2
    },
    "pace": {
     "cadence": 3.33,
     "strength": 0.8,
     "mean_change": 1.14,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.94,
    "motion_changed": 2.24,
    "motion_leg": 4.66,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 60.0,
    "record": [
     41,
     27,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 13410,
    "cost": 0.067195,
    "seconds": 148.7,
    "finish": "stop",
    "status": "ok",
    "score": 84.0,
    "criteria": {
     "typography": 8.0,
     "layout": 8.5,
     "colour": 8.5,
     "completeness": 9.5,
     "originality": 7.5
    },
    "by_judge": {
     "claude-opus-5-5": 78.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, cohesive editorial build: the serif display type with its italic terracotta accent, the restrained cream, navy and copper palette, and the custom train illustration all work well, and every required section is present and well formed, though the tiny grey body text strains legibility and",
     "openai-gpt-6-sol": "A distinctive, polished page with every requested section; some small labels and secondary text are harder to read."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 523,
    "cost": 0.003793,
    "seconds": 11.5,
    "finish": "stop",
    "status": "ok",
    "score": 66.0,
    "criteria": {
     "subjects": 8.0,
     "layout": 6.0,
     "colour": 6.0,
     "style": 7.0,
     "overall": 6.0
    },
    "by_judge": {
     "claude-opus-5-5": 64.0,
     "openai-gpt-6-sol": 68.0
    },
    "notes": {
     "claude-opus-5-5": "Every element is present, but the moon is nearly a full disc rather than a crescent, the cloak is purple rather than red, and the monorail track exits to the right instead of sweeping into the foreground; the figures and cactus are also larger, and the sky is darker with a weaker orange-purple gradi",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the traveller, train, pool and cactus shift in scale or position, and the recreation is darker and less warmly lit."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic retro-futurist desert landscape at twilight, viewed from a low dune. In the left foreground, a solitary traveler seen from behind stands on a sandy ridge, wearing a long dark burgundy cloak, looking toward a distant city. One shaggy brown llama stands immediately to the traveler\u2019s left, also facing the city. Their long shadows stretch toward the lower left.\n\nRolling copper-orange dunes fill the foreground, with fine rippled sand, drifting dust and dark blue-purple shadows. In the center-right distance rises a luminous futuristic metropolis: three slender tapering glass skyscrapers above layered, circular, tiered buildings. The tallest central tower reaches almost to the top of the frame and is encircled near its summit by a bright horizontal cyan neon halo. The shorter left tower has a vertical turquoise sign reading \u201cOASIS\u201d in white capital letters. The right tower glows violet and magenta. Tiny illuminated buildings cluster around their bases, and pale turquoise searchlight beams rise diagonally into the sky.\n\nA single sleek blue monorail travels along a slender elevated golden-lit track that curves from the city toward the lower-right corner. On the far right foreground, a tall dark green saguaro cactus with several upright arms is outlined by pink neon light; a smaller cactus stands behind it. A small glowing turquoise oasis pool lies behind the large cactus.\n\nDeep navy star-speckled sky fades to dusty mauve and warm orange along the horizon. A huge faint dark moon with a thin bright crescent along its lower-right edge hangs in the upper left. Atmospheric, highly detailed digital matte painting, soft cinematic lighting, serene and otherworldly."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 44.7,
    "tps_min": 41.8,
    "tps_max": 51.4,
    "ttft": 13.79,
    "seconds": 24.3,
    "out_tokens": 1109
   },
   "value": {
    "out_tokens": 1095,
    "cost": 0.005774,
    "seconds": 15.5,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 10.96,
    "per_dollar": 2078,
    "per_correct_cost": 0.000481,
    "index": 12.8,
    "index_rank": 13
   }
  },
  {
   "id": "kimi-k3-1-pro",
   "name": "Kimi K3.1 Pro",
   "lab": "Moonshot AI",
   "icon": "logos/kimi-color.svg",
   "released": "2026-10-23",
   "price_in": 2,
   "price_out": 10,
   "vision": true,
   "alpaca": {
    "out_tokens": 28005,
    "cost": 0.280548,
    "seconds": 198.9,
    "finish": "stop",
    "status": "ok",
    "score": 70.3,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 92.5
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.54",
     "craft": "level 3.95; none",
     "pace": "1.33 cycles/s (confidence 0.83), 1.37% change per frame",
     "smoothness": "frame change [1.74, 1.25, 1.45], spread 0.33",
     "proportions": "neck 1.02, head 0.49, leg/depth 1.73 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks in place on a path with mountains and a sun behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 237.0,
     "neck_len": 197.3,
     "head_len": 97.1,
     "leg_len": 185,
     "neck_body": 1.016,
     "head_body": 0.494,
     "leg_depth": 1.732
    },
    "smoothness": {
     "changed": [
      1.74,
      1.25,
      1.45
     ],
     "mean": 1.48,
     "spread": 0.33,
     "score": 2
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.83,
     "mean_change": 1.37,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.91,
    "motion_changed": 2.05,
    "motion_leg": 2.89,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 70.3,
    "record": [
     44,
     18,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 39853,
    "cost": 0.39898,
    "seconds": 229.6,
    "finish": "stop",
    "status": "ok",
    "score": 84.0,
    "criteria": {
     "typography": 8.0,
     "layout": 8.5,
     "colour": 8.0,
     "completeness": 9.5,
     "originality": 8.0
    },
    "by_judge": {
     "claude-opus-5-5": 80.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, cohesive page: tight grotesk headlines with a serif-italic accent, mono labels, a well-structured timetable and a coral-on-navy/cream palette, though the visible skip-link artifact, some tiny low-contrast microcopy and a familiar premium-template feel keep it short of exceptional.",
     "openai-gpt-6-sol": "Distinctive train artwork and cohesive styling carry every required section, though tiny low-contrast text and a visible skip link reduce the polish."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1968,
    "cost": 0.022394,
    "seconds": 15.4,
    "finish": "stop",
    "status": "ok",
    "score": 64.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 6.0,
     "colour": 7.0,
     "style": 5.5,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 62.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present in the same general arrangement, but the traveller's cloak is purple rather than red, the alpaca stands to the traveller's right instead of left, the pool is larger and more central, the monorail track curves differently, and the cleaner illustrated look departs from the",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the alpaca switches sides, the city and track shift, and the recreation is brighter and sharper than the original."
    },
    "judges": 2,
    "prompt": "Ultra-wide 16:9 cinematic science-fiction matte painting, highly detailed semi-realistic retro-futurist concept art, low eye-level establishing shot. Rippled orange sand dunes fill the foreground, with windblown dust glowing along a ridge. On the left ridge, seen from behind and facing the city, stand one dark-haired traveler in a long flowing burgundy cloak and one shaggy gray-brown llama in right-facing profile; both cast long shadows toward the lower left. The center-right background holds a dense futuristic oasis city: three slender glass supertowers, the tallest dark-teal central spire crowned by a glowing horizontal cyan elliptical halo, a turquoise left spire with a vertical neon sign reading \u201cOASIS\u201d one letter per line, and a violet-magenta right spire. Two round, tiered, saucer-roofed buildings and many tiny illuminated low-rise structures cluster around their stepped neon-edged bases. Several faint diagonal cyan searchlight beams rise into the sky. Above, a deep navy star-speckled sky gradients through dusty purple and mauve to peach and vivid orange at the horizon; a large slender silver crescent moon hangs in the upper left. In the lower right, an irregular turquoise pool reflects the city. A tall dark-green multi-armed saguaro with a thin pink neon rim stands on its near bank, with one much smaller distant cactus at the far right. An elevated black monorail guideway with glowing golden edges curves from the bottom-right corner toward the city on thin supports; one short sleek dark-teal train sits on its near bend. Warm sunset sand contrasts with cool cyan and magenta neon, atmospheric haze, soft volumetric light, crisp detail."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 186.8,
    "tps_min": 173.0,
    "tps_max": 190.6,
    "ttft": 11.45,
    "seconds": 13.7,
    "out_tokens": 2620
   },
   "value": {
    "out_tokens": 2443,
    "cost": 0.02519,
    "seconds": 12.4,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.91,
    "per_dollar": 476,
    "per_correct_cost": 0.002099,
    "index": 4.1,
    "index_rank": 27
   }
  },
  {
   "id": "kimi-k3-1-pro-highspeed",
   "name": "Kimi K3.1 Pro Highspeed",
   "lab": "Moonshot AI",
   "icon": "logos/kimi-color.svg",
   "released": "2026-10-23",
   "price_in": 5,
   "price_out": 25,
   "vision": true,
   "alpaca": {
    "out_tokens": 24623,
    "cost": 0.61682,
    "seconds": 145.3,
    "finish": "stop",
    "status": "ok",
    "score": 59.4,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 1/4, chest and rump; level 2.00",
     "craft": "level 3.91; none",
     "pace": "0.95 cycles/s (confidence 0.42), 1.62% change per frame",
     "smoothness": "frame change [1.58, 1.6, 1.32], spread 0.19",
     "proportions": "neck 1.38, head 0.62, leg/depth 1.48 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with long upright ears walks in place in front of mountains."
    },
    "setting": null,
    "ratios": {
     "body_len": 201.4,
     "neck_len": 246.9,
     "head_len": 104.6,
     "leg_len": 135,
     "neck_body": 1.381,
     "head_body": 0.619,
     "leg_depth": 1.477
    },
    "smoothness": {
     "changed": [
      1.58,
      1.6,
      1.32
     ],
     "mean": 1.5,
     "spread": 0.19,
     "score": 2
    },
    "pace": {
     "cadence": 0.95,
     "strength": 0.42,
     "mean_change": 1.62,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.77,
    "motion_changed": 1.6,
    "motion_leg": 1.8,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 59.4,
    "record": [
     37,
     25,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 31652,
    "cost": 0.792425,
    "seconds": 173.7,
    "finish": "stop",
    "status": "ok",
    "score": 85.0,
    "criteria": {
     "typography": 8.0,
     "layout": 8.5,
     "colour": 8.5,
     "completeness": 10,
     "originality": 7.5
    },
    "by_judge": {
     "claude-opus-5-5": 82.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, cohesive page: an elegant serif-and-sans pairing, a warm dusk palette, a strong illustrated hero and a well-crafted departure board, though the feature cards and pricing tiers lean on familiar SaaS-template patterns and some small body text is low-contrast.",
     "openai-gpt-6-sol": "A polished, cohesive page with all seven sections and a distinctive illustrated hero, though some small, faint text hurts readability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1343,
    "cost": 0.04036,
    "seconds": 24.7,
    "finish": "stop",
    "status": "ok",
    "score": 67.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 6.0,
     "colour": 6.5,
     "style": 6.5,
     "overall": 6.0
    },
    "by_judge": {
     "claude-opus-5-5": 64.0,
     "openai-gpt-6-sol": 70.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present, though the cloak is purple rather than red and the OASIS sign sits on a tower rather than standing apart; the city sits further right, the figures are larger, the moon is smaller, the sand is more saturated orange, and the sky lacks the original's warm purple-orange dus",
     "openai-gpt-6-sol": "Nearly all defining elements are present, but the traveller, towers, pool and monorail shift noticeably, and the recreation is brighter and sharper than the original."
    },
    "judges": 2,
    "prompt": "Ultra-wide 16:9 cinematic science-fiction matte painting, photorealistic detail, teal-and-orange palette. At twilight, rippled orange desert dunes fill the foreground, with windblown sand and long shadows. On a dune at lower left, seen from behind, stand exactly one shaggy beige-gray llama and one dark-haired person in a flowing ankle-length burgundy cape; both face a distant city. The futuristic oasis city sits center-right: dense low buildings and tiered circular complexes outlined in cyan and magenta, supporting three sleek glass needle skyscrapers. The tallest central teal tower has a brilliant horizontal turquoise neon halo near its tip; the left tower displays the vertical cyan text \u201cOASIS\u201d; the right tower glows violet-pink. Above, a deep navy starry sky gradients through purple and dusty blue to a peach-orange horizon, with a large slender silver crescent moon in the upper left and three diagonal cyan searchlight beams crossing the sky. At lower right, a small sleek cyan train travels on a single elevated golden light-rail track that S-curves from the bottom-right corner toward the city, supported by dark pylons. Behind it lies an irregular luminous turquoise pond. A tall dark-green saguaro cactus with two raised arms and pink neon rim lighting stands in front of the pond at the far right; one tiny distant cactus appears farther right. Atmospheric haze, glowing reflections, dramatic scale, soft cinematic lighting, crisp intricate details, no border."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 94.3,
    "tps_min": 91.0,
    "tps_max": 102.6,
    "ttft": 13.73,
    "seconds": 19.5,
    "out_tokens": 1835
   },
   "value": {
    "out_tokens": 2052,
    "cost": 0.0532,
    "seconds": 8.3,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 5.85,
    "per_dollar": 226,
    "per_correct_cost": 0.004433,
    "index": 3.1,
    "index_rank": 31
   }
  },
  {
   "id": "inkling-2-mini",
   "name": "Inkling 2 Mini",
   "lab": "Thinking Machines",
   "icon": "logos/thinkingmachines.svg",
   "released": "2026-11-24",
   "price_in": 0.12,
   "price_out": 0.5,
   "vision": true,
   "alpaca": {
    "out_tokens": 28767,
    "cost": 0.01440726,
    "seconds": 86.1,
    "finish": "stop",
    "status": "ok",
    "score": 44.3,
    "criteria": {
     "anatomy": 4,
     "craft": 3,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 85.0
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.84",
     "craft": "level 2.80; The oval underside patch has a visible edge against the fleece.",
     "pace": "1.67 cycles/s (confidence 0.46), 2.87% change per frame",
     "smoothness": "frame change [2.87, 3.02, 2.72], spread 0.1",
     "proportions": "neck 0.76, head 0.24, leg/depth 1.31 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a fluffy body walks through a grassy scene beneath clouds and a sun."
    },
    "setting": null,
    "ratios": {
     "body_len": 229.2,
     "neck_len": 148.1,
     "head_len": 48.4,
     "leg_len": 130,
     "neck_body": 0.756,
     "head_body": 0.239,
     "leg_depth": 1.313
    },
    "smoothness": {
     "changed": [
      2.87,
      3.02,
      2.72
     ],
     "mean": 2.87,
     "spread": 0.1,
     "score": 2
    },
    "pace": {
     "cadence": 1.67,
     "strength": 0.46,
     "mean_change": 2.87,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.49,
    "motion_changed": 3.25,
    "motion_leg": 4.72,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 44.3,
    "record": [
     30,
     38,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 29053,
    "cost": 0.01454654,
    "seconds": 75.9,
    "finish": "stop",
    "status": "ok",
    "score": 88.0,
    "criteria": {
     "typography": 8.0,
     "layout": 9.0,
     "colour": 9.0,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 88.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly cohesive, thematic design with excellent use of negative space, a strong color palette evoking the dusk/neon setting, and well-structured, complete sections.",
     "openai-gpt-6-sol": "All required sections are polished and cohesive, though small muted text and familiar card layouts hold it back slightly."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1223,
    "cost": 0.00069142,
    "seconds": 8.6,
    "finish": "stop",
    "status": "ok",
    "score": 62.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 6.0,
     "colour": 6.5,
     "style": 5.0,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 58.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present in roughly similar positions, but the recreation is a stylized digital illustration with a darker, starrier sky, a larger city zoomed in closer, and a different monorail and figure design, whereas the original is a softer photoreal matte painting.",
     "openai-gpt-6-sol": "Nearly every requested element is present, but the towers, traveller, cactus, and track are much larger, making the recreation brighter and less atmospheric than the original."
    },
    "judges": 2,
    "prompt": "Cinematic sci-fi desert panorama at dusk, painting-like digital art, ultra-detailed. Lower-left foreground: wind-rippled orange-brown sand dune ridge descending toward center, deep shadows at bottom-left. Silhouette-like figure standing on ridge with back to viewer: short dark hair, long flowing crimson/red hooded cloak, dark legs, gazing across desert. To figure\u2019s left stands a gray-brown alpaca/llama in profile facing right. Background center-right: futuristic metropolis of glass and steel towers on low podiums, tiered curved crown-like bases with glowing cyan horizontal bands, dozens of small lit-window skyscrapers. Tallest central spire: sleek teal-blue tapered glass tower reaching near sky, ringed around upper-middle by a bright cyan neon halo/ellipse. Left slimmer dark-teal spire with pointed tip; adjacent vertical cyan-outlined neon sign clearly reading \u201cOASIS\u201d downward. Right curved violet-purple blade skyscraper with magenta neon edge. Deep navy starry sky fades through purple and pink to orange-gold horizon; large pale crescent moon upper-left, bright edge on right, dark disc, glowing. Thin cyan searchlight beams shoot upward from city toward top edge on left and right. Lower-right: curved raised monorail track with golden-orange glowing rails and dark supports, sleek silver pod; turquoise lagoon beneath/right of track, large saguaro cactus outlined in pink neon at right, small saguaro farther right background. Warm rim light on dunes, neon reflections, orange haze, high contrast, matte cinematic composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 207.5,
    "tps_min": 204.3,
    "tps_max": 228.3,
    "ttft": 4.27,
    "seconds": 8.5,
    "out_tokens": 1731
   },
   "value": {
    "out_tokens": 7306,
    "cost": 0.00369284,
    "seconds": 18.7,
    "finish": "stop",
    "status": "ok",
    "correct": 11,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     false,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.51,
    "per_dollar": 2979,
    "per_correct_cost": 0.000336,
    "index": 5.7,
    "index_rank": 25
   }
  },
  {
   "id": "hy4",
   "name": "Hy4",
   "lab": "Tencent",
   "icon": "logos/hy4.svg",
   "released": "2026-11-25",
   "price_in": 1.0425,
   "price_out": 3.12625,
   "vision": false,
   "alpaca": {
    "out_tokens": 23310,
    "cost": 0.07306992000000001,
    "seconds": 257.5,
    "finish": "stop",
    "status": "ok",
    "score": 30.0,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 1.98",
     "craft": "level 3.63; No distinct contact shadow is visible beneath the hooves.",
     "pace": "1.33 cycles/s (confidence 0.41), 1.74% change per frame",
     "smoothness": "frame change [2.21, 1.58, 2.2], spread 0.32",
     "proportions": "neck 1.16, head 0.57, leg/depth 3.24 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca wearing a pink blanket walks across a grassy scene beneath a pastel sky."
    },
    "setting": null,
    "ratios": {
     "body_len": 126.9,
     "neck_len": 133.9,
     "head_len": 58.0,
     "leg_len": 180,
     "neck_body": 1.157,
     "head_body": 0.574,
     "leg_depth": 3.236
    },
    "smoothness": {
     "changed": [
      2.21,
      1.58,
      2.2
     ],
     "mean": 2.0,
     "spread": 0.32,
     "score": 2
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.41,
     "mean_change": 1.74,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.24,
    "motion_changed": 2.98,
    "motion_leg": 5.03,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 30.0,
    "record": [
     20,
     48,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 26815,
    "cost": 0.08400136375,
    "seconds": 244.2,
    "finish": "stop",
    "status": "ok",
    "score": 83.0,
    "criteria": {
     "typography": 8.0,
     "layout": 7.5,
     "colour": 8.5,
     "completeness": 10,
     "originality": 7.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 86.0,
     "openai-gpt-6-sol": 80.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "Strong synthwave/outrun aesthetic with excellent colour execution, clear hierarchy, and all required sections present.",
     "openai-gpt-6-sol": "A cohesive neon-desert design includes every required section, but oversized vertical gaps and faint secondary text weaken its polish."
    },
    "judges": 2
   },
   "recreate": {
    "status": "no vision",
    "error": "This model cannot take image input."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 84.0,
    "tps_min": 83.5,
    "tps_max": 87.0,
    "ttft": 133.02,
    "seconds": 136.4,
    "out_tokens": 11463
   },
   "value": {
    "out_tokens": 7879,
    "cost": 0.024962196250000002,
    "seconds": 109.2,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.52,
    "per_dollar": 481,
    "per_correct_cost": 0.00208,
    "index": 2.3,
    "index_rank": 33
   }
  },
  {
   "id": "gemini-4-neon",
   "name": "Gemini 4 Neon",
   "lab": "Google",
   "icon": "logos/gemini-color.svg",
   "released": "2026-11-19",
   "price_in": 3.75,
   "price_out": 18.75,
   "vision": true,
   "alpaca": {
    "out_tokens": 25241,
    "cost": 0.47403,
    "seconds": 203.4,
    "finish": "stop",
    "status": "ok",
    "score": 78.8,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 77.5
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 2.00",
     "craft": "level 3.95; none",
     "pace": "0.95 cycles/s (confidence 0.45), 7.74% change per frame",
     "smoothness": "frame change [8.27, 8.8, 7.91], spread 0.11",
     "proportions": "neck 1.17, head 0.42, leg/depth 1.93 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a fluffy body, long neck, pointed ears, and a small tail walks along a path in front of hills and mountains."
    },
    "setting": null,
    "ratios": {
     "body_len": 172.5,
     "neck_len": 186.8,
     "head_len": 67.3,
     "leg_len": 170,
     "neck_body": 1.168,
     "head_body": 0.42,
     "leg_depth": 1.932
    },
    "smoothness": {
     "changed": [
      8.27,
      8.8,
      7.91
     ],
     "mean": 8.33,
     "spread": 0.11,
     "score": 4
    },
    "pace": {
     "cadence": 0.95,
     "strength": 0.45,
     "mean_change": 7.74,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 4.15,
    "motion_changed": 10.36,
    "motion_leg": 15.24,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 78.8,
    "record": [
     51,
     13,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 36380,
    "cost": 0.6828,
    "seconds": 302.9,
    "finish": "stop",
    "status": "ok",
    "score": 83.0,
    "criteria": {
     "typography": 8.0,
     "layout": 7.5,
     "colour": 8.0,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "claude-opus-5-5": 80.0,
     "openai-gpt-6-sol": 86.0
    },
    "notes": {
     "claude-opus-5-5": "A polished dark sleeper-train page with strong sans/italic-serif/mono hierarchy, a cohesive amber-and-neon palette and every required section well executed, though the route-map labels collide at the Mirage Causeway/Vespera end and the overall structure follows a familiar premium-SaaS template.",
     "openai-gpt-6-sol": "A distinctive, complete page with strong visual hierarchy, though some small, low-contrast text and overlapping route labels reduce readability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1227,
    "cost": 0.0276975,
    "seconds": 15.4,
    "finish": "stop",
    "status": "ok",
    "score": 62.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 6.0,
     "colour": 6.0,
     "style": 5.5,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 60.0,
     "openai-gpt-6-sol": 64.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present, but the recreation shifts the city right and enlarges it, puts the moon higher with a darker lit side, makes the figures and cactus much larger with an extra cacti cluster and flying craft, and uses a more saturated, illustrative purple-pink style instead of the origina",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the towers, traveller, alpaca, cactus and track differ noticeably in scale or placement, and the recreation is sharper and more neon-saturated."
    },
    "judges": 2,
    "prompt": "Cinematic sci-fi digital art of a desert at twilight. In the lower left on a wind-swept sand dune ridge, a man in a dark red cloak stands from behind next to a fluffy brown llama, facing a futuristic city. On the lower right, a large green saguaro cactus outlined in glowing pink neon stands near a smaller cactus and a turquoise oasis pond. A curved, orange-lit elevated monorail carrying a sleek train winds from the bottom right toward the city. Center-right rises a futuristic metropolis with three giant tapered skyscrapers: the tallest middle spire features a glowing cyan neon halo ring, the left tower has a vertical cyan sign reading \"OASIS\", and the right tower glows purple. Diagonal cyan searchlights shoot skyward from the illuminated city base. The starry sky fades from deep dark blue to purple and warm orange at the horizon, with a giant crescent moon in the upper left."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 113.5,
    "tps_min": 109.4,
    "tps_max": 114.8,
    "ttft": 46.23,
    "seconds": 49.9,
    "out_tokens": 5724
   },
   "value": {
    "out_tokens": 8588,
    "cost": 0.16238625,
    "seconds": 73.1,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.4,
    "per_dollar": 74,
    "per_correct_cost": 0.013532,
    "index": 0.9,
    "index_rank": 39
   }
  },
  {
   "id": "openai-gpt-62-astra",
   "name": "GPT-6.2 Astra",
   "lab": "OpenAI",
   "icon": "logos/openai.svg",
   "released": "2026-11-17",
   "price_in": 8,
   "price_out": 40,
   "vision": true,
   "alpaca": {
    "out_tokens": 11986,
    "cost": 0.480784,
    "seconds": 247.4,
    "finish": "stop",
    "status": "ok",
    "score": 83.3,
    "criteria": {
     "anatomy": 2,
     "craft": 2,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 62.5
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 1.96",
     "craft": "level 1.99; A rear leg segment has a visible gap below the rump in some frames.",
     "pace": "1.67 cycles/s (confidence 0.42), 3.51% change per frame",
     "smoothness": "frame change [3.18, 3.86, 3.56], spread 0.19",
     "proportions": "neck 1.61, head 0.68, leg/depth 2.11 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a patterned blanket walks in place on a sandy path against a mountain backdrop."
    },
    "setting": null,
    "ratios": {
     "body_len": 153.1,
     "neck_len": 218.9,
     "head_len": 87.1,
     "leg_len": 140,
     "neck_body": 1.612,
     "head_body": 0.676,
     "leg_depth": 2.114
    },
    "smoothness": {
     "changed": [
      3.18,
      3.86,
      3.56
     ],
     "mean": 3.54,
     "spread": 0.19,
     "score": 4
    },
    "pace": {
     "cadence": 1.67,
     "strength": 0.42,
     "mean_change": 3.51,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.59,
    "motion_changed": 3.62,
    "motion_leg": 6.13,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 83.3,
    "record": [
     54,
     10,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 13227,
    "cost": 0.53024,
    "seconds": 240.9,
    "finish": "stop",
    "status": "ok",
    "score": 90.0,
    "criteria": {
     "typography": 9.0,
     "layout": 8.5,
     "colour": 9.0,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "claude-opus-5-5": 88.0,
     "openai-gpt-6-sol": 92.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, cohesive page: tight grotesk headlines with italic serif accents, monospace timetable details, a dusk palette of peach and lime on near-black broken by a cream timetable band, and all seven sections well formed, though the features strip feels slightly cramped and the testimonial area le",
     "openai-gpt-6-sol": "A polished, distinctive rail-themed page with clear hierarchy, cohesive colour, and all seven requested sections fully formed."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 307,
    "cost": 0.021704,
    "seconds": 13.2,
    "finish": "stop",
    "status": "ok",
    "score": 67.0,
    "criteria": {
     "subjects": 8.0,
     "layout": 6.5,
     "colour": 6.5,
     "style": 6.5,
     "overall": 6.0
    },
    "by_judge": {
     "claude-opus-5-5": 64.0,
     "openai-gpt-6-sol": 70.0
    },
    "notes": {
     "claude-opus-5-5": "All the key elements are present in roughly the right places, but the recreation differs in several ways: a larger near-full moon instead of a thin crescent, a dull brown cloak rather than red, an oversized cactus with only a faint neon outline, a muted sky without the vivid orange horizon glow, and",
     "openai-gpt-6-sol": "Nearly all key subjects are present, but the cactus is much larger, the tower ring and monorail have shifted, and the recreation has brighter, broader beams."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic science-fiction digital matte painting. Rolling copper-orange desert dunes fill the lower half, fine parallel wind ripples across the sunlit foreground ridge, deep violet-brown shadows on its left slope, wisps of blowing sand. On the crest at left quarter stand one dark-haired traveler seen from behind, wearing a long burgundy cloak and dark boots, and one smaller shaggy brown llama immediately to their left, both gazing toward the distant city, long shadows stretching lower left. Center-right horizon: futuristic oasis metropolis, clustered low illuminated buildings and broad stepped circular terraces edged in turquoise light. Three dominant tapered glass spires: left teal blade with a cyan outlined vertical sign reading \u201cOASIS\u201d in white letters stacked top to bottom; much taller central needle reaching nearly to the top edge, encircled near its tip by a brilliant horizontal cyan elliptical halo; right slender magenta-lit blade. Pale teal searchlight beams fan upward. Sky grades from star-speckled midnight navy overhead through dusky lavender to glowing peach-gold at the right horizon. Huge dim planetary disk upper left, slender pale crescent along lower-right rim. Golden-lit elevated monorail on slim pillars sweeps from lower right in an S-curve toward the city, one sleek blue train on the near bend. Turquoise pool lower right behind track; tall dark green multiarmed saguaro outlined in neon pink dominates right foreground, one tiny cactus farther right. Atmospheric, softly luminous, richly detailed."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 37.9,
    "tps_min": 35.8,
    "tps_max": 39.2,
    "ttft": 5.39,
    "seconds": 17.8,
    "out_tokens": 688
   },
   "value": {
    "out_tokens": 419,
    "cost": 0.019152,
    "seconds": 8.0,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 28.64,
    "per_dollar": 627,
    "per_correct_cost": 0.001596,
    "index": 11.3,
    "index_rank": 16
   }
  },
  {
   "id": "openai-gpt-62-astra-pro",
   "name": "GPT-6.2 Astra Pro",
   "lab": "OpenAI",
   "icon": "logos/openai.svg",
   "released": "2026-11-17",
   "price_in": 8,
   "price_out": 40,
   "vision": true,
   "alpaca": {
    "out_tokens": 24762,
    "cost": 1.192912,
    "seconds": 299.7,
    "finish": "stop",
    "status": "ok",
    "score": 92.9,
    "criteria": {
     "anatomy": 3,
     "craft": 3,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 81.2
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.47",
     "craft": "level 2.96; Faint vertical seams appear in the foreground grass band.",
     "pace": "1.33 cycles/s (confidence 0.52), 4.79% change per frame",
     "smoothness": "frame change [4.81, 5.13, 5.03], spread 0.06",
     "proportions": "neck 1.14, head 0.66, leg/depth 2.80 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream alpaca wearing a patterned blanket walks to the right along a sandy path with mountains and a low sun behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 155.0,
     "neck_len": 176.1,
     "head_len": 94.9,
     "leg_len": 200,
     "neck_body": 1.136,
     "head_body": 0.662,
     "leg_depth": 2.797
    },
    "smoothness": {
     "changed": [
      4.81,
      5.13,
      5.03
     ],
     "mean": 4.99,
     "spread": 0.06,
     "score": 4
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.52,
     "mean_change": 4.79,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.46,
    "motion_changed": 6.24,
    "motion_leg": 11.15,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 92.9,
    "record": [
     64,
     4,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 29907,
    "cost": 1.439272,
    "seconds": 296.5,
    "finish": "stop",
    "status": "ok",
    "score": 85.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 8.0,
     "completeness": 9.5,
     "originality": 8.0
    },
    "by_judge": {
     "claude-opus-5-5": 80.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, cohesive editorial take: serif display type with mono labels, a warm dusk palette, a strong illustrated hero and a well-crafted timetable and fare cards. It still leans on a familiar premium-template structure, and the 'neon city' theme is muted rather than truly electric.",
     "openai-gpt-6-sol": "A polished, distinctive rail-travel page with every required section; the muted city illustration does not quite deliver the promised neon atmosphere."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 960,
    "cost": 0.075568,
    "seconds": 23.5,
    "finish": "stop",
    "status": "ok",
    "score": 70.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 6.0,
     "colour": 7.0,
     "style": 7.5,
     "overall": 6.0
    },
    "by_judge": {
     "claude-opus-5-5": 70.0,
     "openai-gpt-6-sol": 70.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present, but the cloak reads more purple than red, the searchlights are short fanned beams rather than long sky-spanning shafts, the cactus and pool have shifted to the lower centre with the monorail track curving differently, and the horizon lacks the original's strong orange g",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the cactus, traveller, pool and monorail track shift noticeably, and the recreation has flatter lighting."
    },
    "judges": 2,
    "prompt": "Wide 1.79:1 cinematic science-fiction digital matte painting. Rolling burnt-orange desert dunes at twilight, fine wind-rippled sand, wisps of blowing dust. A sunlit dune crest runs diagonally from left mid-foreground toward the bottom right. On its left third, seen from behind, one dark-haired traveler in a long flowing burgundy cloak and dark boots stands looking toward the city, one shaggy brown llama immediately to their left; long shadows stretch toward lower left. Center-right on the horizon, a futuristic oasis metropolis: low densely packed illuminated buildings surrounding broad stacked circular terraces edged in turquoise. Three dominant tapered skyscrapers: a slender teal left spire bearing a glowing rectangular cyan sign reading \u201cOASIS\u201d vertically, one letter per line; a much taller needle-like glass central tower encircled near its tip by a brilliant horizontal elliptical cyan halo; a slender violet-lit right spire. Faint turquoise searchlight beams fan into the sky. At right a slender elevated monorail on spaced pylons, amber-lit edges, snakes from the lower-right corner around a bend toward the city, one small segmented teal train on the near curve. Giant dark green multiarmed saguaro outlined in pink light at right foreground beside a luminous turquoise pool, one smaller cactus beyond. Vast sparsely starred navy sky fading through lavender to peach-orange at the right horizon. Huge dim planetary disk upper left with pale crescent along lower-right rim. Atmospheric haze, warm grazing light, cool neon accents."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 54.3,
    "tps_min": 53.8,
    "tps_max": 56.6,
    "ttft": 41.12,
    "seconds": 41.3,
    "out_tokens": 2221
   },
   "value": {
    "out_tokens": 1083,
    "cost": 0.071656,
    "seconds": 16.8,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 11.08,
    "per_dollar": 167,
    "per_correct_cost": 0.005971,
    "index": 3.6,
    "index_rank": 29
   }
  },
  {
   "id": "openai-gpt-62-sol",
   "name": "GPT-6.2 Sol",
   "lab": "OpenAI",
   "icon": "logos/openai.svg",
   "released": "2026-11-17",
   "price_in": 2,
   "price_out": 10,
   "vision": true,
   "alpaca": {
    "out_tokens": 13157,
    "cost": 0.131906,
    "seconds": 205.9,
    "finish": "stop",
    "status": "ok",
    "score": 91.4,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 100.0
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.71",
     "craft": "level 3.96; none",
     "pace": "1.67 cycles/s (confidence 0.32), 3.42% change per frame",
     "smoothness": "frame change [3.4, 3.09, 3.95], spread 0.25",
     "proportions": "neck 0.86, head 0.42, leg/depth 1.37 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "An alpaca walks to the right along a sandy path with purple mountains and a low sun behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 218.1,
     "neck_len": 188.7,
     "head_len": 88.5,
     "leg_len": 142,
     "neck_body": 0.865,
     "head_body": 0.42,
     "leg_depth": 1.368
    },
    "smoothness": {
     "changed": [
      3.4,
      3.09,
      3.95
     ],
     "mean": 3.48,
     "spread": 0.25,
     "score": 4
    },
    "pace": {
     "cadence": 1.67,
     "strength": 0.32,
     "mean_change": 3.42,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.59,
    "motion_changed": 3.79,
    "motion_leg": 6.77,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 91.4,
    "record": [
     63,
     5,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 14180,
    "cost": 0.14209,
    "seconds": 192.3,
    "finish": "stop",
    "status": "ok",
    "score": 87.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "claude-opus-5-5": 82.0,
     "openai-gpt-6-sol": 92.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, cohesive dusk-palette page with elegant serif display type, a strong illustrated hero and every required section well formed, though the section structure and pricing cards follow a fairly familiar premium-template pattern.",
     "openai-gpt-6-sol": "A polished, distinctive page with every requested section; some small secondary text is faint against the dark background."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 439,
    "cost": 0.006746,
    "seconds": 12.6,
    "finish": "stop",
    "status": "ok",
    "score": 72.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 7.0,
     "colour": 7.0,
     "style": 7.0,
     "overall": 6.5
    },
    "by_judge": {
     "claude-opus-5-5": 66.0,
     "openai-gpt-6-sol": 78.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present in broadly matching positions, but the traveller's cloak is muted purple rather than red, the animal reads as a llama, the sky lacks the strong orange horizon glow, and the rendering is more illustrative and less photographic than the original.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the traveller, alpaca, cactus and monorail are larger or shifted, and the recreation has a cooler, sharper look."
    },
    "judges": 2,
    "prompt": "Cinematic 16:9 sci-fi concept art, viewed from a desert dune at twilight. Wind-rippled copper-orange sand fills the foreground, with deep violet-brown hollows and fine sand drifting off the crests. On the left foreground ridge, one short-haired traveler seen from behind wears a long dark burgundy cloak and boots; immediately to their left stands one shaggy brown llama, ears upright. Both face the distant city and cast long shadows toward the lower left.\n\nCenter-right on the horizon, a futuristic metropolis rises from layered, saucer-like terraces edged in cyan, surrounded by smaller buildings with amber windows. Three tapering glass spires dominate: the tallest in the middle, encircled near its tip by a brilliant horizontal cyan halo; a shorter teal spire on the left bearing a vertical cyan sign reading \u201cOASIS\u201d top to bottom; and a shorter purple spire on the right edged in magenta. Thin turquoise searchlight beams fan into the sky.\n\nAn elevated, gold-lit monorail on slender dark pylons enters from the bottom right, bends left, then sweeps back toward the city. One sleek blue-silver train with dark windows rounds the near bend. Behind the track at lower right lies a glowing turquoise oasis pool. A huge ribbed dark-green saguaro with three raised arms and a hot-pink neon outline stands in front of the water; one tiny cactus stands on the far bank.\n\nSparse stars, a huge crescent moon lit along its lower-right rim in the upper left, and a navy-to-mauve sky fading to amber at the right horizon. Atmospheric, finely detailed digital matte painting."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 39.6,
    "tps_min": 39.4,
    "tps_max": 42.5,
    "ttft": 4.78,
    "seconds": 17.8,
    "out_tokens": 749
   },
   "value": {
    "out_tokens": 440,
    "cost": 0.004998,
    "seconds": 8.5,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 27.27,
    "per_dollar": 2401,
    "per_correct_cost": 0.000416,
    "index": 21.7,
    "index_rank": 6
   }
  },
  {
   "id": "openai-gpt-62-sol-pro",
   "name": "GPT-6.2 Sol Pro",
   "lab": "OpenAI",
   "icon": "logos/openai.svg",
   "released": "2026-11-17",
   "price_in": 2,
   "price_out": 10,
   "vision": true,
   "alpaca": {
    "out_tokens": 25130,
    "cost": 0.302118,
    "seconds": 241.6,
    "finish": "stop",
    "status": "ok",
    "score": 92.9,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 1,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 85.0
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.55",
     "craft": "level 3.66; No distinct contact shadow is visible beneath the hooves.",
     "pace": "0.0 cycles/s (confidence 0), 2.17% change per frame",
     "smoothness": "frame change [2.67, 2.0, 2.19], spread 0.29",
     "proportions": "neck 1.18, head 0.50, leg/depth 1.65 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with upright ears and a small tail moves its legs against a pastel mountain scene."
    },
    "setting": null,
    "ratios": {
     "body_len": 201.3,
     "neck_len": 194.2,
     "head_len": 84.1,
     "leg_len": 163,
     "neck_body": 1.177,
     "head_body": 0.497,
     "leg_depth": 1.653
    },
    "smoothness": {
     "changed": [
      2.67,
      2.0,
      2.19
     ],
     "mean": 2.29,
     "spread": 0.29,
     "score": 2
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0,
     "mean_change": 2.17,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.11,
    "motion_changed": 2.64,
    "motion_leg": 3.73,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 92.9,
    "record": [
     64,
     4,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 27528,
    "cost": 0.33157,
    "seconds": 215.2,
    "finish": "stop",
    "status": "ok",
    "score": 85.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 8.5,
     "completeness": 9.5,
     "originality": 7.5
    },
    "by_judge": {
     "claude-opus-5-5": 80.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "claude-opus-5-5": "A polished synthwave-dusk design: the tight grotesk headlines pair well with the italic serif and mono labels, and the hero illustration is strong, but the features strip is undersized, the timetable has a lot of dead space in the fares column, and the overall structure follows a familiar premium-te",
     "openai-gpt-6-sol": "A polished, complete page with a distinctive illustrated hero, though some small text is subdued and the pricing cards follow a familiar pattern."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 2484,
    "cost": 0.034864,
    "seconds": 37.4,
    "finish": "stop",
    "status": "ok",
    "score": 62.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 5.5,
     "colour": 7.0,
     "style": 5.0,
     "overall": 5.0
    },
    "by_judge": {
     "claude-opus-5-5": 62.0,
     "openai-gpt-6-sol": 62.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present. However, the recreation uses a more illustrated, cartoonish style, enlarges and reframes the traveller and alpaca, and moves the cactus, pool and monorail toward the centre-right, so the composition and feel differ noticeably from the photoreal original.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the traveller, alpaca, cactus, pool, and track shift substantially, and the recreation is sharper and more stylized."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic sci-fi concept art, viewed from a desert dune at twilight. Wind-rippled copper sand fills the foreground, with deep violet shadows, drifting sand and a bright ridge sloping toward the lower right. On the left ridge, one short-haired traveler in a long dark burgundy cloak and boots stands with their back to us, a shaggy brown llama immediately to their left. Both face the distant city and cast long shadows toward the lower left.\n\nCenter-right on the horizon, a futuristic metropolis rises from layered dunes: warm speckled windows, low rectangular buildings and broad stacked circular terraces edged in turquoise. Exactly three dominant tapered glass spires: the tallest in the middle, almost reaching the top, with a brilliant horizontal cyan halo around its upper tip; a shorter teal spire on the left with a boxed cyan neon sign reading \u201cOASIS,\u201d one letter per line; a shorter violet spire on the right edged in magenta. Slender teal searchlight beams fan upward behind them.\n\nAn elevated monorail on thin dark supports curves from the city around a luminous turquoise pool in the lower right, then sweeps out through the bottom-right edge. Twin amber rail lights and one sleek teal train on the near bend. A huge ribbed saguaro outlined in pink neon stands before the pool at right, with one tiny cactus beyond it. A large pale crescent moon in the upper left, lit along its lower-right rim; sparse stars in a navy sky fading through lavender to apricot-gold at the horizon."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 57.6,
    "tps_min": 54.9,
    "tps_max": 62.7,
    "ttft": 35.33,
    "seconds": 35.4,
    "out_tokens": 1953
   },
   "value": {
    "out_tokens": 1189,
    "cost": 0.019178,
    "seconds": 14.5,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 10.09,
    "per_dollar": 626,
    "per_correct_cost": 0.001598,
    "index": 6.7,
    "index_rank": 24
   }
  },
  {
   "id": "e2ee-kimi-k3-1-pro-p",
   "name": "Kimi K3.1 Pro (E2EE)",
   "lab": "Moonshot AI",
   "icon": "logos/kimi-color.svg",
   "released": "2026-11-17",
   "price_in": 2.5,
   "price_out": 12.5,
   "vision": true,
   "alpaca": {
    "out_tokens": 27196,
    "cost": 0.3405725,
    "seconds": 408.6,
    "finish": "stop",
    "status": "ok",
    "score": 65.6,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 92.5
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.50",
     "craft": "level 3.95; none",
     "pace": "1.67 cycles/s (confidence 0.65), 1.57% change per frame",
     "smoothness": "frame change [1.62, 1.41, 1.66], spread 0.16",
     "proportions": "neck 1.10, head 0.52, leg/depth 1.61 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a fluffy body and long neck walks along a path in a mountain scene."
    },
    "setting": null,
    "ratios": {
     "body_len": 233.2,
     "neck_len": 199.1,
     "head_len": 94.1,
     "leg_len": 166,
     "neck_body": 1.1,
     "head_body": 0.52,
     "leg_depth": 1.607
    },
    "smoothness": {
     "changed": [
      1.62,
      1.41,
      1.66
     ],
     "mean": 1.57,
     "spread": 0.16,
     "score": 2
    },
    "pace": {
     "cadence": 1.67,
     "strength": 0.65,
     "mean_change": 1.57,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.8,
    "motion_changed": 1.68,
    "motion_leg": 2.66,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 65.6,
    "record": [
     41,
     21,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 30214,
    "cost": 0.3782375,
    "seconds": 469.2,
    "finish": "stop",
    "status": "ok",
    "score": 84.0,
    "criteria": {
     "typography": 8.0,
     "layout": 7.5,
     "colour": 8.5,
     "completeness": 9.5,
     "originality": 8.5
    },
    "by_judge": {
     "claude-opus-5-5": 80.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "claude-opus-5-5": "A polished, atmospheric editorial design with strong serif hierarchy, a distinctive illustrated hero and a cohesive dusk palette, but a visible 'Skip to content' link overlaps the nav logo, and some tiny grey meta text has weak contrast.",
     "openai-gpt-6-sol": "A distinctive, fully formed page with a cohesive desert-night palette, held back by tiny low-contrast text and a visible skip link obscuring the logo."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1179,
    "cost": 0.01813,
    "seconds": 108.4,
    "finish": "stop",
    "status": "ok",
    "score": 64.0,
    "criteria": {
     "subjects": 7.5,
     "layout": 6.5,
     "colour": 5.5,
     "style": 7.0,
     "overall": 5.5
    },
    "by_judge": {
     "claude-opus-5-5": 58.0,
     "openai-gpt-6-sol": 70.0
    },
    "notes": {
     "claude-opus-5-5": "All key elements are present, but the moon is a large gibbous disc instead of a thin crescent, the alpaca reads as a llama, the city adds saucer-like buildings and a winding road, the figures are larger and closer, and the sky is warmer and hazier than the original's deep blue-purple dusk.",
     "openai-gpt-6-sol": "Most elements are present and similarly placed, but the moon, traveller and alpaca, tower positions, and warmer lighting make the recreation visibly different."
    },
    "judges": 2,
    "prompt": "A wide 16:9 cinematic science-fiction desert landscape, highly detailed digital matte painting with realistic atmospheric lighting. Rolling orange sand dunes fill the foreground, with fine ripple patterns, windblown dust, and long soft shadows. On the left dune crest, seen from behind and facing the distant city, stand one short-haired man in a flowing dark burgundy cloak and one shaggy tawny-gray llama; the llama is left of the man, its ears upright. A pale sand trail curves from them toward the city.\n\nThe futuristic oasis city occupies the center-right background: a dense cluster of small buildings beneath broad, tiered, saucer-like structures and three slender twisting glass supertowers. The tallest central teal tower tapers to a needle and has a brilliant horizontal cyan halo ring near its summit. The left tower glows turquoise and bears the vertical neon text \u201cOASIS\u201d in capital letters; the right tower is outlined in violet and magenta. Subtle teal searchlight beams angle into the sky.\n\nUpper left hangs an enormous silver crescent moon with its shadowed disk faintly visible. The star-speckled navy sky gradients through dusty purple and peach to a glowing orange horizon.\n\nAt lower right, an irregular turquoise oasis pool sits behind a tall multi-armed saguaro cactus edged in vivid pink neon; one tiny distant cactus stands farther right. A sleek small blue-gray train travels on an elevated golden illuminated monorail track that curves from the bottom-right foreground back toward the city, supported by thin dark posts. Warm sunset light contrasts with cyan, turquoise, and magenta neon."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 57.7,
    "tps_min": 14.3,
    "tps_max": 67.8,
    "ttft": 53.11,
    "seconds": 57.7,
    "out_tokens": 3123
   },
   "value": {
    "out_tokens": 3038,
    "cost": 0.038925,
    "seconds": 60.0,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 3.95,
    "per_dollar": 308,
    "per_correct_cost": 0.003244,
    "index": 3.0,
    "index_rank": 32
   }
  },
  {
   "id": "deepseek-v4-1-flash-1017",
   "name": "DeepSeek v4.1 Flash (1017)",
   "lab": "DeepSeek",
   "icon": "logos/deepseek-color.svg",
   "released": "2026-10-17",
   "price_in": 0.22,
   "price_out": 0.89,
   "vision": true,
   "alpaca": {
    "out_tokens": 39669,
    "cost": 0.0476616,
    "seconds": 257.8,
    "finish": "stop",
    "status": "ok",
    "score": 23.6,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 62.5
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.90",
     "craft": "level 3.94; none",
     "pace": "3.33 cycles/s (confidence 0.7), 2.21% change per frame",
     "smoothness": "frame change [2.43, 2.37, 2.31], spread 0.05",
     "proportions": "neck 1.21, head 0.59, leg/depth 2.46 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored, woolly alpaca with pointed ears walks in a grassy scene beneath a blue sky."
    },
    "setting": null,
    "ratios": {
     "body_len": 140.0,
     "neck_len": 155.7,
     "head_len": 76.3,
     "leg_len": 180,
     "neck_body": 1.209,
     "head_body": 0.592,
     "leg_depth": 2.455
    },
    "smoothness": {
     "changed": [
      2.43,
      2.37,
      2.31
     ],
     "mean": 2.37,
     "spread": 0.05,
     "score": 2
    },
    "pace": {
     "cadence": 3.33,
     "strength": 0.7,
     "mean_change": 2.21,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.9,
    "motion_changed": 3.2,
    "motion_leg": 5.21,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 23.6,
    "record": [
     16,
     54,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 45019,
    "cost": 0.054074699999999996,
    "seconds": 266.5,
    "finish": "stop",
    "status": "ok",
    "score": 89.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 86.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly cohesive and atmospheric design with excellent use of typography and subtle glowing elements to match the neon desert brief.",
     "openai-gpt-6-sol": "A polished, complete page with a distinctive illustrated hero, though some small, low-contrast text and familiar neon-gradient styling hold it back."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 896,
    "cost": 0.0012681,
    "seconds": 9.8,
    "finish": "stop",
    "status": "ok",
    "score": 67.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 6.0,
     "colour": 6.5,
     "style": 6.5,
     "overall": 5.5
    },
    "by_judge": {
     "claude-opus-5-5": 68.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "claude-opus-5-5": "Every element is present. However, the recreation makes the city much larger and more central, adds extra searchlight beams, moves the monorail and pool to the foreground centre, makes the moon smaller, and uses a more saturated illustrative look instead of the original's softer photoreal haze, so i",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the enlarged towers and figures, repositioned track, and brighter saturation make the recreation visibly different."
    },
    "judges": 2,
    "prompt": "Wide 16:9 sci-fi digital painting of a desert oasis at twilight. Foreground left: a silhouetted person in a long crimson cloak stands beside a light-brown woolly llama on a rolling orange sand dune, both facing away toward a distant futuristic city. Center background: a glowing cyberpunk metropolis with three dominant tapering glass towers\u2014tallest central spire encircled by a floating neon-cyan ring, left tower with vertical cyan neon sign reading \u201cOASIS,\u201d right tower edged in magenta neon\u2014rising from a tiered, circular mega-structure with horizontal cyan light bands and dense city lights. Several diagonal cyan and green light beams shoot upward from the city. Sky gradient from deep starry navy at top through violet and pink to warm orange near the horizon; large pale crescent moon upper left. Right foreground: a tall saguaro cactus outlined in neon pink, a smaller cactus further right, and a glowing turquoise pool. A curving elevated transit track with neon yellow-orange edge lighting sweeps from lower right toward the city, carrying one small blue-teal train. Sand dunes with wind-sculpted ridges and dust haze. Composition emphasizes tiny travelers dwarfed by the luminous city; cinematic lighting, neon reflections, concept-art style, crisp details, volumetric glow."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 90.2,
    "tps_min": 88.4,
    "tps_max": 90.5,
    "ttft": 6.7,
    "seconds": 11.0,
    "out_tokens": 992
   },
   "value": {
    "out_tokens": 2522,
    "cost": 0.0031242,
    "seconds": 18.8,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.76,
    "per_dollar": 3841,
    "per_correct_cost": 0.00026,
    "index": 11.4,
    "index_rank": 15
   }
  },
  {
   "id": "claude-opus-5-5",
   "name": "Claude Opus 5.5",
   "lab": "Anthropic",
   "icon": "logos/claude-color.svg",
   "released": "2026-09-18",
   "price_in": 4,
   "price_out": 20,
   "vision": true,
   "alpaca": {
    "out_tokens": 27683,
    "cost": 0.554708,
    "seconds": 285.7,
    "finish": "stop",
    "status": "ok",
    "score": 48.4,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 2.00",
     "craft": "level 3.98; none",
     "pace": "0.0 cycles/s (confidence 0.17), 5.46% change per frame",
     "smoothness": "frame change [5.51, 5.69, 6.0], spread 0.09",
     "proportions": "neck 1.17, head 0.42, leg/depth 1.81 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks to the right along a dirt path, with hills, clouds, and a sun behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 192.5,
     "neck_len": 186.8,
     "head_len": 67.3,
     "leg_len": 160,
     "neck_body": 1.165,
     "head_body": 0.42,
     "leg_depth": 1.815
    },
    "smoothness": {
     "changed": [
      5.51,
      5.69,
      6.0
     ],
     "mean": 5.73,
     "spread": 0.09,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.17,
     "mean_change": 5.46,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.46,
    "motion_changed": 6.7,
    "motion_leg": 11.85,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 48.4,
    "record": [
     29,
     31,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 44651,
    "cost": 0.893916,
    "seconds": 381.3,
    "finish": "stop",
    "status": "ok",
    "score": 91.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 9.0,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed design with a strong, cohesive theme, excellent typography, and a well-structured layout that perfectly captures the brief's atmosphere.",
     "openai-gpt-6-sol": "A distinctive, polished page with all seven sections present; tiny, low-contrast secondary text slightly limits readability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 502,
    "cost": 0.015252,
    "seconds": 7.6,
    "finish": "stop",
    "status": "ok",
    "score": 75.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 7.0,
     "colour": 8.0,
     "style": 7.0,
     "overall": 6.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 78.0,
     "openai-gpt-6-sol": 72.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all the key elements but alters their proportions, details, and exact placement, resulting in a similar but distinct image.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the towers and moon shift noticeably, while the city, dunes, and monorail differ in scale and detail."
    },
    "judges": 2,
    "prompt": "Wide cinematic digital painting of a futuristic desert city at twilight. Center: a cluster of three tall tapering glass skyscrapers. The tallest, in the middle, is crowned by a glowing cyan neon halo ring. To its left is a teal-lit spire with a vertical cyan neon sign reading \"OASIS\". To its right is a violet/magenta-glowing spire. At their bases sit tiered, saucer-like domed buildings and a dense low skyline of small lit towers. Four thin teal searchlight beams fan up into the sky from the city.\n\nThe sky is a gradient from deep navy with scattered stars at the top to purple, then warm orange glow at the horizon on the right. In the upper left hangs a huge pale crescent moon.\n\nForeground left: a person in a long flowing red-maroon cloak stands on a sand ridge, seen from behind, gazing toward the city. Beside them on the left stands a shaggy fluffy alpaca. Wind blows wisps of sand off the rippled orange dunes.\n\nRight side: a sleek white monorail train glides along an elevated curving track lined with warm golden lights, winding from the city toward the foreground lower right. Behind it is a turquoise oasis pool. On the far right stands a tall saguaro cactus outlined in pink neon, with a smaller cactus in the distance.\n\nWarm golden sand contrasts with cool teal and violet neon. Retro-futurist sci-fi concept art with soft atmospheric haze and a 16:9 composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 86.6,
    "tps_min": 84.4,
    "tps_max": 89.4,
    "ttft": 3.64,
    "seconds": 13.4,
    "out_tokens": 1160
   },
   "value": {
    "out_tokens": 831,
    "cost": 0.01832,
    "seconds": 8.0,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 14.44,
    "per_dollar": 655,
    "per_correct_cost": 0.001527,
    "index": 8.2,
    "index_rank": 20
   }
  },
  {
   "id": "claude-sonnet-5-5",
   "name": "Claude Sonnet 5.5",
   "lab": "Anthropic",
   "icon": "logos/claude-color.svg",
   "released": "2026-09-26",
   "price_in": 2,
   "price_out": 10,
   "vision": true,
   "alpaca": {
    "out_tokens": 13945,
    "cost": 0.139974,
    "seconds": 101.0,
    "finish": "stop",
    "status": "ok",
    "score": 19.7,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.90",
     "craft": "level 3.95; none",
     "pace": "0.0 cycles/s (confidence 0.24), 6.04% change per frame",
     "smoothness": "frame change [6.4, 6.6, 6.43], spread 0.03",
     "proportions": "neck 1.92, head 0.64, leg/depth 1.88 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca faces right in a grassy scene with flowers, a fence, trees, mountains, clouds, and a sun."
    },
    "setting": null,
    "ratios": {
     "body_len": 214.7,
     "neck_len": 312.4,
     "head_len": 96.6,
     "leg_len": 155,
     "neck_body": 1.919,
     "head_body": 0.644,
     "leg_depth": 1.879
    },
    "smoothness": {
     "changed": [
      6.4,
      6.6,
      6.43
     ],
     "mean": 6.48,
     "spread": 0.03,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.24,
     "mean_change": 6.04,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 3.89,
    "motion_changed": 8.26,
    "motion_leg": 13.61,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 19.7,
    "record": [
     12,
     52,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 13914,
    "cost": 0.139588,
    "seconds": 84.3,
    "finish": "stop",
    "status": "ok",
    "score": 89.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 9.0,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed landing page with strong thematic consistency, excellent typography, and a compelling color palette that perfectly matches the brief.",
     "openai-gpt-6-sol": "Distinctive illustration and a cohesive palette make this feel bespoke, though some small text and generous gaps weaken the rhythm."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 648,
    "cost": 0.009086,
    "seconds": 7.9,
    "finish": "stop",
    "status": "ok",
    "score": 75.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 7.0,
     "colour": 7.0,
     "style": 7.5,
     "overall": 7.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 82.0,
     "openai-gpt-6-sol": 68.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements with very similar placement, colors, and style, though some details like the moon's phase, character poses, and specific architectural forms differ slightly.",
     "openai-gpt-6-sol": "All key elements appear, but the traveller and alpaca swap sides, the moon and towers shift, and the recreation is brighter and more saturated."
    },
    "judges": 2,
    "prompt": "Cinematic widescreen digital matte painting of a futuristic desert city at dusk, in a retro-futuristic sci-fi style with photoreal detail. Foreground: rippled orange-gold sand dunes with a sharp wind-blown crest running diagonally from lower center to the left. Fine sand is blowing off the ridge. On the left dune crest stand a fluffy brown alpaca, seen from behind in three-quarter view, and beside it a lone figure in a long crimson-magenta hooded cloak, also seen from behind. Both look toward the city. The pair sit at about one-fifth from the left edge, slightly below mid-height.\n\nMidground and background: a glowing skyline sits on the horizon at center, with three tall tapering glass spires. The central spire is the tallest and is topped by a floating cyan neon ring. The left spire is teal-glass with a vertical cyan neon sign reading \"OASIS\". The right spire is glowing violet-purple. Tiered, disc-shaped teal-lit terraced buildings sit at their base, with a dense small city of lit windows spreading to both sides. Four thin teal-green laser beams slant up into the sky from the city, two on each side.\n\nRight side: a curved elevated monorail track with glowing amber edge lights sweeps from the lower right toward the city. A small silver train is on the track at center-right. Beside the track is a turquoise oasis pool. A tall saguaro cactus in the right foreground has a pink-magenta neon rim light, and a smaller cactus stands behind it.\n\nSky: a deep navy-indigo sky at top, with scattered tiny stars, fades through purple and magenta into a glowing orange and amber horizon. A large pale crescent moon with a faint dark disc is in the upper left. Lighting is warm sunset glow on the sand and cool cyan and violet neon from the city. Soft haze hangs at the horizon, with long shadows and a rich teal-and-orange palette."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 99.6,
    "tps_min": 94.8,
    "tps_max": 102.3,
    "ttft": 0.75,
    "seconds": 9.8,
    "out_tokens": 981
   },
   "value": {
    "out_tokens": 1066,
    "cost": 0.01151,
    "seconds": 7.5,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 11.26,
    "per_dollar": 1043,
    "per_correct_cost": 0.000959,
    "index": 9.2,
    "index_rank": 18
   }
  },
  {
   "id": "claude-haiku-5-5",
   "name": "Claude Haiku 5.5",
   "lab": "Anthropic",
   "icon": "logos/claude-color.svg",
   "released": "2026-10-07",
   "price_in": 0.1,
   "price_out": 0.5,
   "vision": true,
   "alpaca": {
    "out_tokens": 25328,
    "cost": 0.0126902,
    "seconds": 119.5,
    "finish": "stop",
    "status": "ok",
    "score": 21.4,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 77.5
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 1.96",
     "craft": "level 3.89; none",
     "pace": "0.95 cycles/s (confidence 0.33), 6.05% change per frame",
     "smoothness": "frame change [6.39, 6.57, 5.86], spread 0.11",
     "proportions": "neck 1.49, head 0.37, leg/depth 1.44 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with long upright ears walks across a green field beneath a sunny sky."
    },
    "setting": null,
    "ratios": {
     "body_len": 235.1,
     "neck_len": 287.9,
     "head_len": 69.0,
     "leg_len": 143,
     "neck_body": 1.49,
     "head_body": 0.372,
     "leg_depth": 1.435
    },
    "smoothness": {
     "changed": [
      6.39,
      6.57,
      5.86
     ],
     "mean": 6.27,
     "spread": 0.11,
     "score": 4
    },
    "pace": {
     "cadence": 0.95,
     "strength": 0.33,
     "mean_change": 6.05,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.73,
    "motion_changed": 7.12,
    "motion_leg": 14.28,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 21.4,
    "record": [
     14,
     54,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 34159,
    "cost": 0.0171019,
    "seconds": 135.0,
    "finish": "stop",
    "status": "ok",
    "score": 86.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.0,
     "colour": 8.0,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 82.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed landing page with a strong, evocative theme, excellent typography, and a well-structured layout, though some text in the hero section lacks contrast against the background.",
     "openai-gpt-6-sol": "The distinctive desert-night design includes every required section, but the hero illustration obscures some copy and trip details, and small text weakens readability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 608,
    "cost": 0.0004343,
    "seconds": 6.2,
    "finish": "stop",
    "status": "ok",
    "score": 76.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 8.0,
     "colour": 6.5,
     "style": 7.5,
     "overall": 7.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 82.0,
     "openai-gpt-6-sol": 70.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation is very good, though the moon is slightly different, the alpaca has packs, and the track is closer to the foreground.",
     "openai-gpt-6-sol": "Nearly all key elements occupy similar positions, but the reversed sky lighting, larger foreground figures and altered track make the recreation noticeably different."
    },
    "judges": 2,
    "prompt": "Digital matte painting, wide 16:9 landscape composition, cinematic sci-fi desert at dusk. Foreground: rippled golden sand dunes sweeping from bottom edge toward the center, with fine wind-blown sand streaks drifting left. On the left-foreground dune ridge stand two figures facing right toward the city: a fluffy tan-and-cream alpaca on the far left, and beside it a lone human in a long flowing crimson-maroon cloak with hood down, back partly turned, seen from behind. Upper left: a large pale crescent moon, slightly glowing, with faint stars scattered across a deep indigo-to-navy sky. Horizon glows warm orange and peach fading into dusky violet at the edges.\n\nCenter-right: a futuristic city skyline with glowing teal and cyan accents. The tallest central tower is a slender glass spire crowned by a luminous cyan halo ring. Two flanking towers: a slim blade-like tower on the left with a vertical neon sign reading \"OASIS\" in cyan letters, and a sharp violet-lit tower on the right with magenta-purple neon edges. Low tiered saucer-like plazas with teal lighting sit at the base. Cyan laser beams rise diagonally from the city into the sky. Small illuminated buildings dot the skyline.\n\nRight foreground: a tall saguaro cactus outlined in glowing magenta-pink neon, with a smaller cactus behind it. Beside it a turquoise reflective oasis pool. A curving elevated monorail track with warm amber-gold light winds from the right middle toward the lower right, carrying a sleek silver train.\n\nStyle: photorealistic synthwave concept art, soft volumetric haze, rich contrast between warm sand tones and cool cyan-violet neon, cinematic depth of field, high detail."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 159.8,
    "tps_min": 156.9,
    "tps_max": 161.1,
    "ttft": 3.06,
    "seconds": 6.8,
    "out_tokens": 1097
   },
   "value": {
    "out_tokens": 2720,
    "cost": 0.0014025,
    "seconds": 13.7,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.41,
    "per_dollar": 8556,
    "per_correct_cost": 0.000117,
    "index": 16.4,
    "index_rank": 8
   }
  },
  {
   "id": "minimax-m3-1-flash",
   "name": "MiniMax M3.1 Flash",
   "lab": "MiniMax",
   "icon": "logos/minimax.svg",
   "released": "2026-10-18",
   "price_in": 0.15,
   "price_out": 0.6,
   "vision": true,
   "alpaca": {
    "out_tokens": 62980,
    "cost": 0.0473025,
    "seconds": 436.7,
    "finish": "stop",
    "status": "ok",
    "score": 27.8,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 1.99",
     "craft": "level 3.92; none",
     "pace": "0.0 cycles/s (confidence 0.21), 7.09% change per frame",
     "smoothness": "frame change [7.31, 7.4, 7.32], spread 0.01",
     "proportions": "neck 1.25, head 0.37, leg/depth 2.47 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream alpaca with a striped saddle walks along a path in a grassy scene."
    },
    "setting": null,
    "ratios": {
     "body_len": 143.8,
     "neck_len": 179.9,
     "head_len": 48.8,
     "leg_len": 181,
     "neck_body": 1.251,
     "head_body": 0.366,
     "leg_depth": 2.469
    },
    "smoothness": {
     "changed": [
      7.31,
      7.4,
      7.32
     ],
     "mean": 7.34,
     "spread": 0.01,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.21,
     "mean_change": 7.09,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 3.35,
    "motion_changed": 8.77,
    "motion_leg": 16.82,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 27.8,
    "record": [
     19,
     51,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 38105,
    "cost": 0.0286415625,
    "seconds": 232.9,
    "finish": "stop",
    "status": "ok",
    "score": 90.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 9.0,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "An excellent, highly atmospheric design that perfectly captures the moody, fictional brief with strong typography, rich colours, and polished details throughout.",
     "openai-gpt-6-sol": "A distinctive, complete page with a striking desert-to-neon palette, though some small text is faint and the spacing between sections is excessive."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1077,
    "cost": 0.00092025,
    "seconds": 9.6,
    "finish": "stop",
    "status": "ok",
    "score": 52.0,
    "criteria": {
     "subjects": 5.5,
     "layout": 5.5,
     "colour": 6.5,
     "style": 4.5,
     "overall": 4.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 52.0,
     "openai-gpt-6-sol": 52.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation alters many core elements, such as replacing the alpaca with a horse, the monorail with a highway, omitting the neon outline on the cactus, changing the moon size/phase, and modifying the city architecture.",
     "openai-gpt-6-sol": "The main scene elements are recognizable, but the alpaca is a horse, the moon and pool have changed scale and position, and the recreation is much more saturated and illustrative."
    },
    "judges": 2,
    "prompt": "Cinematic sci-fi concept art, wide landscape composition. A vast orange sand desert at dusk, rippled dune ridges sweeping toward the horizon. In the left foreground, a lone hooded figure in a long dark maroon cloak stands on a dune crest beside a brown horse, both seen from behind, gazing at a distant futuristic city. The city of glass spires rises center-right: a tall tapered cyan-teal tower in the middle, flanked by two shorter needle skyscrapers edged in electric blue and magenta neon, a vertical cyan neon sign with stylized glyphs on the left tower, and a glowing turquoise halo ring floating directly above the tallest spire. Multiple thin teal laser beams shoot straight up into the night sky, which is deep navy and starry at the top, fading through violet into a burning orange sunset band at the horizon; a pale crescent moon hangs in the upper left, and thin sagging power lines with small perched birds cross the sky. A curved elevated highway with glowing amber edge lights arcs from the lower right toward the city, carrying a small truck. Beneath it, a luminous turquoise lagoon with a tiny dock. In the right foreground, a tall saguaro cactus rim-lit in hot pink, with a smaller cactus behind it. Low distant buildings silhouette the horizon. Warm orange sand versus cool teal city glow, atmospheric haze, volumetric light, dramatic rim lighting, highly detailed digital painting."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 130.9,
    "tps_min": 119.8,
    "tps_max": 143.3,
    "ttft": 14.98,
    "seconds": 19.4,
    "out_tokens": 2327
   },
   "value": {
    "out_tokens": 2502,
    "cost": 0.001968375,
    "seconds": 15.6,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.8,
    "per_dollar": 6096,
    "per_correct_cost": 0.000164,
    "index": 14.5,
    "index_rank": 10
   }
  },
  {
   "id": "nvidia-nemotron-3-5-super-vl-120b-a12b",
   "name": "NVIDIA Nemotron 3.5 Super VL 120B",
   "lab": "NVIDIA",
   "icon": "logos/nvidia.svg",
   "released": "2026-10-16",
   "price_in": 0.2,
   "price_out": 0.5,
   "vision": true,
   "alpaca": {
    "out_tokens": 13090,
    "cost": 0.006583,
    "seconds": 24.2,
    "finish": "stop",
    "status": "ok",
    "score": 4.3,
    "criteria": {
     "anatomy": 1,
     "craft": 2,
     "pace": 1,
     "smoothness": 1
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 32.5
    },
    "rationale": {
     "anatomy": "joints 0/4, under belly; level 1.04",
     "craft": "level 1.71; There are gaps between the torso and neck and between the torso and rightmost leg.",
     "pace": "0.0 cycles/s (confidence 0.22), 0.27% change per frame",
     "smoothness": "frame change [0.2, 0.25, 0.38], spread 0.65",
     "proportions": "neck 1.87, head 0.51, leg/depth 2.14 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A pale alpaca with a detached head and neck stands on green ground beneath a blue sky and a pale sun."
    },
    "setting": null,
    "ratios": {
     "body_len": 85.0,
     "neck_len": 156.5,
     "head_len": 43.4,
     "leg_len": 100,
     "neck_body": 1.872,
     "head_body": 0.511,
     "leg_depth": 2.139
    },
    "smoothness": {
     "changed": [
      0.2,
      0.25,
      0.38
     ],
     "mean": 0.28,
     "spread": 0.65,
     "score": 1
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.22,
     "mean_change": 0.27,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.13,
    "motion_changed": 0.36,
    "motion_leg": 0.35,
    "compliance": 3,
    "compliance_notes": [
     "barely animates"
    ],
    "score_pairwise": 4.3,
    "record": [
     2,
     66,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 18483,
    "cost": 0.0092743,
    "seconds": 26.7,
    "finish": "stop",
    "status": "ok",
    "score": 80.0,
    "criteria": {
     "typography": 7.5,
     "layout": 8.0,
     "colour": 8.0,
     "completeness": 10,
     "originality": 6.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 82.0,
     "openai-gpt-6-sol": 78.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A solid, well-executed design with a coherent dark theme and neon accents, though the hero illustration feels a bit simple compared to the polished UI components.",
     "openai-gpt-6-sol": "All required sections are present and neatly arranged, but the typography and card layouts feel conventional, and some secondary text lacks contrast."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1004,
    "cost": 0.0007036,
    "seconds": 2.8,
    "finish": "stop",
    "status": "ok",
    "score": 66.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 6.0,
     "colour": 6.0,
     "style": 6.5,
     "overall": 5.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 74.0,
     "openai-gpt-6-sol": 58.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "All key subjects are present, but their layout is somewhat different (e.g. alpaca is on the right of the person instead of the left, track curves differently, moon is smaller), and the lighting has more contrast with a darker foreground.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the enlarged foreground figures, relocated track and pool, and much brighter neon palette make it clearly a different image."
    },
    "judges": 2,
    "prompt": "Cinematic wide shot of a surreal futuristic desert landscape at night. In the lower left foreground, a person in a long red cloak stands beside a fluffy alpaca on a sand dune, both facing away towards a distant city. The background features a glowing metropolis with a central skyscraper topped by a bright cyan neon ring halo. To the left, a skyscraper has vertical neon text reading 'OASIS'. To the right, a purple neon skyscraper glows. Beams of cyan light shoot into a starry sky where a large crescent moon hangs in the upper left. The horizon transitions from deep blue to a warm orange sunset. In the right foreground, a tall saguaro cactus outlined in neon pink stands beside a small turquoise pool of water. A futuristic monorail track curves through the sand with a train on it. Hyper-detailed digital art, sci-fi style, vibrant neon colors, cinematic composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 518.1,
    "tps_min": 458.9,
    "tps_max": 691.4,
    "ttft": 3.47,
    "seconds": 3.6,
    "out_tokens": 1890
   },
   "value": {
    "out_tokens": 6153,
    "cost": 0.0031459,
    "seconds": 9.4,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.95,
    "per_dollar": 3814,
    "per_correct_cost": 0.000262,
    "index": 7.3,
    "index_rank": 21
   }
  },
  {
   "id": "muse-wonder",
   "name": "Muse Wonder",
   "lab": "Meta",
   "icon": "logos/meta-color.svg",
   "released": "2026-10-12",
   "price_in": 5,
   "price_out": 25,
   "vision": true,
   "alpaca": {
    "out_tokens": 15440,
    "cost": 0.386865,
    "seconds": 115.7,
    "finish": "stop",
    "status": "ok",
    "score": 66.7,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 77.5
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.88",
     "craft": "level 3.95; none",
     "pace": "0.83 cycles/s (confidence 0.7), 5.05% change per frame",
     "smoothness": "frame change [5.61, 5.64, 5.25], spread 0.07",
     "proportions": "neck 1.05, head 0.57, leg/depth 2.22 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream alpaca with small pointed ears, a flower and a striped blanket walks along a sandy path."
    },
    "setting": null,
    "ratios": {
     "body_len": 173.4,
     "neck_len": 164.2,
     "head_len": 91.3,
     "leg_len": 190,
     "neck_body": 1.053,
     "head_body": 0.567,
     "leg_depth": 2.216
    },
    "smoothness": {
     "changed": [
      5.61,
      5.64,
      5.25
     ],
     "mean": 5.5,
     "spread": 0.07,
     "score": 4
    },
    "pace": {
     "cadence": 0.83,
     "strength": 0.7,
     "mean_change": 5.05,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.63,
    "motion_changed": 3.94,
    "motion_leg": 7.93,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 66.7,
    "record": [
     47,
     23,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 17815,
    "cost": 0.446115,
    "seconds": 89.5,
    "finish": "stop",
    "status": "ok",
    "score": 90.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 9.0,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "An exceptionally well-executed, highly original landing page with excellent thematic styling, layout, and attention to detail across all requested sections.",
     "openai-gpt-6-sol": "Distinctive desert-to-neon styling and all required sections are present, though tiny fare text and a toast obscuring the route timeline weaken usability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1526,
    "cost": 0.04056,
    "seconds": 9.2,
    "finish": "stop",
    "status": "ok",
    "score": 73.0,
    "criteria": {
     "subjects": 9.5,
     "layout": 7.5,
     "colour": 6.5,
     "style": 6.5,
     "overall": 6.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 74.0,
     "openai-gpt-6-sol": 72.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements but differs in styling, lighting, and exact placement of details.",
     "openai-gpt-6-sol": "All key elements are present, but the traveller and alpaca swap positions, the track curves differently, and the recreation is sharper and more saturated."
    },
    "judges": 2,
    "prompt": "Wide panoramic cinematic sci-fi fantasy digital painting, a futuristic desert city in the center distance at twilight, viewed across golden-orange rippled sand dunes in the foreground with wind-blown sand. On the left dune ridge, seen from behind in silhouette, one man in a long dark burgundy cloak standing beside one fluffy brown llama. In the center background, three towering glass spires on tiered futuristic bases among smaller city buildings; the tallest central tower has a glowing cyan halo ring around its peak, the left tower has a vertical cyan neon sign reading \u201cOASIS\u201d, the right tower glows purple-magenta, with bright cyan searchlight beams shooting diagonally into the sky. On the right, a curved elevated monorail track with a glowing golden edge and a sleek train winds from the city toward the bottom-right corner, passing a small turquoise oasis pool. At the far right foreground, one tall green saguaro cactus outlined in pink neon, with one tiny cactus behind it. Upper left sky has a large dark planet with a bright crescent moon edge, starry deep navy sky grading to purple and orange sunset on the horizon."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 159.5,
    "tps_min": 126.0,
    "tps_max": 237.9,
    "ttft": 21.76,
    "seconds": 22.8,
    "out_tokens": 5119
   },
   "value": {
    "out_tokens": 2988,
    "cost": 0.07621,
    "seconds": 15.4,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.02,
    "per_dollar": 157,
    "per_correct_cost": 0.006351,
    "index": 2.1,
    "index_rank": 34
   }
  },
  {
   "id": "pareto",
   "name": "Pareto",
   "lab": "Venice",
   "icon": "logos/venice-color.svg",
   "released": "2026-10-14",
   "price_in": 1,
   "price_out": 4,
   "vision": true,
   "alpaca": {
    "out_tokens": 8376,
    "cost": 0.033685,
    "seconds": 143.5,
    "finish": "stop",
    "status": "ok",
    "score": 78.6,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 4,
     "smoothness": 1
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 88.8
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.65",
     "craft": "level 3.93; none",
     "pace": "0.83 cycles/s (confidence 0.34), 0.9% change per frame",
     "smoothness": "frame change [1.1, 0.83, 0.95], spread 0.28",
     "proportions": "neck 1.01, head 0.55, leg/depth 1.51 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks in place on a path, with green hills and a sun behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 194.1,
     "neck_len": 195.3,
     "head_len": 82.0,
     "leg_len": 125,
     "neck_body": 1.014,
     "head_body": 0.547,
     "leg_depth": 1.515
    },
    "smoothness": {
     "changed": [
      1.1,
      0.83,
      0.95
     ],
     "mean": 0.96,
     "spread": 0.28,
     "score": 1
    },
    "pace": {
     "cadence": 0.83,
     "strength": 0.34,
     "mean_change": 0.9,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.68,
    "motion_changed": 1.43,
    "motion_leg": 2.48,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 78.6,
    "record": [
     54,
     14,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 14239,
    "cost": 0.05709,
    "seconds": 184.6,
    "finish": "stop",
    "status": "ok",
    "score": 90.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly polished, distinct design with excellent typographic hierarchy and a cohesive, evocative color palette perfectly matching the prompt.",
     "openai-gpt-6-sol": "A distinctive, polished page with all required sections, though some small, low-contrast text is difficult to read."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 752,
    "cost": 0.004275,
    "seconds": 5.9,
    "finish": "stop",
    "status": "ok",
    "score": 70.0,
    "criteria": {
     "subjects": 9.5,
     "layout": 7.0,
     "colour": 7.0,
     "style": 6.0,
     "overall": 5.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 72.0,
     "openai-gpt-6-sol": 68.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements in similar positions, but the style is noticeably more cartoonish and the colors are much more saturated.",
     "openai-gpt-6-sol": "All key elements are present, but the towers and pool shift noticeably, and the recreation is brighter and more stylized than the original."
    },
    "judges": 2,
    "prompt": "A wide cinematic digital artwork of a retro-futuristic desert metropolis at twilight, 16:9 landscape. Sky gradients from deep indigo-purple at top to warm orange-pink at the horizon, scattered with small stars and a large glowing white-blue crescent moon in the upper left, with faint teal light rays streaking diagonally from the upper corners. Foreground left: a lone man in a flowing red cloak stands on a rippled orange sand-dune ridge beside a brown alpaca, both seen from behind, silhouetted, gazing toward the distant city. Center: a futuristic city of three tapering spire skyscrapers rises from the dunes \u2014 the left spire teal-glass with a vertical cyan neon sign reading \"OASIS\" in capital letters; the tallest central spire glows blue-white, crowned by a floating luminous cyan ring halo; the right spire glows magenta-pink with purple neon strips. The city base features tiered saucer-shaped buildings lit teal and amber, with tiny glowing windows and low skyline blocks. Right foreground: a tall saguaro cactus rimmed in neon pink light, with smaller cacti silhouettes nearby. A glowing amber-orange elevated monorail track curves from the lower right toward the city, carrying a small sleek train pod as it crosses a radiant turquoise oasis pool nestled in the dunes. Wind-blown sand haze, warm rim lighting, synthwave-retrofuturism style, ultra-detailed, atmospheric, cinematic composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 42.9,
    "tps_min": 24.8,
    "tps_max": 167.2,
    "ttft": 18.41,
    "seconds": 18.9,
    "out_tokens": 761
   },
   "value": {
    "out_tokens": 622,
    "cost": 0.002829,
    "seconds": 28.2,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 19.29,
    "per_dollar": 4242,
    "per_correct_cost": 0.000236,
    "index": 24.2,
    "index_rank": 5
   }
  },
  {
   "id": "qwen3-6-27b",
   "name": "Qwen 3.6 27B",
   "lab": "Alibaba",
   "icon": "logos/qwen-color.svg",
   "released": "2026-04-24",
   "price_in": 0.32,
   "price_out": 3.2,
   "vision": true,
   "alpaca": {
    "out_tokens": 11081,
    "cost": 0.0355184,
    "seconds": 122.7,
    "finish": "stop",
    "status": "ok",
    "score": 20.0,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 1
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 66.2
    },
    "rationale": {
     "anatomy": "joints 0/4, under belly; level 1.94",
     "craft": "level 3.97; none",
     "pace": "1.33 cycles/s (confidence 0.62), 0.89% change per frame",
     "smoothness": "frame change [0.9, 0.8, 1.02], spread 0.24",
     "proportions": "neck 1.80, head 0.44, leg/depth 0.32 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A white alpaca with a long neck and short pointed ears walks in place on grass beneath a blue sky."
    },
    "setting": null,
    "ratios": {
     "body_len": 114.9,
     "neck_len": 206.3,
     "head_len": 50.6,
     "leg_len": 20,
     "neck_body": 1.796,
     "head_body": 0.444,
     "leg_depth": 0.319
    },
    "smoothness": {
     "changed": [
      0.9,
      0.8,
      1.02
     ],
     "mean": 0.91,
     "spread": 0.24,
     "score": 1
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.62,
     "mean_change": 0.89,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.6,
    "motion_changed": 1.29,
    "motion_leg": 1.37,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 20.0,
    "record": [
     13,
     55,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 14352,
    "cost": 0.04597632,
    "seconds": 169.2,
    "finish": "stop",
    "status": "ok",
    "score": 86.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 8.5,
     "completeness": 10,
     "originality": 7.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 82.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly polished, dark-themed landing page that nails the brief with excellent typography, spacing, and a cohesive colour palette that subtly hints at the 'neon city' theme.",
     "openai-gpt-6-sol": "All required sections are polished and coherent, though the card-based layout feels familiar and some small, muted text lacks contrast."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1012,
    "cost": 0.0035462400000000004,
    "seconds": 18.1,
    "finish": "stop",
    "status": "ok",
    "score": 68.0,
    "criteria": {
     "subjects": 7.5,
     "layout": 6.0,
     "colour": 7.5,
     "style": 7.0,
     "overall": 6.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 74.0,
     "openai-gpt-6-sol": 62.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation captures most elements and the general layout well, but misses the monorail (replacing it with a highway), alters the city design, and changes the moon's phase.",
     "openai-gpt-6-sol": "Most landmarks are present, but the traveller and alpaca are much larger and reversed, the towers and track are repositioned, and the monorail is missing."
    },
    "judges": 2,
    "prompt": "Cinematic sci-fi concept art of a futuristic desert metropolis at dusk. In the foreground left, a cloaked figure in maroon stands with a brown alpaca on a golden sand dune, facing the city. A curved highway with glowing yellow lane markers winds toward a bright turquoise oasis pool on the right. Beside the pool, a tall saguaro cactus is outlined in neon pink light. The background features a sprawling neon city with three main spires. The central, tallest tower has a glowing cyan ring hovering above it. The left tower displays a vertical neon sign reading 'OASIS'. The right tower glows purple. Cyan laser beams shoot upward from the buildings into the sky. The sky is a gradient of sunset orange to deep starry blue, featuring a large crescent moon in the upper left. High contrast, detailed textures, 8k resolution."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 71.5,
    "tps_min": 64.7,
    "tps_max": 75.6,
    "ttft": 52.95,
    "seconds": 63.7,
    "out_tokens": 4546
   },
   "value": {
    "out_tokens": 8081,
    "cost": 0.025969600000000002,
    "seconds": 101.0,
    "finish": "stop",
    "status": "ok",
    "correct": 11,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     false,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.36,
    "per_dollar": 424,
    "per_correct_cost": 0.002361,
    "index": 2.0,
    "index_rank": 37
   }
  },
  {
   "id": "nvidia-nemotron-3-5-lightning-30b-a3b",
   "name": "NVIDIA Nemotron 3.5 Lightning 30B",
   "lab": "NVIDIA",
   "icon": "logos/nvidia.svg",
   "released": "2026-11-28",
   "price_in": 0.075,
   "price_out": 0.3,
   "vision": false,
   "alpaca": {
    "out_tokens": 19379,
    "cost": 0.005827875,
    "seconds": 81.2,
    "finish": "stop",
    "status": "ok",
    "score": 1.4,
    "criteria": {
     "anatomy": 2,
     "craft": 2,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 62.5
    },
    "rationale": {
     "anatomy": "joints 1/4, unclear; level 1.56",
     "craft": "level 1.67; The curved neck line and muzzle are detached, leg strokes cross the torso, and some leg tips are cut off at the bottom of frames.",
     "pace": "1.67 cycles/s (confidence 0.61), 3.52% change per frame",
     "smoothness": "frame change [3.72, 3.26, 3.73], spread 0.13",
     "proportions": "neck 0.67, head 0.31, leg/depth 0.03 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream alpaca-like figure with a rounded body, separate head and muzzle, small pointed ear, curved neck line, tail, and thin moving legs stands against a blue background above a brown ground line."
    },
    "setting": null,
    "ratios": {
     "body_len": 451.5,
     "neck_len": 300.5,
     "head_len": 140.6,
     "leg_len": 5,
     "neck_body": 0.665,
     "head_body": 0.311,
     "leg_depth": 0.025
    },
    "smoothness": {
     "changed": [
      3.72,
      3.26,
      3.73
     ],
     "mean": 3.57,
     "spread": 0.13,
     "score": 4
    },
    "pace": {
     "cadence": 1.67,
     "strength": 0.61,
     "mean_change": 3.52,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.4,
    "motion_changed": 3.73,
    "motion_leg": 8.12,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 1.4,
    "record": [
     0,
     68,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 14255,
    "cost": 0.004288725,
    "seconds": 31.9,
    "finish": "stop",
    "status": "ok",
    "score": 68.0,
    "criteria": {
     "typography": 6.0,
     "layout": 5.5,
     "colour": 7.5,
     "completeness": 9.0,
     "originality": 6.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 76.0,
     "openai-gpt-6-sol": 60.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The hero text overlaps awkwardly with the background shape, but the overall aesthetic fits the brief well with a solid dark mode and neon accents.",
     "openai-gpt-6-sol": "All seven sections are present, but an oversized sand-coloured graphic obscures the hero headline, while the remaining cards and sections feel fairly conventional."
    },
    "judges": 2
   },
   "recreate": {
    "status": "no vision",
    "error": "This model cannot take image input."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 475.5,
    "tps_min": 329.7,
    "tps_max": 533.9,
    "ttft": 14.12,
    "seconds": 14.7,
    "out_tokens": 7823
   },
   "value": {
    "out_tokens": 7957,
    "cost": 0.00241305,
    "seconds": 31.6,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 1.51,
    "per_dollar": 4973,
    "per_correct_cost": 0.000201,
    "index": 7.3,
    "index_rank": 22
   }
  },
  {
   "id": "amazon-ergo-1-0",
   "name": "Amazon Ergo 1.0",
   "lab": "Amazon",
   "icon": "logos/amazon-color.svg",
   "released": "2026-12-02",
   "price_in": 1,
   "price_out": 3,
   "vision": false,
   "alpaca": {
    "out_tokens": 36382,
    "cost": 0.109387,
    "seconds": 145.7,
    "finish": "stop",
    "status": "ok",
    "score": 44.4,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 92.5
    },
    "rationale": {
     "anatomy": "joints 4/4, under belly; level 3.56",
     "craft": "level 3.75; No clear shadow is visible directly beneath the hooves.",
     "pace": "1.67 cycles/s (confidence 0.56), 1.97% change per frame",
     "smoothness": "frame change [2.2, 1.28, 2.06], spread 0.49",
     "proportions": "neck 1.25, head 0.51, leg/depth 1.09 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a fluffy tail and upright ears faces right as its legs change position against a grassy mountain scene."
    },
    "setting": null,
    "ratios": {
     "body_len": 213.6,
     "neck_len": 250.0,
     "head_len": 101.2,
     "leg_len": 120,
     "neck_body": 1.25,
     "head_body": 0.506,
     "leg_depth": 1.091
    },
    "smoothness": {
     "changed": [
      2.2,
      1.28,
      2.06
     ],
     "mean": 1.85,
     "spread": 0.49,
     "score": 2
    },
    "pace": {
     "cadence": 1.67,
     "strength": 0.56,
     "mean_change": 1.97,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.18,
    "motion_changed": 2.2,
    "motion_leg": 2.37,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 44.4,
    "record": [
     31,
     39,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 46979,
    "cost": 0.14115,
    "seconds": 275.1,
    "finish": "stop",
    "status": "ok",
    "score": 91.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 9.0,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 92.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "An excellent, highly polished design with evocative illustration, sophisticated typography, and perfect execution of all requested elements.",
     "openai-gpt-6-sol": "Distinctive art direction and a complete, well-paced page, though tiny labels and muted secondary text are difficult to read."
    },
    "judges": 2
   },
   "recreate": {
    "status": "no vision",
    "error": "This model cannot take image input."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 180.8,
    "tps_min": 77.8,
    "tps_max": 247.7,
    "ttft": 12.51,
    "seconds": 26.1,
    "out_tokens": 4713
   },
   "value": {
    "out_tokens": 4417,
    "cost": 0.013631,
    "seconds": 46.7,
    "finish": "stop",
    "status": "ok",
    "correct": 11,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     false,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 2.49,
    "per_dollar": 807,
    "per_correct_cost": 0.001239,
    "index": 3.8,
    "index_rank": 28
   }
  },
  {
   "id": "minimax-m4",
   "name": "MiniMax M4",
   "lab": "MiniMax",
   "icon": "logos/minimax.svg",
   "released": "2026-12-03",
   "price_in": 1,
   "price_out": 3.875,
   "vision": true,
   "alpaca": {
    "out_tokens": 97687,
    "cost": 0.378898125,
    "seconds": 735.4,
    "finish": "stop",
    "status": "failed",
    "error": "The page blocks the browser: its script never yields, so no frame could be captured."
   },
   "design": {
    "out_tokens": 87787,
    "cost": 0.340510625,
    "seconds": 604.1,
    "finish": "stop",
    "status": "ok",
    "score": 90.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 9.0,
     "completeness": 10,
     "originality": 8.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly polished and thematic landing page that effectively captures the mood of an overnight desert train.",
     "openai-gpt-6-sol": "A distinctive, cohesive page with all required sections; a few timetable labels and captions are too small to read comfortably."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1735,
    "cost": 0.008186125,
    "seconds": 22.0,
    "finish": "stop",
    "status": "ok",
    "score": 71.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 6.5,
     "colour": 7.0,
     "style": 6.5,
     "overall": 6.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 74.0,
     "openai-gpt-6-sol": 68.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements in similar positions, but the saguaro lacks its neon outline, the monorail track goes up into the sky, and the style is more illustrative and less photorealistic.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the raised track, enlarged pool, shifted figures and tower ring, and smoother rendering make the recreation visibly different."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic sci-fi concept-art matte painting of a futuristic desert oasis at twilight, viewed from a low, distant vantage point. Rolling orange sand dunes fill the foreground, with fine wind ripples, warm peach highlights, and deep violet-brown shadows. On the left third, a shaggy tan-brown llama and a lone traveler in a long dark red-brown cloak stand side by side on a dune crest, seen from behind, facing the distant city. The city sits slightly right of center on the horizon: a glowing turquoise-white complex with layered circular terraces, small dark low-rise buildings and warm window lights, dominated by three slender glass spires. The tallest central needle tower reaches near the top edge and has one bright cyan glowing halo ring around its upper section. The left spire carries a vertical cyan neon sign reading \u201cOASIS,\u201d letters stacked downward; the right spire glows magenta-purple. Two pale cyan searchlight beams rise diagonally outward from the city toward the upper left and upper right. A thin elevated roadway or monorail with glowing amber edge lines and narrow support posts enters from the bottom-right corner, sweeps diagonally left, curves in an S-shape toward the city, and carries one small sleek cyan-lit vehicle. In the lower right, a vivid turquoise pond reflects the sky; in front stands one tall green saguaro cactus with two raised arms and pink rim lighting, plus one much smaller cactus near the far-right bank. The sky grades from star-speckled deep navy overhead through purple to glowing orange-pink at the horizon. Upper left hangs a huge faint dark moon with a bright crescent along its lower-right edge. Soft atmospheric haze, neon bloom, crisp silhouettes, no other text."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 73.6,
    "tps_min": 72.5,
    "tps_max": 128.4,
    "ttft": 5.14,
    "seconds": 12.9,
    "out_tokens": 952
   },
   "value": {
    "out_tokens": 1260,
    "cost": 0.0053735,
    "seconds": 11.9,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 9.52,
    "per_dollar": 2233,
    "per_correct_cost": 0.000448,
    "index": 12.3,
    "index_rank": 14
   }
  },
  {
   "id": "qwen-4-35b-a3b",
   "name": "Qwen 4 35B A3B",
   "lab": "Alibaba",
   "icon": "logos/qwen-color.svg",
   "released": "2026-12-04",
   "price_in": 0.04,
   "price_out": 0.3,
   "vision": true,
   "alpaca": {
    "out_tokens": 27781,
    "cost": 0.008342179999999998,
    "seconds": 79.3,
    "finish": "stop",
    "status": "ok",
    "score": 20.3,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 2
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.87",
     "craft": "level 3.51; A shadow is visible below the airborne hooves.",
     "pace": "1.33 cycles/s (confidence 0.57), 1.75% change per frame",
     "smoothness": "frame change [1.61, 1.74, 1.77], spread 0.1",
     "proportions": "neck 1.46, head 0.49, leg/depth 1.44 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with upright ears moves above a green meadow under a sunny, cloud-filled sky."
    },
    "setting": null,
    "ratios": {
     "body_len": 134.7,
     "neck_len": 197.3,
     "head_len": 62.6,
     "leg_len": 100,
     "neck_body": 1.464,
     "head_body": 0.495,
     "leg_depth": 1.437
    },
    "smoothness": {
     "changed": [
      1.61,
      1.74,
      1.77
     ],
     "mean": 1.71,
     "spread": 0.1,
     "score": 2
    },
    "pace": {
     "cadence": 1.33,
     "strength": 0.57,
     "mean_change": 1.75,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 0.82,
    "motion_changed": 1.77,
    "motion_leg": 2.5,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 20.3,
    "record": [
     12,
     50,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 14453,
    "cost": 0.00434262,
    "seconds": 36.1,
    "finish": "stop",
    "status": "ok",
    "score": 88.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 86.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed dark mode design with a consistent theme, excellent typography hierarchy, and a strong, cohesive color palette.",
     "openai-gpt-6-sol": "All seven sections are polished and cohesive, with a distinctive train illustration, though tiny muted text and the low-contrast nav button weaken readability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 399,
    "cost": 0.00015866,
    "seconds": 2.3,
    "finish": "stop",
    "status": "ok",
    "score": 60.0,
    "criteria": {
     "subjects": 8.0,
     "layout": 6.5,
     "colour": 5.5,
     "style": 4.5,
     "overall": 5.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 64.0,
     "openai-gpt-6-sol": 56.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes most of the key elements but alters their specific designs, positions, and the overall color palette and rendering style, making it look more like a vibrant digital illustration than the original's atmospheric concept art.",
     "openai-gpt-6-sol": "The recreation includes nearly all the key elements, but swaps the traveller and alpaca, shifts the city and track, and replaces the original\u2019s subdued cinematic lighting with vivid neon."
    },
    "judges": 2,
    "prompt": "Retro-futuristic digital painting in synthwave sci-fi poster style, wide cinematic composition. Foreground: rolling orange-tan desert sand dunes with soft rippled textures. On the left dune ridge, two silhouetted figures seen from behind stand gazing toward the horizon\u2014a person in a long flowing red cape and, beside them, a fluffy llama/alpaca. Upper left sky: a large pale crescent moon against a deep blue starry night sky that gradients down through purple to warm orange sunset glow at the horizon. Center-right midground: a glowing futuristic city skyline with sleek skyscrapers, including a tall central spire topped by a bright cyan neon halo ring, flanked by angular towers (one cyan, one magenta-purple). A vertical neon sign reading \"OASIS\" in cyan letters hangs on a building. Several thin cyan light beams shoot diagonally upward from the city into the sky. Right foreground: a tall saguaro cactus outlined in glowing pink neon, with a smaller cactus and a turquoise oasis water pool beside it. A curved elevated monorail track with a glowing orange edge line sweeps from lower right toward the city, with a small sleek train on it. Smooth gradient lighting, dusk atmosphere, neon accents, highly detailed illustrative style."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 277.9,
    "tps_min": 247.8,
    "tps_max": 280.0,
    "ttft": 2.29,
    "seconds": 4.7,
    "out_tokens": 1169
   },
   "value": {
    "out_tokens": 4010,
    "cost": 0.00121728,
    "seconds": 11.4,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 2.99,
    "per_dollar": 9858,
    "per_correct_cost": 0.000101,
    "index": 14.5,
    "index_rank": 11
   }
  },
  {
   "id": "openai-gpt-63-astra",
   "name": "GPT-6.3 Astra",
   "lab": "OpenAI",
   "icon": "logos/openai.svg",
   "released": "2026-12-11",
   "price_in": 8,
   "price_out": 40,
   "vision": true,
   "alpaca": {
    "out_tokens": 25234,
    "cost": 1.010704,
    "seconds": 374.0,
    "finish": "stop",
    "status": "ok",
    "score": 93.8,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 2.01",
     "craft": "level 3.96; none",
     "pace": "0.0 cycles/s (confidence 0.25), 15.98% change per frame",
     "smoothness": "frame change [16.76, 13.87, 15.87], spread 0.19",
     "proportions": "neck 1.33, head 0.68, leg/depth 1.46 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca wearing a patterned blanket walks in place against a mountain sunset."
    },
    "setting": null,
    "ratios": {
     "body_len": 203.2,
     "neck_len": 270.6,
     "head_len": 137.3,
     "leg_len": 160,
     "neck_body": 1.332,
     "head_body": 0.676,
     "leg_depth": 1.455
    },
    "smoothness": {
     "changed": [
      16.76,
      13.87,
      15.87
     ],
     "mean": 15.5,
     "spread": 0.19,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.25,
     "mean_change": 15.98,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 7.34,
    "motion_changed": 16.76,
    "motion_leg": 32.25,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 93.8,
    "record": [
     59,
     3,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 32284,
    "cost": 1.29252,
    "seconds": 452.8,
    "finish": "stop",
    "status": "ok",
    "score": 93.0,
    "criteria": {
     "typography": 9.0,
     "layout": 9.0,
     "colour": 9.5,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 94.0,
     "openai-gpt-6-sol": 92.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed landing page that perfectly captures the brief with strong typography, an evocative color palette, and a flawless layout containing all requested sections.",
     "openai-gpt-6-sol": "A cohesive, distinctive page with every requested section; some small secondary text could use stronger contrast."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 345,
    "cost": 0.023224,
    "seconds": 10.3,
    "finish": "stop",
    "status": "ok",
    "score": 73.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 7.0,
     "colour": 7.5,
     "style": 6.5,
     "overall": 6.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 78.0,
     "openai-gpt-6-sol": 68.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements but differs in architectural details, moon phase depiction, and overall rendering style which feels slightly more illustrative.",
     "openai-gpt-6-sol": "Nearly all the elements are present, but the larger moon and figures, repositioned monorail, brighter colours, and cleaner illustration style make the recreation distinguishable."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic retro-futuristic science-fiction digital painting, panoramic desert at twilight. Rolling burnt-orange sand dunes with finely rippled sunlit ridges, deep purple-brown shadows and wisps of blowing sand fill the lower third. On a dune crest at left, two small back-facing figures gaze toward a distant city: a shaggy brown llama on the left and a dark-haired man wearing a long flowing burgundy cape and dark boots on the right, casting long shadows toward the lower left. Center-right on the horizon, a luminous futuristic metropolis with three dominant tapering glass skyscrapers. The tallest central needle-shaped tower nearly reaches the top edge, encircled near its tip by a brilliant floating horizontal cyan neon halo. Shorter angular towers flank it, turquoise on the left, magenta on the right. A vertical cyan neon sign reads \u201cOASIS\u201d in stacked white letters beside the left tower. Broad tiered circular buildings, glowing horizontal strips, clustered smaller towers and several turquoise searchlight beams rising skyward. An elevated golden-lit monorail on slender supports curves from bottom right toward the city, carrying one sleek blue train. At right, a turquoise oasis pool, one enormous dark green multiarmed saguaro outlined in pink neon and one tiny distant cactus. Vast star-speckled sky grading from midnight navy through violet and dusty rose to glowing peach-orange at the right horizon. Huge dim moon with a pale illuminated lower-right crescent in upper left. Atmospheric haze, painterly realism, delicate film grain, dramatic warm-cool contrast."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 42.7,
    "tps_min": 39.2,
    "tps_max": 49.0,
    "ttft": 5.02,
    "seconds": 15.9,
    "out_tokens": 623
   },
   "value": {
    "out_tokens": 302,
    "cost": 0.014472,
    "seconds": 5.1,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 39.74,
    "per_dollar": 829,
    "per_correct_cost": 0.001206,
    "index": 15.4,
    "index_rank": 9
   }
  },
  {
   "id": "deepseek-v4-1-flash-1214",
   "name": "DeepSeek V4.1 Flash (1214)",
   "lab": "DeepSeek",
   "icon": "logos/deepseek-color.svg",
   "released": "2026-12-14",
   "price_in": 0.15,
   "price_out": 0.6,
   "vision": true,
   "alpaca": {
    "out_tokens": 62928,
    "cost": 0.0377862,
    "seconds": 847.7,
    "finish": "stop",
    "status": "ok",
    "score": 45.0,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 77.5
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 1.96",
     "craft": "level 3.92; none",
     "pace": "0.95 cycles/s (confidence 0.41), 7.6% change per frame",
     "smoothness": "frame change [7.73, 8.18, 7.62], spread 0.07",
     "proportions": "neck 1.18, head 0.40, leg/depth 1.68 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored, curly-fleeced alpaca faces right in a grassy scene with mountains and a bright sun."
    },
    "setting": null,
    "ratios": {
     "body_len": 212.1,
     "neck_len": 243.8,
     "head_len": 83.2,
     "leg_len": 190,
     "neck_body": 1.184,
     "head_body": 0.404,
     "leg_depth": 1.677
    },
    "smoothness": {
     "changed": [
      7.73,
      8.18,
      7.62
     ],
     "mean": 7.84,
     "spread": 0.07,
     "score": 4
    },
    "pace": {
     "cadence": 0.95,
     "strength": 0.41,
     "mean_change": 7.6,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 3.62,
    "motion_changed": 8.18,
    "motion_leg": 16.22,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 45.0,
    "record": [
     26,
     32,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 27165,
    "cost": 0.01632495,
    "seconds": 470.1,
    "finish": "stop",
    "status": "ok",
    "setting": "reasoning_effort=low",
    "score": 91.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 9.0,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 94.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed design with a strong, evocative color palette and excellent typographic hierarchy that perfectly captures the brief's mood.",
     "openai-gpt-6-sol": "The illustrated night-train hero and cohesive editorial styling stand out, though some small, muted text is difficult to read."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 597,
    "cost": 0.00045464999999999997,
    "seconds": 9.3,
    "finish": "stop",
    "status": "ok",
    "score": 73.0,
    "criteria": {
     "subjects": 8.5,
     "layout": 7.0,
     "colour": 7.5,
     "style": 6.5,
     "overall": 7.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 74.0,
     "openai-gpt-6-sol": 72.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation captures the main elements and overall vibe well, but differs in specific details like the moon's phase, the monorail track design, and the exact shapes of the buildings.",
     "openai-gpt-6-sol": "Nearly all key elements are present in roughly the right places, but the recreated city, track, moon and lighting differ noticeably."
    },
    "judges": 2,
    "prompt": "Wide cinematic sci-fi digital painting: a twilight desert with rippled orange sand dunes. Left foreground on a dune ridge, a lone figure in a long dark maroon cloak seen from behind stands beside a llama/alpaca, both facing a distant futuristic city. Right foreground, a tall saguaro cactus edged in glowing pink-magenta neon, with a smaller cactus behind it. A turquoise oasis pond lies mid-right. A glowing yellow-orange elevated road curves from the right foreground toward the city; a small blue-white pod tram rides it. Center-right background: a vast futuristic skyline with a central towering tapered glass spire glowing cyan, encircled at its peak by a bright cyan neon halo ring. To its left, a shorter curved tower with vertical cyan neon text \u201cOASIS\u201d; to its right, a slender purple-magenta lit tower. The city base is a massive layered circular terraced complex with teal lights and many tiny glowing yellow-white buildings. Cyan searchlight beams angle upward into the sky. Deep blue starry night sky grading to orange-pink at the horizon; a large thin crescent moon with faint dark lunar disc upper left. Warm/cool contrast, volumetric glow, neon reflections, dramatic atmospheric perspective, highly detailed, polished concept-art style, wide panoramic composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 106.0,
    "tps_min": 67.5,
    "tps_max": 109.4,
    "ttft": 17.09,
    "seconds": 22.9,
    "out_tokens": 1545
   },
   "value": {
    "out_tokens": 1408,
    "cost": 0.0008937,
    "seconds": 12.6,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 8.52,
    "per_dollar": 13427,
    "per_correct_cost": 7.4e-05,
    "index": 28.6,
    "index_rank": 3
   }
  },
  {
   "id": "gemini-helium",
   "name": "Gemini Helium",
   "lab": "Google",
   "icon": "logos/gemini-color.svg",
   "released": "2026-12-18",
   "price_in": 1.875,
   "price_out": 9.375,
   "vision": true,
   "alpaca": {
    "out_tokens": 15597,
    "cost": 0.1466025,
    "seconds": 89.1,
    "finish": "stop",
    "status": "ok",
    "score": 60.6,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 92.5
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.58",
     "craft": "level 3.95; none",
     "pace": "3.33 cycles/s (confidence 0.33), 5.05% change per frame",
     "smoothness": "frame change [4.95, 4.71, 4.86], spread 0.05",
     "proportions": "neck 1.42, head 0.58, leg/depth 1.78 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A white alpaca with a long neck and short tail walks through a grassy mountain scene at sunset."
    },
    "setting": null,
    "ratios": {
     "body_len": 155.4,
     "neck_len": 204.2,
     "head_len": 73.9,
     "leg_len": 125,
     "neck_body": 1.418,
     "head_body": 0.577,
     "leg_depth": 1.783
    },
    "smoothness": {
     "changed": [
      4.95,
      4.71,
      4.86
     ],
     "mean": 4.84,
     "spread": 0.05,
     "score": 4
    },
    "pace": {
     "cadence": 3.33,
     "strength": 0.33,
     "mean_change": 5.05,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 2.25,
    "motion_changed": 4.95,
    "motion_leg": 6.34,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 60.6,
    "record": [
     39,
     25,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 24791,
    "cost": 0.232753125,
    "seconds": 144.0,
    "finish": "stop",
    "status": "ok",
    "score": 88.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 86.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly atmospheric and cohesive design that executes the brief perfectly with excellent typography and a moody, evocative color palette.",
     "openai-gpt-6-sol": "A polished, distinctive page with every required section, though small, muted text in the cards and timetable hurts readability."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1246,
    "cost": 0.014026875,
    "seconds": 11.3,
    "finish": "stop",
    "status": "ok",
    "score": 74.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 7.0,
     "colour": 7.0,
     "style": 7.0,
     "overall": 7.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 82.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements but alters the train, moon size/position, and character details, with slightly differing architectural styling.",
     "openai-gpt-6-sol": "Nearly all key subjects are present, but the larger foreground figures, lower towers, brighter neon, and sharper rendering make the recreation visibly different."
    },
    "judges": 2,
    "prompt": "Wide-angle cinematic sci-fi digital illustration of a desert at dusk. On a windswept sand dune in the left foreground, a man in a dark red cape and a fluffy brown llama stand facing away toward a futuristic city. In the center-right background, the city features three tall spires rising from tiered circular buildings and smaller lit structures: a central tower encircled by a glowing cyan halo ring, a left tower with a vertical cyan neon sign reading \"OASIS\", and a right tower lit with purple neon. Four cyan searchlights beam upward from behind the city. A curving elevated monorail track with warm glowing lights carries a sleek train past a glowing turquoise oasis pond on the right. In the right foreground, a large saguaro cactus glows with a pink neon outline, with a smaller cactus behind it. A starry dark blue sky fades to warm orange at the horizon, with a large crescent moon in the upper left."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 171.9,
    "tps_min": 170.0,
    "tps_max": 175.2,
    "ttft": 6.44,
    "seconds": 10.1,
    "out_tokens": 1711
   },
   "value": {
    "out_tokens": 5003,
    "cost": 0.04758375,
    "seconds": 27.2,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 2.4,
    "per_dollar": 252,
    "per_correct_cost": 0.003965,
    "index": 2.1,
    "index_rank": 35
   }
  },
  {
   "id": "mistral-5-flash",
   "name": "Mistral 5 Flash",
   "lab": "Mistral",
   "icon": "logos/mistral-color.svg",
   "released": "2026-12-20",
   "price_in": 0.084,
   "price_out": 0.24,
   "vision": true,
   "alpaca": {
    "out_tokens": 60611,
    "cost": 0.014561928,
    "seconds": 330.9,
    "finish": "stop",
    "status": "ok",
    "score": 46.3,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.92",
     "craft": "level 3.94; none",
     "pace": "0.0 cycles/s (confidence 0.21), 4.29% change per frame",
     "smoothness": "frame change [3.84, 3.34, 4.59], spread 0.32",
     "proportions": "neck 1.00, head 0.48, leg/depth 1.14 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A fluffy cream alpaca walks across a grassy field beneath a sky with clouds and a sun."
    },
    "setting": null,
    "ratios": {
     "body_len": 212.1,
     "neck_len": 212.7,
     "head_len": 101.1,
     "leg_len": 118,
     "neck_body": 1.003,
     "head_body": 0.477,
     "leg_depth": 1.143
    },
    "smoothness": {
     "changed": [
      3.84,
      3.34,
      4.59
     ],
     "mean": 3.92,
     "spread": 0.32,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.21,
     "mean_change": 4.29,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.88,
    "motion_changed": 4.59,
    "motion_leg": 7.9,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 46.3,
    "record": [
     24,
     28,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 40467,
    "cost": 0.009725436,
    "seconds": 234.1,
    "finish": "stop",
    "status": "ok",
    "score": 87.0,
    "criteria": {
     "typography": 8.5,
     "layout": 8.5,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 84.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed landing page with strong typography, a cohesive dark neon theme, and impeccable layout.",
     "openai-gpt-6-sol": "The illustrated night-train concept is distinctive and every required section is present, though oversized gaps and faint secondary text weaken the page."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1339,
    "cost": 0.000430896,
    "seconds": 15.1,
    "finish": "stop",
    "status": "ok",
    "score": 75.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 6.5,
     "colour": 8.0,
     "style": 7.5,
     "overall": 6.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 84.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation is very close, including all main subjects and a similar layout, but the city design differs slightly and the moon is mirrored.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the towers, pool, and track shift substantially, and the recreation is brighter and more detailed."
    },
    "judges": 2,
    "prompt": "Wide 16:9 cinematic surreal sci-fi desert landscape at twilight, viewed from a low dune ridge. In the left foreground, a solitary person seen from behind stands on the dark ridge, wearing a long burgundy cloak over black clothing, facing right toward the city. Immediately to their left is one dark-brown llama with a long neck, also facing the city. Sweeping orange sand dunes fill the foreground, with windblown sand and soft atmospheric haze.\n\nA vast futuristic oasis city rises in the center-background. Three dominant skyscrapers: a slender teal spire on the left bearing a vertical glowing neon sign reading \u201cOASIS\u201d; the tallest needle-like turquoise-and-silver tower in the center, encircled near its tip by a large luminous cyan halo ring; and a curved purple skyscraper on the right outlined in magenta neon. Rounded stacked platforms, smaller towers, and dense tiny buildings surround their bases. Several turquoise searchlight beams fan diagonally into the sky.\n\nAn elevated glowing gold monorail track curves from the bottom-right corner toward the city on slender supports. One small streamlined white-and-cyan train travels along its left curve. Below it sits a glowing turquoise pond. A large multi-armed green saguaro cactus dominates the right foreground, rimmed with pink light; a much smaller cactus stands farther right in the distance.\n\nThe sky gradients from deep star-speckled navy through violet to peach and orange at the horizon. A huge pale crescent moon glows in the upper left. Dreamlike, highly detailed digital concept art, soft cinematic lighting, strong cyan-magenta neon contrasted with warm desert tones."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 135.7,
    "tps_min": 113.8,
    "tps_max": 158.4,
    "ttft": 11.18,
    "seconds": 14.0,
    "out_tokens": 1991
   },
   "value": {
    "out_tokens": 2191,
    "cost": 0.0005519640000000001,
    "seconds": 13.5,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 5.48,
    "per_dollar": 21741,
    "per_correct_cost": 4.6e-05,
    "index": 29.2,
    "index_rank": 2
   }
  },
  {
   "id": "mistral-5-nano",
   "name": "Mistral 5 Nano",
   "lab": "Mistral",
   "icon": "logos/mistral-color.svg",
   "released": "2026-12-20",
   "price_in": 0.042,
   "price_out": 0.12,
   "vision": true,
   "alpaca": {
    "out_tokens": 57736,
    "cost": 0.006935964,
    "seconds": 170.5,
    "finish": "stop",
    "status": "ok",
    "score": 42.9,
    "criteria": {
     "anatomy": 4,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 92.5
    },
    "rationale": {
     "anatomy": "joints 4/4, chest and rump; level 3.65",
     "craft": "level 3.97; none",
     "pace": "0.0 cycles/s (confidence 0.19), 5.34% change per frame",
     "smoothness": "frame change [5.07, 4.73, 4.71], spread 0.07",
     "proportions": "neck 1.07, head 0.39, leg/depth 1.34 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca with a fluffy body walks across a grassy scene beneath a blue sky."
    },
    "setting": null,
    "ratios": {
     "body_len": 230.0,
     "neck_len": 240.0,
     "head_len": 86.1,
     "leg_len": 170,
     "neck_body": 1.075,
     "head_body": 0.385,
     "leg_depth": 1.344
    },
    "smoothness": {
     "changed": [
      5.07,
      4.73,
      4.71
     ],
     "mean": 4.84,
     "spread": 0.07,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.19,
     "mean_change": 5.34,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 1.77,
    "motion_changed": 5.07,
    "motion_leg": 11.25,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 42.9,
    "record": [
     17,
     23,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 35911,
    "cost": 0.004315998,
    "seconds": 80.7,
    "finish": "stop",
    "status": "ok",
    "score": 89.0,
    "criteria": {
     "typography": 9.0,
     "layout": 9.0,
     "colour": 9.0,
     "completeness": 9.5,
     "originality": 8.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 90.0,
     "openai-gpt-6-sol": 88.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "Excellent design with a cohesive theme, strong typography combining elegant serif and modern sans, great layout with clear hierarchy, and a beautiful color palette that fits the 'desert to neon' brief.",
     "openai-gpt-6-sol": "A polished, distinctive page with every required section, though its promised sunrise arrival conflicts with the timetable\u2019s 16:10 arrival."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 1413,
    "cost": 0.000224328,
    "seconds": 6.7,
    "finish": "stop",
    "status": "ok",
    "score": 67.0,
    "criteria": {
     "subjects": 8.0,
     "layout": 7.0,
     "colour": 7.0,
     "style": 6.0,
     "overall": 5.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 68.0,
     "openai-gpt-6-sol": 66.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes most elements but replaces the alpaca with a camel, changes the architecture of the towers, and alters the monorail track's shape and position.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the oversized alpaca, elevated monorail, reversed crescent and brighter illustrative rendering make the recreation visibly different."
    },
    "judges": 2,
    "prompt": "Ultra-wide cinematic sci-fantasy digital artwork, 16:9. A vast orange sand-dune ridge fills the foreground, sweeping from the lower left toward the center. At far left, a shaggy gray-brown camel stands in profile facing right beside a lone person seen from behind, wearing a long dark burgundy hooded cloak, with dark hair, gazing toward the city. Behind them, a huge pale crescent moon hangs in the upper-left star-filled sky; the sky grades from deep navy overhead to violet, pink and orange at the horizon. Center-right: a luminous futuristic desert city with stepped bases and many tiny lit buildings. A needle-like turquoise glass skyscraper rises in the center, crowned by a glowing cyan horizontal halo ring; a curved cyan tower to its left bears the vertical pale-cyan sign \u201cOASIS,\u201d reading top to bottom, and a slender purple neon tower stands to its right. Two broad teal searchlight beams slant into the sky. Lower right: a turquoise oasis pool, a curving elevated monorail with glowing amber rails, dark supports and a small pale-cyan train, plus one huge pink-outlined saguaro cactus and a smaller cactus beside it. Warm sunset light, cool neon highlights, crisp detailed rendering, balanced desert\u2013city composition."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 330.7,
    "tps_min": 309.1,
    "tps_max": 354.1,
    "ttft": 7.17,
    "seconds": 8.0,
    "out_tokens": 2647
   },
   "value": {
    "out_tokens": 2737,
    "cost": 0.000341502,
    "seconds": 9.1,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 4.38,
    "per_dollar": 35139,
    "per_correct_cost": 2.8e-05,
    "index": 33.2,
    "index_rank": 1
   }
  },
  {
   "id": "muse-glimmer-1-5",
   "name": "Muse Glimmer 1.5",
   "lab": "Meta",
   "icon": "logos/meta-color.svg",
   "released": "2026-12-20",
   "price_in": 0.3,
   "price_out": 1.2,
   "vision": true,
   "alpaca": {
    "out_tokens": 22266,
    "cost": 0.0268143,
    "seconds": 250.7,
    "finish": "stop",
    "status": "ok",
    "score": 29.6,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 4,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 77.5
    },
    "rationale": {
     "anatomy": "joints 0/4, chest and rump; level 1.80",
     "craft": "level 3.80; A shadow sits on the grass below the raised hooves.",
     "pace": "1.11 cycles/s (confidence 0.33), 8.82% change per frame",
     "smoothness": "frame change [7.68, 8.69, 7.77], spread 0.12",
     "proportions": "neck 1.18, head 0.46, leg/depth 0.61 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A white alpaca with a striped blanket alternates its leg positions while remaining above a grassy path."
    },
    "setting": null,
    "ratios": {
     "body_len": 211.6,
     "neck_len": 247.4,
     "head_len": 96.2,
     "leg_len": 70,
     "neck_body": 1.178,
     "head_body": 0.458,
     "leg_depth": 0.606
    },
    "smoothness": {
     "changed": [
      7.68,
      8.69,
      7.77
     ],
     "mean": 8.05,
     "spread": 0.12,
     "score": 4
    },
    "pace": {
     "cadence": 1.11,
     "strength": 0.33,
     "mean_change": 8.82,
     "score": 4
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 4.01,
    "motion_changed": 8.69,
    "motion_leg": 13.7,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 29.6,
    "record": [
     15,
     37,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 21385,
    "cost": 0.025749599999999997,
    "seconds": 122.4,
    "finish": "stop",
    "status": "ok",
    "score": 89.0,
    "criteria": {
     "typography": 9.0,
     "layout": 9.0,
     "colour": 8.5,
     "completeness": 10,
     "originality": 8.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 88.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A highly polished and thematic landing page with excellent typographic hierarchy, consistent layout, and all required sections beautifully integrated into the 'overnight desert train' concept.",
     "openai-gpt-6-sol": "A polished, complete desert-night design with strong hierarchy and distinctive illustration, though some small muted text and conventional pricing cards hold it back."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 2937,
    "cost": 0.003928200000000001,
    "seconds": 15.5,
    "finish": "stop",
    "status": "ok",
    "score": 68.0,
    "criteria": {
     "subjects": 9.0,
     "layout": 7.0,
     "colour": 6.0,
     "style": 6.0,
     "overall": 6.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 74.0,
     "openai-gpt-6-sol": 62.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key subjects with a very similar layout, but differs noticeably in rendering style, sky color palette, and specific details like the moon's phase and the structure of the city.",
     "openai-gpt-6-sol": "Nearly all key elements are present, but the traveller and alpaca have swapped positions, the moon and track differ in scale and placement, and the recreation is brighter and more stylized."
    },
    "judges": 2,
    "prompt": "Widescreen cinematic digital fantasy sci-fi painting of a twilight futuristic desert oasis city. Sky gradient deep navy blue to purple, pink and orange at horizon, tiny white stars. Upper left, a huge pale dim moon with bright thin crescent edge on right and bottom. Center-right on horizon, illuminated futuristic city rising from dunes: central tallest slender glass spire with glowing cyan elliptical halo ring near top; left teal pointed tower with vertical glowing cyan neon sign 'OASIS' in capitals; right purple-magenta neon angular tower. Two large circular tiered platforms with cyan neon trim at base, surrounded by many small dark buildings with tiny lights. Two thin diagonal cyan beams shoot up from city. Foreground: golden-orange wind-rippled sand dunes and winding sandy path. Left dune ridge: one man from behind, short dark hair, long dark red cloak, standing beside one fluffy light-brown alpaca facing right in profile, long dark shadows. Extreme right foreground: one large saguaro cactus with pink neon outline, one much smaller saguaro behind it. Small glowing turquoise oasis pool below. Curved elevated futuristic monorail track sweeps from bottom-right corner to mid-right on dark pillars, bright golden-yellow glowing edge, carrying one small sleek silver-blue train. Warm sunset sand light vs cool cyan-purple neon glow, epic, highly detailed."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 229.8,
    "tps_min": 226.1,
    "tps_max": 259.2,
    "ttft": 22.42,
    "seconds": 23.6,
    "out_tokens": 5431
   },
   "value": {
    "out_tokens": 4207,
    "cost": 0.0051822,
    "seconds": 15.9,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 2.85,
    "per_dollar": 2316,
    "per_correct_cost": 0.000432,
    "index": 6.9,
    "index_rank": 23
   }
  },
  {
   "id": "claude-sonnet-5-6",
   "name": "Claude Sonnet 5.6",
   "lab": "Anthropic",
   "icon": "logos/claude-color.svg",
   "released": "2026-12-19",
   "price_in": 2,
   "price_out": 10,
   "vision": true,
   "alpaca": {
    "out_tokens": 12863,
    "cost": 0.129154,
    "seconds": 78.0,
    "finish": "stop",
    "status": "ok",
    "score": 83.3,
    "criteria": {
     "anatomy": 2,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 70.0
    },
    "rationale": {
     "anatomy": "joints 2/4, chest and rump; level 2.02",
     "craft": "level 3.86; none",
     "pace": "0.0 cycles/s (confidence 0.15), 12.51% change per frame",
     "smoothness": "frame change [12.71, 11.6, 12.97], spread 0.11",
     "proportions": "neck 1.14, head 0.48, leg/depth 1.24 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks in place as mountains, clouds and flowers move behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 225.9,
     "neck_len": 238.1,
     "head_len": 93.8,
     "leg_len": 130,
     "neck_body": 1.136,
     "head_body": 0.485,
     "leg_depth": 1.244
    },
    "smoothness": {
     "changed": [
      12.71,
      11.6,
      12.97
     ],
     "mean": 12.43,
     "spread": 0.11,
     "score": 4
    },
    "pace": {
     "cadence": 0.0,
     "strength": 0.15,
     "mean_change": 12.51,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 5.77,
    "motion_changed": 12.97,
    "motion_leg": 22.26,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 83.3,
    "record": [
     24,
     4,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 15564,
    "cost": 0.156088,
    "seconds": 85.3,
    "finish": "stop",
    "status": "ok",
    "score": 92.0,
    "criteria": {
     "typography": 8.5,
     "layout": 9.0,
     "colour": 9.5,
     "completeness": 10,
     "originality": 9.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 94.0,
     "openai-gpt-6-sol": 90.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed landing page with a strong, cohesive aesthetic, excellent use of color to fit the theme, and all required sections seamlessly integrated.",
     "openai-gpt-6-sol": "Distinctive illustrations and a cohesive visual system carry every required section, though some supporting text is small and faint."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 537,
    "cost": 0.007976,
    "seconds": 5.2,
    "finish": "stop",
    "status": "ok",
    "score": 78.0,
    "criteria": {
     "subjects": 9.5,
     "layout": 7.5,
     "colour": 7.0,
     "style": 8.0,
     "overall": 7.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 78.0,
     "openai-gpt-6-sol": 78.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all key elements but differs in specific design details like the city architecture, the size of the subjects in the foreground, and the overall color tone being slightly warmer with less atmospheric haze.",
     "openai-gpt-6-sol": "All key elements are present, but the traveller and alpaca are much larger, the towers and track shift, and the sunset is more saturated."
    },
    "judges": 2,
    "prompt": "Cinematic digital matte painting, wide 16:9, retro-futuristic desert at twilight. Sky fades from deep navy with sparse stars at top, through dusty purple, to glowing orange at the horizon, brightest on the right. Upper left: one large thin white crescent moon, lit on its lower right, with the faint dark disc visible.\n\nCenter-right: a futuristic city with exactly three tall towers. The middle tallest is a teal glass needle spire encircled near its top by a glowing cyan halo ring. The left, shorter teal curved tower carries a vertical cyan neon sign reading \"OASIS\". The right tower is curved, with purple neon. At their base are tiered saucer-like disc buildings with teal light bands and many small lit skyscrapers. Pale teal searchlight beams angle up into the sky from behind the city.\n\nLeft foreground: on a dune crest, a shaggy brown alpaca, seen from behind with head in profile facing right, stands left of a dark-haired man in a long deep-red cloak, his back to viewer, gazing at the city.\n\nRight: an elevated curving monorail with glowing golden edges snakes from the bottom right corner back to the city, carrying one small sleek silver train at mid-distance. Beyond it lies a turquoise oasis pool. Far right foreground: a tall saguaro cactus with several arms, outlined in pink neon. A small distant saguaro and low shrubs stand at the right edge.\n\nRippled orange sand dunes, windblown sand wisps, footprints at lower left, soft warm rim light, cool shadows, highly detailed, subtle film grain."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 129.8,
    "tps_min": 125.5,
    "tps_max": 135.4,
    "ttft": 0.64,
    "seconds": 7.3,
    "out_tokens": 938
   },
   "value": {
    "out_tokens": 511,
    "cost": 0.00596,
    "seconds": 3.8,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 23.48,
    "per_dollar": 2013,
    "per_correct_cost": 0.000497,
    "index": 18.4,
    "index_rank": 7
   }
  },
  {
   "id": "claude-opus-5-6",
   "name": "Claude Opus 5.6",
   "lab": "Anthropic",
   "icon": "logos/claude-color.svg",
   "released": "2026-12-19",
   "price_in": 4,
   "price_out": 20,
   "vision": true,
   "alpaca": {
    "out_tokens": 19045,
    "cost": 0.381948,
    "seconds": 150.5,
    "finish": "stop",
    "status": "ok",
    "score": 89.5,
    "criteria": {
     "anatomy": 3,
     "craft": 4,
     "pace": 1,
     "smoothness": 4
    },
    "by_judge": {
     "jev+openai-gpt-6-sol": 81.2
    },
    "rationale": {
     "anatomy": "joints 3/4, chest and rump; level 2.91",
     "craft": "level 3.92; none",
     "pace": "3.33 cycles/s (confidence 0.47), 14.58% change per frame",
     "smoothness": "frame change [14.22, 15.04, 15.48], spread 0.08",
     "proportions": "neck 1.49, head 0.55, leg/depth 2.09 (diagnostic, not scored)"
    },
    "verdict": {
     "jev+openai-gpt-6-sol": "A cream-colored alpaca walks to the right along a path with mountains and flowers behind it."
    },
    "setting": null,
    "ratios": {
     "body_len": 187.4,
     "neck_len": 240.3,
     "head_len": 95.9,
     "leg_len": 185,
     "neck_body": 1.49,
     "head_body": 0.552,
     "leg_depth": 2.086
    },
    "smoothness": {
     "changed": [
      14.22,
      15.04,
      15.48
     ],
     "mean": 14.91,
     "spread": 0.08,
     "score": 4
    },
    "pace": {
     "cadence": 3.33,
     "strength": 0.47,
     "mean_change": 14.58,
     "score": 1
    },
    "judges": 2,
    "rubric": "v13",
    "scale": 4,
    "motion": 5.52,
    "motion_changed": 15.48,
    "motion_leg": 28.28,
    "compliance": 4,
    "compliance_notes": [],
    "score_pairwise": 89.5,
    "record": [
     33,
     3,
     0
    ],
    "method": "pairwise"
   },
   "design": {
    "out_tokens": 28074,
    "cost": 0.562376,
    "seconds": 224.3,
    "finish": "stop",
    "status": "ok",
    "score": 94.0,
    "criteria": {
     "typography": 9.0,
     "layout": 9.0,
     "colour": 9.5,
     "completeness": 10,
     "originality": 9.5
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 96.0,
     "openai-gpt-6-sol": 92.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "A beautifully executed landing page with a highly original retro-futuristic aesthetic, excellent use of custom illustration, and a flawless layout.",
     "openai-gpt-6-sol": "Distinctive lettering, bespoke illustrations and a cohesive palette make this a polished, complete page, though the oversized hero title clips at the right edge."
    },
    "judges": 2
   },
   "recreate": {
    "out_tokens": 577,
    "cost": 0.016752,
    "seconds": 7.6,
    "finish": "stop",
    "status": "ok",
    "score": 76.0,
    "criteria": {
     "subjects": 9.5,
     "layout": 7.5,
     "colour": 7.0,
     "style": 7.0,
     "overall": 7.0
    },
    "by_judge": {
     "gemini-3-1-pro-preview": 80.0,
     "openai-gpt-6-sol": 72.0
    },
    "notes": {
     "gemini-3-1-pro-preview": "The recreation includes all main subjects in similar positions, but the architectural details of the city differ, the moon is full with a crescent shadow instead of just a crescent, and the lighting is slightly harsher.",
     "openai-gpt-6-sol": "All key elements are present and broadly placed alike, but the larger foreground figures and moon, shifted train, stronger beams, and sharper neon rendering make the recreation distinguishable."
    },
    "judges": 2,
    "prompt": "Cinematic photorealistic sci-fi digital painting, wide 16:9, a futuristic neon city in a desert at twilight. Left foreground: on a wind-blown dune crest, seen from behind, a dark-haired man in a long dark crimson cloak stands gazing at the city; immediately to his left stands one fluffy brown alpaca, head turned right. Upper left sky: a huge thin crescent moon, lit on its lower-right edge, faint dark disc visible. Centre-right midground: the city, with three skyscrapers. The tallest, central, is a tapering glass spire with a glowing cyan neon halo ring around its top. Left is a shorter curved, pointed teal-lit tower with a vertical cyan neon sign on its left side reading \"OASIS\". Right is a similar curved tower outlined in purple neon. At their base, low tiered saucer-shaped buildings with glowing teal and warm light bands, surrounded by small dark city blocks. Four pale teal searchlight beams rise into the sky, two tall ones forming a wide V. Right: an elevated monorail track on pillars with glowing golden edges snakes in an S-curve from the city to the lower-right corner, carrying one sleek white-silver train. Behind it, a turquoise oasis pool with soft reflections. Far right foreground: a tall multi-armed saguaro cactus outlined in pink neon, a small plain cactus behind it. Rippled orange sand dunes fill the foreground, with drifting dust and deep shadows. Sky gradient: deep navy with scattered small stars, through violet and mauve, to glowing orange at the right horizon. Teal-orange-purple palette, atmospheric haze, subtle film grain, highly detailed."
   },
   "speed": {
    "status": "ok",
    "runs": 3,
    "tps": 100.8,
    "tps_min": 97.5,
    "tps_max": 101.5,
    "ttft": 0.7,
    "seconds": 9.0,
    "out_tokens": 881
   },
   "value": {
    "out_tokens": 490,
    "cost": 0.0115,
    "seconds": 4.9,
    "finish": "stop",
    "status": "ok",
    "correct": 12,
    "total": 12,
    "per_q": [
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true,
     true
    ],
    "per_1k": 24.49,
    "per_dollar": 1043,
    "per_correct_cost": 0.000958,
    "index": 13.5,
    "index_rank": 12
   }
  }
 ],
 "judges": [
  "gemini-3-1-pro-preview",
  "openai-gpt-6-sol"
 ],
 "image_model": "nano-banana-2-1",
 "contestant_spend": 27.77,
 "questions": 12,
 "pairwise_pairs": 578,
 "judge_note": "Alpaca cards are scored differently from the other tabs: a small vision model records what is in the four frames, and Jev, a decision model, maps those observations onto the 0-4 rubric. Design and recreation cards were scored by Claude Opus 5.5 and GPT-6 Sol before 2026-11-25, and by Gemini 3.1 Pro and GPT-6 Sol after Claude Opus 5.5 became a contestant.",
 "run_note": "The first ten models ran on 2026-11-16; seventeen more ran on 2026-11-25; NVIDIA Nemotron 3.5 Lightning ran on 2026-11-28; Amazon Ergo 1.0 ran on 2026-12-01; MiniMax M4 ran on 2026-12-03; Qwen 4 35B A3B ran on 2026-12-04; GPT-6.3 Astra ran on 2026-12-11."
};
