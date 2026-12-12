/**
 * Icon subjects. One entry per icon; the style comes from style.ts.
 * `probe: true` marks the small set the design iterations render each round:
 * it covers a device with "> via", the logo mark, an abstract concept, a
 * status glyph, a person/communication object and a security object.
 */

export interface IconSubject {
  name: string
  subject: string
  probe?: boolean
}

export const ICONS: IconSubject[] = [
  {
    name: "cli",
    probe: true,
    subject: `a compact, chunky open laptop in strict isometric view facing bottom-left (hinge at back-right, thick keyboard base extending toward bottom-left, thick upright screen at the back). The recessed interior dark screen panel is framed by a thick primary-colour bezel and displays the terminal prompt "> via" with a solid block cursor in large, bold interior detail cream monospace filling 65% of the screen width. The chunky primary-colour keyboard deck has only 8 oversized, blank, rounded keycaps in interior detail cream arranged in a simple 2x4 grid plus one wide blank spacebar (no letters on keys).`,
  },
  {
    name: "relay",
    probe: true,
    subject: `a Viaalink Relay, shown as what it does: traffic passes through it. A compact, chunky upright server box in strict isometric view (front face toward bottom-left, depth side toward bottom-right, top plane visible) in the primary colour. One thick, smooth tube in the secondary contrasting colour runs straight THROUGH the box along the isometric left-right axis: it enters the left side and exits the right side, both open round tube ends clearly visible sticking out, like a pipe passing through a station. The front face has a wide recessed interior dark window showing, from left to right, three small rounded interior detail cream packet squares in a row followed by one bold interior detail cream chevron ">" pointing right, so it reads as "data being forwarded". The top plane carries a small embossed interior detail cream interlocking-link emblem (the central link of the Viaalink mark). Never sync arrows, never a router with antennas, never cables.`,
  },
  {
    name: "link",
    probe: true,
    subject: `two chunky links of a real chain, interlocked, running diagonally from bottom-left to top-right in strict isometric view, matching the attached FLAT LINK DIAGRAM exactly in topology: a primary-colour closed stadium-shaped loop at the lower-left and a secondary-contrasting-colour closed stadium-shaped loop at the upper-right, tilted at a different angle. Each loop passes THROUGH the other one's open hole: at the upper-left crossing the secondary loop lies OVER the primary loop, at the lower-right crossing the primary loop lies OVER the secondary loop. Both loops are solid and unbroken, uniform rounded cross-section, no cuts or gaps. Never two separate rings side by side, never a loop resting on top of the other.`,
  },
  {
    name: "check",
    probe: true,
    subject: `a thick, chunky, clearly asymmetric 3D rounded checkmark standing vertically upright on the centre of a flat horizontal circular coin-shaped pedestal base in strict isometric view (short lower-left downward tick stroke and a long upper-right upward stroke at least 2.5x as long as the left stroke, forming an unmistakable asymmetric checkmark ✓ and never a symmetric letter V; broad vertical front face angled toward bottom-left, thick extruded depth side toward bottom-right). The upright checkmark is in the primary colour, and the flat circular coin pedestal base is in the secondary contrasting colour.`,
  },
  {
    name: "notetaker",
    probe: true,
    subject: `a compact, chunky pill-shaped studio microphone standing strictly vertical at 90 degrees (capsule long axis pointing straight up toward the top edge of the canvas, never tilted or lying sideways), held by a thick U-shaped yoke mounted on a flat horizontal circular pedestal base at the bottom, with a small chunky rounded-square notepad tile leaning against the front-right of the base. The vertical microphone capsule has a uniform primary-colour lower body and outer shell framing a single flat recessed interior dark grille on its upper front-left face, scored with 3 unbroken horizontal pill slots in interior detail cream (no vertical centre divider bar, no tiny pinholes). The U-shaped yoke and flat horizontal circular base are in the secondary contrasting colour, and the leaning primary-colour notepad shows an interior detail cream page with 2 bold horizontal lines.`,
  },
  {
    name: "lock",
    probe: true,
    subject: `a compact, thick-bodied rounded square padlock standing vertically upright with a closed U-shaped cylindrical shackle rising straight up from the top plane in strict isometric view (vertical front-left main face, vertical bottom-right side extrusion, and horizontal top shoulder plane around the upright shackle — never lying flat on its back). The upright padlock body is in the primary colour, the thick closed shackle on top is in the secondary contrasting colour, and the centre of the vertical front-left face features a large, bold recessed interior dark keyhole framed by a thick interior detail cream collar.`,
  },
  // --- story set: the showcase explainer (via.yaml -> via up -> Relay -> HTTPS -> world) ---
  {
    name: "config",
    subject: `a via.yaml configuration file: a thick, chunky rounded rectangular sheet standing upright in strict isometric view with its top-right corner folded over, in the primary colour. Its front-left face is a recessed interior dark panel showing 5 short horizontal rounded code bars in interior detail cream with stepped indentation like YAML (bar 1 flush left, bars 2-3 indented once, bars 4-5 indented twice), no letters. A small secondary-colour tab sits on the left edge.`,
  },
  {
    name: "globe",
    subject: `a chunky matte globe sphere in the primary colour on a short secondary-colour pedestal stand with a curved arm, in strict isometric view. Two or three simple, rounded, blob-shaped continents in interior detail cream sit on the sphere; one thick cream meridian ring wraps around it. No grid of thin lines.`,
  },
  {
    name: "phone",
    subject: `a chunky modern smartphone standing upright in strict isometric view, thick rounded body in the primary colour, its recessed interior dark screen on the front-left face showing one large rounded cream card with a small secondary-colour padlock badge at its top, like a secure web page. No letters.`,
  },
  {
    name: "browser",
    subject: `a chunky browser window standing upright in strict isometric view, showing a real web page: a thick rounded frame in the primary colour with a top bar holding three small cream dots and a cream address pill with a tiny secondary-colour padlock. The recessed interior dark content area shows a miniature live web page in interior detail cream: a full-width header bar across the top, below it on the left a large rounded image block with a simple cut-out mountain-and-sun silhouette, and on the right three short horizontal text bars of decreasing length plus one small primary-colour rounded button. A chunky cream mouse-pointer arrow, outlined in the secondary colour, hovers over the button, slightly in front of the window. No letters.`,
  },
  // --- social ---
  {
    name: "meet",
    subject: `a chunky video-meeting screen standing upright in strict isometric view: a thick rounded frame in the primary colour with a compact cylindrical camera barrel in the secondary contrasting colour mounted centrally on its top plane (showing a small recessed interior dark lens with an interior detail cream centre dot). The wide recessed interior dark screen on the front-left face is divided into a clean two-up meeting grid displaying two large, simplified rounded head-and-shoulders participant silhouettes side by side in interior detail cream. Maximum three parts, no letters.`,
  },
  {
    name: "chat",
    subject: `two overlapping, chunky 3D rounded speech bubbles standing upright in strict isometric view, showing end-to-end encrypted messaging. The larger front-left speech bubble (tail at bottom-left) is in the primary colour and frames a recessed interior dark panel displaying two bold horizontal message bars in interior detail cream. Slightly behind and above it to the top-right sits a chunky reply speech bubble (tail at bottom-right) in the secondary contrasting colour, and a compact upright padlock badge in the secondary contrasting colour with an interior detail cream keyhole dot is mounted at the lower-right corner of the front bubble. Maximum three parts, no letters.`,
  },
  {
    name: "call",
    subject: `a chunky smartphone standing upright in strict isometric view with a thick rounded body in the secondary contrasting colour and a large recessed interior dark screen on its front-left face. Emerging forward in bold 3D relief across the centre of the screen is an oversized, chunky diagonal telephone handset in the primary colour (thick earpiece at top-left, curved bridge, thick mouthpiece at bottom-right), flanked on the upper-right of the recessed interior dark screen by two thick, rounded vertical voice-level bars in interior detail cream. One connected object, maximum three parts, no letters. The phone body is ONE clean solid in the secondary contrasting colour on every face, including its side and bottom extrusion: no primary-colour or dark-red under-layer, rim, base slab or shadow plate beneath or around the phone. Both voice bars sit fully inside the dark screen recess, never outside the phone.`,
  },
  {
    name: "files",
    subject: `a chunky upright open file-folder box in strict isometric view in the primary colour (raised tab on the back-left top edge, thick angled pocket wall across the front-left face). Rising snugly out of the folder's recessed interior dark top opening is a thick, rounded document sheet in interior detail cream scored with two bold recessed dark horizontal lines. Mounted across the lower front-left face of the folder is a chunky horizontal slot block in the secondary contrasting colour carrying a bold embossed SHARE symbol in interior detail cream: three round dots joined by two thick lines, one dot on the left and two on the right (the universal share icon), showing files shared straight from your device. Never a chevron ">" on this icon. Maximum three parts, no letters. The front slot block has a recessed interior dark face, so the cream share symbol sits on dark (never cream on cream).`,
  },
  {
    name: "page",
    subject: `a chunky personal profile card standing upright in strict isometric view: a thick rounded rectangular frame in the primary colour resting on a short, wide pedestal tab in the secondary contrasting colour. Its large recessed interior dark front-left panel shows a bold, simplified person bust silhouette (round head above rounded shoulders) in interior detail cream on the upper half, and two thick horizontal rounded bio bars in interior detail cream stacked cleanly below it. Maximum three parts, no letters.`,
  },
  // --- notetaker ---
  {
    name: "record",
    subject: `a chunky modern smartphone lying flat horizontally on a meeting table in strict isometric view, its thick rounded body in the secondary contrasting colour and its broad recessed interior dark screen facing upward on the top plane. Rising in bold 3D relief from the centre of the screen is a large, chunky circular record button disc in the primary colour framed by a thick circular collar in interior detail cream, with two short horizontal rounded audio-level bars in interior detail cream at the lower end of the screen. Maximum three parts, no letters. The phone body is ONE clean solid in the secondary contrasting colour on every face, including its side and bottom extrusion: no primary-colour or dark-red under-layer, rim, base slab or shadow plate beneath or around the phone.`,
  },
  {
    name: "transcribe",
    subject: `a chunky modern smartphone standing upright in strict isometric view in the primary colour, showing speech turning into text on the device. Plugged into the left side of the phone is a thick, chunky rounded audio block in the secondary contrasting colour carrying three vertical rounded sound-wave bars (short, tall, short) in interior detail cream. On the phone's recessed interior dark front-left screen, a short, thick ARROW with a shaft and a rounded head (→, never a terminal chevron ">") in interior detail cream on the left points to three clean horizontal rounded text bars in interior detail cream stacked on the right. Maximum three parts, no letters.`,
  },
  {
    name: "minutes",
    subject: `a chunky smartphone base in the secondary contrasting colour standing upright in strict isometric view, with an oversized, thick rounded notebook card in the primary colour rising vertically out of its screen so the top of the card extends proudly above the phone frame. The notebook card's recessed interior dark front-left panel displays three neat rows of structured meeting minutes in interior detail cream: each row consists of one bold circular bullet dot on the left followed by one thick horizontal text bar on the right. Maximum three parts, no letters.`,
  },
  {
    name: "report",
    subject: `a chunky upright executive report board in strict isometric view: a thick rounded rectangular slab in the primary colour held at the top edge by a wide, chunky clamp clip in the secondary contrasting colour. Its large recessed interior dark front-left panel displays three chunky vertical bar-chart columns of ascending height (short, medium, tall) in interior detail cream across the upper half, and two bold horizontal summary bars in interior detail cream across the lower half. Maximum three parts, no letters.`,
  },
  // --- ai / mcp ---
  {
    name: "ai-a",
    subject: `an autonomous AI agent console — a terminal that runs itself — standing upright in strict isometric view: a compact, chunky upright monitor block in the primary colour resting on a thick pedestal base in the secondary contrasting colour. Its recessed interior dark front-left screen displays a large, bold terminal caret ">" on the left driving a clean four-point diamond spark star on the right, both in interior detail cream. Projecting from the front of the base is a single oversized, chunky rounded action keycap in the primary colour embossed with a bold right-pointing play triangle in interior detail cream (one autonomous run button instead of a manual typing keyboard). Maximum three parts, no letters.`,
  },
  {
    name: "ai-b",
    subject: `a chunky, square 3D processor chip module standing upright in strict isometric view: a thick rounded-square body in the primary colour with three stubby, thick rounded contact pins in the secondary contrasting colour projecting from its left side and three matching secondary-colour contact pins projecting from its right side. Framed inside the centre of its front-left face is a large recessed interior dark screen panel displaying the terminal prompt "> via" with a solid block cursor in bold interior detail cream monospace. Maximum three parts.`,
  },
  {
    name: "ai-c",
    subject: `a chunky upright automation controller block in strict isometric view: a thick primary-colour terminal housing whose recessed interior dark front-left screen shows a bold chevron ">" in interior detail cream on the left driving three stacked horizontal task bars in interior detail cream on the right. Mounted across the lower front ledge is a thick horizontal slider track in the secondary contrasting colour with a chunky cylindrical lever knob in the primary colour pushed all the way to the right, showing hands-free execution. Maximum three parts, no letters.`,
  },
  {
    name: "mcp-a",
    subject: `a Model Context Protocol connector shown as the plug that lets an AI agent drive an app: two chunky isometric blocks docking together along the left-right axis in strict isometric view. On the left is a chunky primary-colour plug housing with a recessed interior dark front badge displaying a bold chevron ">" in interior detail cream, and two thick cylindrical prongs in the secondary contrasting colour projecting from its right face. On the right is a chunky app-socket block in the secondary contrasting colour with two matching recessed interior dark round socket holes receiving the prongs and a small embossed primary-colour interlocking-link emblem on its top plane. Maximum three parts, no letters.`,
  },
  {
    name: "mcp-b",
    subject: `a chunky upright app dock in the primary colour in strict isometric view, with a thick, rounded cartridge module in the secondary contrasting colour slotting vertically down into a recessed bay in its top plane. The dock's large recessed interior dark front-left screen shows a bold chevron ">" in interior detail cream on the left driving two horizontal tool-control slider bars (each a thick bar with a round knob pip) in interior detail cream on the right, visualising an external agent cartridge plugging in to drive the app's tools. Maximum three parts, no letters.`,
  },
  {
    name: "mcp-c",
    subject: `a chunky universal bridge coupler in strict isometric view: a wide, thick adapter block in the primary colour flanked on its left and right ends by two thick cylindrical coupler collars in the secondary contrasting colour. Its wide recessed interior dark front-left window shows, from left to right, a bold terminal chevron ">" in interior detail cream connected by a short horizontal bar into a chunky C-shaped open-end wrench jaw in interior detail cream facing right, visualising a prompt directly driving a tool. Maximum three parts, no letters.`,
  },
  // Hero scenes (homepage/showcase intro): one diorama tile, not a UI icon.
  {
    name: "scene-doctor",
    subject: `ONE chunky isometric diorama desk-toy: a single thick rounded-square desk slab in the secondary contrasting colour as the base tile, everything else standing on it. On the back-left of the slab sits a friendly, faceless, rounded toy figure of a doctor (pill-shaped body in interior detail cream like a white coat, round head with no face, a thick primary-colour stethoscope loop around the neck). On the front-centre of the slab lies a chunky smartphone flat on the desk, its recessed interior dark screen facing up showing one large primary-colour circular record button. On the right of the slab stands a small chunky open laptop in the primary colour whose recessed interior dark screen shows three cream text lines. One thick, smooth, unbroken cable in the primary colour runs across the desk from the phone to the laptop, connecting them. A small chunky padlock in the primary colour with a cream shackle sits on the phone's top edge. Treat the whole diorama as one compact object; no letters, no logos, no other people.`,
  },
  {
    name: "scene-lawyer",
    subject: `ONE chunky isometric diorama desk-toy: a single thick rounded-square desk slab in the secondary contrasting colour as the base tile, everything else standing on it. On the back-left of the slab sits a friendly, faceless, rounded toy figure of a lawyer (pill-shaped body in the primary colour like a suit jacket, a cream collar, round cream head with no face). In front of the figure lies a chunky closed case folder in interior detail cream. On the front-centre of the slab lies a chunky smartphone flat on the desk, its recessed interior dark screen facing up showing one large primary-colour circular record button. On the right of the slab stands a small chunky open laptop in the primary colour whose recessed interior dark screen shows three cream text lines. One thick, smooth, unbroken cable in the primary colour runs across the desk from the phone to the laptop, connecting them. A small chunky padlock in the primary colour with a cream shackle sits on the phone's top edge. Treat the whole diorama as one compact object; no letters, no logos, no other people.`,
  },
  {
    name: "scene-student",
    subject: `ONE chunky isometric diorama desk-toy on a single thick rounded-square slab in the secondary contrasting colour as the base tile, everything else standing on it, matching the attached desk scene exactly in camera, slab shape, figure style and material. People are friendly, faceless, rounded toy figures (pill-shaped body, round head with no face, no hands detail). One student toy figure (body in the primary colour like a hoodie, a small cream backpack) sits at the back-left behind a stack of two chunky books in interior detail cream. On the front-centre lies a chunky smartphone flat on the slab, its recessed interior dark screen facing up showing one large primary-colour circular record button. On the right stands a small chunky open laptop in the primary colour whose recessed interior dark screen shows three cream text lines. One thick, smooth, unbroken primary-colour cable runs from the phone to the laptop. Treat the whole diorama as one compact object; no letters, no numbers, no logos.`,
  },
  {
    name: "scene-school",
    subject: `ONE chunky isometric diorama desk-toy on a single thick rounded-square slab in the secondary contrasting colour as the base tile, everything else standing on it, matching the attached desk scene exactly in camera, slab shape, figure style and material. People are friendly, faceless, rounded toy figures (pill-shaped body, round head with no face, no hands detail). A school-board / parents meeting: a chunky round table in interior detail cream in the centre of the slab, with three toy figures seated around its back half (one in the primary colour, two in cream with primary-colour collars), one of them slightly taller like a teacher. In the middle of the round table lies a chunky smartphone flat, its recessed interior dark screen facing up showing one large primary-colour circular record button, with a small primary-colour padlock on its edge. Treat the whole diorama as one compact object; no letters, no numbers, no logos.`,
  },
  {
    name: "scene-kids",
    subject: `ONE chunky isometric diorama desk-toy on a single thick rounded-square slab in the secondary contrasting colour as the base tile, everything else standing on it, matching the attached desk scene exactly in camera, slab shape, figure style and material. People are friendly, faceless, rounded toy figures (pill-shaped body, round head with no face, no hands detail). Two small child toy figures (shorter and rounder than adults, one in the primary colour, one in cream) stand on either side of a big chunky sheet of paper in interior detail cream lying on the slab, the paper showing three thick primary-colour lines each with a bold checkmark at its left, like agreements made together. Next to the paper lies a chunky smartphone flat, its recessed interior dark screen facing up showing one large primary-colour circular record button. Treat the whole diorama as one compact object; no letters, no numbers, no logos.`,
  },
  {
    name: "scene-contract",
    subject: `ONE chunky isometric diorama desk-toy on a single thick rounded-square slab in the secondary contrasting colour as the base tile, everything else standing on it, matching the attached desk scene exactly in camera, slab shape, figure style and material. People are friendly, faceless, rounded toy figures (pill-shaped body, round head with no face, no hands detail). Two adult toy figures (one in the primary colour, one in cream) sit facing each other across the slab. Between them lies a chunky contract sheet in interior detail cream with three thick text bars and one bold wavy signature stroke in the primary colour at the bottom, with a chunky pen in the primary colour resting on it. Beside the contract lies a chunky smartphone flat, its recessed interior dark screen facing up showing one large primary-colour circular record button, and a small primary-colour padlock with cream shackle sits on the phone's edge. Treat the whole diorama as one compact object; no letters, no numbers, no logos.`,
  },
  {
    name: "scene-import",
    subject: `ONE chunky isometric diorama desk-toy on a single thick rounded-square slab in the secondary contrasting colour as the base tile, everything else standing on it, matching the attached desk scene exactly in camera, slab shape, figure style and material. People are friendly, faceless, rounded toy figures (pill-shaped body, round head with no face, no hands detail). No people. On the back-left of the slab stand two chunky external recording devices: a small handheld voice recorder in the primary colour with a cream grille, and a chunky video camera in cream with a primary-colour lens ring. From each device a thick, smooth, unbroken primary-colour cable runs forward and joins at a chunky smartphone standing upright at the front-right, its recessed interior dark front-left screen showing a short cream arrow pointing to three cream text lines, speech turned into text. Treat the whole diorama as one compact object; no letters, no numbers, no logos.`,
  },
  {
    name: "scene-search",
    subject: `ONE chunky isometric diorama desk-toy on a single thick rounded-square slab in the secondary contrasting colour as the base tile, everything else standing on it, matching the attached desk scene exactly in camera, slab shape, figure style and material. People are friendly, faceless, rounded toy figures (pill-shaped body, round head with no face, no hands detail). No people. On the left of the slab stands a neat vertical stack of four chunky session cards in alternating primary colour and interior detail cream, each card showing two thick text bars, like an archive of recorded meetings. On the right a large chunky magnifying glass with a thick primary-colour handle and a thick cream ring leans against the stack, its lens a recessed interior dark disc showing one bold cream text bar. A chunky smartphone lies flat in front of the stack, its recessed interior dark screen facing up showing three cream text lines. Treat the whole diorama as one compact object; no letters, no numbers, no logos.`,
  },
]

/** Concepts for the owner to choose from (2026-11-12): Caddy redo, Let's Encrypt store, DNS provider.
 *  Sketches only (AI for concepts); the chosen one is built in Blender. */
export const CONCEPTS: IconSubject[] = [
  {
    name: "user",
    subject: `one person: a rounded bust with a cream round head and a primary-colour body/shoulders, standing alone (an account/user). Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "key",
    subject: `an API key: a chunky primary-colour key with a round bow that has a cream hole, and a small cream tag hanging from the bow. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "shield",
    subject: `privacy shield: a thick upright primary-colour shield with a cream rim and a big embossed cream check mark on it. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "firewall",
    subject: `firewall: Device family: a compact rounded box with a short thick round cream pipe port sticking out of the left side and one out of the right side (like the attached Relay). Its front face is a brick wall pattern (cream mortar lines on the primary colour), one small glowing light. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "cloud",
    subject: `a chunky puffy primary-colour cloud with a flat cream underside, soft and rounded. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "container",
    subject: `a generic shipping container: a ribbed primary-colour box with cream corner posts and two cream doors on its short end. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "cluster",
    subject: `a cluster: three small identical rounded server cubes on one shared cream base plate, connected by short cream pipes in a triangle. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "vm",
    subject: `virtual machine: Device family: a compact rounded box with a short thick round cream pipe port sticking out of the left side and one out of the right side (like the attached Relay). Its front face has a navy screen showing a smaller cream box inside it (a machine inside a machine). Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "cache",
    subject: `cache: a short chunky database cylinder (two disks) with a big cream lightning bolt on its front. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "queue",
    subject: `message queue: a cream pipe running left to right with three primary-colour rounded packets/envelopes lined up inside a transparent-looking channel on top of a low primary-colour base. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "bucket",
    subject: `object storage bucket: a primary-colour pail with a cream rim and handle, two small cream file sheets sticking up out of it. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "api",
    subject: `API: Device family: a compact rounded box with a short thick round cream pipe port sticking out of the left side and one out of the right side (like the attached Relay). Its front face has a navy screen with cream curly braces glyph { } (just the two braces). Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "webhook",
    subject: `webhook: a thick primary-colour hook shape (like a fishing/hanger hook) with a cream round packet ball caught in its curve. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "loadbalancer",
    subject: `load balancer: a compact rounded box with ONE cream pipe port on the left and THREE cream pipe ports fanning out on the right, a small cream scale/balance glyph on its front. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "switch",
    subject: `network switch: a low wide flat primary-colour box, its front face a row of eight small navy square ports with tiny glowing lights above them; cream pipe ports on both sides. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "cicd",
    subject: `CI/CD pipeline: a thick primary-colour infinity loop (figure eight lying flat, standing upright) with a cream arrow head on it showing the direction. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "monitoring",
    subject: `monitoring: Device family: a compact rounded box with a short thick round cream pipe port sticking out of the left side and one out of the right side (like the attached Relay). Its front face is a navy screen with a cream line chart (a rising zig-zag pulse line). Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "logs",
    subject: `logs: an upright paper scroll, primary-colour roll ends with a cream sheet in between showing short navy text lines. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "bell",
    subject: `notification bell: a chunky primary-colour bell with a cream clapper ball and a small cream dot badge. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "search",
    subject: `search: a chunky magnifying glass, primary-colour ring and handle with a cream glass disc. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "trash",
    subject: `trash bin: a primary-colour rounded bin with a cream lid and three vertical cream grooves on its front. Same family as the attached reference renders (Viaalink Relay, server and database): chunky rounded forms in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text, no letters.`,
  },
  {
    name: "caddy-a",
    subject: `Caddy web server as a gatekeeper box: a compact box like the Relay, with a short round pipe port sticking out of the left side and one out of the right side (traffic passes through). The front face has a navy recess holding a big chunky cream padlock, and under it a thin glowing light strip. Same family as the attached reference renders (Viaalink Relay, modem and server): a chunky rounded device box in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text other than what is asked.`,
  },
  {
    name: "caddy-c",
    subject: `Caddy web server as the front door of your sites: a compact box whose front face has a cream arched door (rounded top) set in a navy recessed doorway, with a small chunky padlock on the door. A round pipe port on the left side. Same family as the attached reference renders (Viaalink Relay, modem and server): a chunky rounded device box in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text other than what is asked.`,
  },
  {
    name: "caddy-d",
    subject: `Caddy web server as a shield box: a low wide box with round pipe ports on the left and right sides, and a thick cream shield standing upright on its top, the shield carrying an embossed padlock. Two small glowing lights on the front edge. Same family as the attached reference renders (Viaalink Relay, modem and server): a chunky rounded device box in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text other than what is asked.`,
  },
  {
    name: "caddy-e",
    subject: `Caddy web server as a box with an emblem: a compact box like the Relay with round pipe ports on both sides; its front face carries an inlaid cream emblem of a padlock inside an orbit ring (a circle with a small ball on it), set in a navy recess. Same family as the attached reference renders (Viaalink Relay, modem and server): a chunky rounded device box in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text other than what is asked.`,
  },
  {
    name: "certstore",
    subject: `Let's Encrypt certificate store: a small upright cabinet with two shallow drawers; the top drawer is pulled half open and a cream certificate card with a red round seal and a ribbon sticks up out of it. A small glowing light on the cabinet. Same family as the attached reference renders (Viaalink Relay, modem and server): a chunky rounded device box in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text other than what is asked.`,
  },
  {
    name: "dns",
    subject: `DNS provider: a compact box with a cream signpost standing on top, the signpost has two arrow-shaped boards pointing in different directions; the front face of the box has a navy recess with three short cream lines like an address list. Same family as the attached reference renders (Viaalink Relay, modem and server): a chunky rounded device box in the primary colour with big soft bevels, cream secondary parts, dark navy only inside recesses, small glowing status lights; strict isometric view, front face toward bottom-left. One object, no tile, no platform, no text other than what is asked.`,
  },
  {
    name: "scene-finance",
    subject: `ONE chunky isometric desk-scene diorama matching the attached desk scenes exactly in camera, island-shaped cream board with a thick primary-colour underside, figure style and material: friendly faceless rounded toy figures (pill-shaped body, round head with no face, no hands), a chunky upright smartphone in the middle with a navy screen showing the Viaalink mark, a record dot and cream text bars, and a thick cream-and-red cable from the phone to an upright card on a small stand on the right. On the left two figures talk: one wears a primary-colour tie, the other round glasses. The card shows a cream bar chart and one chunky euro coin. One small chunky calculator lies on the board. No letters, no numbers, no real logos; keep each object separate.`,
  },
  {
    name: "scene-consult",
    subject: `ONE chunky isometric desk-scene diorama matching the attached desk scenes exactly in camera, island-shaped cream board with a thick primary-colour underside, figure style and material: friendly faceless rounded toy figures (pill-shaped body, round head with no face, no hands), a chunky upright smartphone in the middle with a navy screen showing the Viaalink mark, a record dot and cream text bars, and a thick cream-and-red cable from the phone to an upright card on a small stand on the right. On the left two figures in primary-colour blazer collars talk. The card shows three square sticky notes in a grid. A small flip-chart easel stands at the back of the board. No letters, no numbers, no real logos; keep each object separate.`,
  },
  {
    name: "scene-interview",
    subject: `ONE chunky isometric desk-scene diorama matching the attached desk scenes exactly in camera, island-shaped cream board with a thick primary-colour underside, figure style and material: friendly faceless rounded toy figures (pill-shaped body, round head with no face, no hands), a chunky upright smartphone in the middle with a navy screen showing the Viaalink mark, a record dot and cream text bars, and a thick cream-and-red cable from the phone to an upright card on a small stand on the right. On the left an interviewer figure holding a chunky clipboard and a respondent figure holding a cup. The card shows a speech bubble with two bold quote marks. No other props. No letters, no numbers, no real logos; keep each object separate.`,
  },
  {
    name: "scene-coach",
    subject: `ONE chunky isometric desk-scene diorama matching the attached desk scenes exactly in camera, island-shaped cream board with a thick primary-colour underside, figure style and material: friendly faceless rounded toy figures (pill-shaped body, round head with no face, no hands), a chunky upright smartphone in the middle with a navy screen showing the Viaalink mark, a record dot and cream text bars, and a thick cream-and-red cable from the phone to an upright card on a small stand on the right. Two figures sit on chunky rounded stools, facing each other at an angle. The card shows a target with an arrow in its centre. A small potted plant stands at the back of the board. No letters, no numbers, no real logos; keep each object separate.`,
  },
  {
    name: "scene-board",
    subject: `ONE chunky isometric desk-scene diorama matching the attached desk scenes exactly in camera, island-shaped cream board with a thick primary-colour underside, figure style and material: friendly faceless rounded toy figures (pill-shaped body, round head with no face, no hands), a chunky upright smartphone in the middle with a navy screen showing the Viaalink mark, a record dot and cream text bars, and a thick cream-and-red cable from the phone to an upright card on a small stand on the right. Three figures stand around a small round table; one, the chair, holds a chunky gavel. The card shows a list with three check marks (the minutes). No letters, no numbers, no real logos; keep each object separate.`,
  },
]

export const PROBE = ICONS.filter((i) => i.probe)

/**
 * Flat-only icons: published as flat twins (svg, png/flat, the flat draw.io library, Mermaid) without a
 * 2.5D render. pack.ts fails on any other name that has no 2.5D render, so a missing render never drops
 * an icon silently. A listed name that does have a render still gets its 2.5D files.
 */
export const FLAT_ONLY = new Set([
  // the tutorial mode of the Notu desktop (lead 2026-12-12); its 2.5D twin is still to be made
  "graduation",
  // app icons batch 1 (owner 2026-11-27)
  "server-ports",
  "translate",
  "image-gen",
  "speak",
  "wake",
  "chip",
  "settings",
  "edit",
  "unlock",
  "archive",
  "image",
  "back",
  "close",
  "add",
  "more",
  "mic",
  "send",
  "stop",
  "play",
  "pause",
  "copy",
  "share",
])
