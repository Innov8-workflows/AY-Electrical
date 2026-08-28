/* One-shot: take the site-kit golden body and write AY Electrical's _src/body.html.
   Reads from the kit every time, so it is safe to re-run. */
'use strict';
const fs = require('fs');
const path = require('path');

const KIT = 'C:/Users/Jay/.claude/site-kit';
const ROOT = 'K:/AI/innov8 Workflows/Claude v4/AY Electrical';
let h = fs.readFileSync(path.join(KIT, 'template', 'body.html'), 'utf8');

let n = 0;
function sub(from, to, all) {
  const c = h.split(from).length - 1;
  if (c === 0) { console.error('NO MATCH #' + (n + 1) + ': ' + from.slice(0, 90).replace(/\n/g, '\\n')); process.exitCode = 1; return; }
  if (!all && c > 1) { console.error('AMBIGUOUS (' + c + ') #' + (n + 1) + ': ' + from.slice(0, 90)); process.exitCode = 1; return; }
  h = h.split(from).join(to);
  n++;
}
const I = {
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  plugZap: '<path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="m2 22 3-3"/><path d="M7.5 13.5 10 11"/><path d="M10.5 16.5 13 14"/><path d="m18 3-4 4h6l-4 4"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  siren: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
  cable: '<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"/><path d="M17 21v-2"/><path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"/><path d="M21 21v-2"/><path d="M3 5V3"/><path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"/><path d="M7 5V3"/>',
  clipboardCheck: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  searchCheck: '<path d="m8 11 2 2 4-4"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  store: '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/>',
  hardHat: '<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
  shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  building2: '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
};
const ico = g => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + g + '</svg>';

/* ---------------- brand wordmark ---------------- */
sub('<span>Solutions</span>', '<span>Electrical</span>', true);

/* ---------------- hero ----------------
   Slider swapped for the switch-on clip. The source is 3:4 portrait and the hero
   is landscape on desktop, so a centred cover crop would keep the chairs and
   throw away the ceiling, which is the entire subject. object-position pulls the
   visible band up to the light array. Mobile is narrower than the source, so it
   crops the sides and keeps full height - the Y offset does nothing there. */
sub(`  <!-- HERO MEDIA: swap the slides below for a single <video class="hero-video" autoplay muted loop playsinline poster="..."><source src="data:video/mp4;base64,..." type="video/mp4"></video> -->
  <div class="hero-media" id="heroMedia">
    <div class="hero-slide on" style="background-image:url('{{ASSET:hero1.jpg}}')"></div>
    <div class="hero-slide" style="background-image:{{VAR:hero2.jpg}}"></div>
    <div class="hero-slide" style="background-image:url('{{ASSET:hero3.jpg}}')"></div>
  </div>`,
`  <div class="hero-media" id="heroMedia">
    <video class="hero-video" autoplay muted loop playsinline preload="auto"
           poster="{{ASSET:hero_poster.jpg}}" aria-hidden="true"
           style="object-position:center 8%">
      <source src="{{ASSET:hero.mp4}}" type="video/mp4">
    </video>
  </div>`);


/* The lockup is 3.4:1, so it cannot sit in the square .hero-logo box. Inline
   width and aspect override the direction's logo-leads tokens for this one slot;
   the square symbol still runs in the nav, footer and about signature. */
sub('<span class="hero-logo logo-mark" style="background-image:{{VAR:logo.png}}" role="img" aria-label="{{BUSINESS}}"></span>',
    '<span class="hero-logo logo-mark" style="background-image:{{VAR:logo-wide.png}};aspect-ratio:3.4/1;width:min(88vw,540px)" role="img" aria-label="{{BUSINESS}}"></span>');

sub('<h1>Landscaping and garden transformations across <em>{{TOWN}}</em></h1>',
    '<h1>Commercial and domestic electricians in <em>{{TOWN}}</em></h1>');
sub('<p class="hero-sub">Design, build and maintenance from one local team. Patios, driveways, fencing, planting and grounds care, done properly from the groundwork up.</p>',
    '<p class="hero-sub">First fix to handover on commercial fit-out, plus domestic lighting, rewires, EV charge points and fault finding. Tested and certificated on completion.</p>');
sub('        Get a free quote', '        Get a price');

const heroStrip =
`    <div class="hero-strip">
      <span class="hero-chip">${ico(I.mapPin)}{{TOWN}} and surrounding areas</span>
      <span class="hero-chip">${ico(I.building2)}Commercial and domestic</span>
      <span class="hero-chip opt">${ico(I.clipboardCheck)}Tested and certificated</span>
    </div>`;
sub(h.slice(h.indexOf('    <div class="hero-strip">'), h.indexOf('</div>\n  </div>\n  <div class="hero-dots"')), heroStrip + '\n  ', false);

/* ---------------- trust ---------------- */
const trust =
`      <div class="trust-item">
        ${ico(I.mapPin)}
        <b>{{TOWN}} based</b><span>Covering {{TOWN}} and the surrounding areas</span>
      </div>
      <div class="trust-item">
        ${ico(I.zap)}
        <b>Commercial and domestic</b><span>Fit-out programmes and homes, same pair of hands</span>
      </div>
      <div class="trust-item">
        ${ico(I.clipboardCheck)}
        <b>Certificate on completion</b><span>Installation work tested and the paperwork issued</span>
      </div>
      <div class="trust-item">
        <svg class="icon" viewBox="0 0 24 24"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>
        <b>Accreditations <span class="ph">Placeholder</span></b><span>Send your scheme and insurance logos and they go here</span>
      </div>`;
sub(h.slice(h.indexOf('      <div class="trust-item">'), h.indexOf('\n    </div>\n  </div>\n</section>\n\n<!-- ================= SERVICES')), trust);

/* ---------------- services ---------------- */
sub('<h2 class="title">Landscaping services in {{TOWN}}</h2>', '<h2 class="title">Electrical services in {{TOWN}}</h2>');
sub('<p class="lede">From a single new patio to a full garden rebuild, and the maintenance that keeps it right.</p>',
    '<p class="lede">From a single light fitting to the full electrical package on a fit-out, priced clearly and left tested.</p>');

const SERVICES = [
  [I.lightbulb, 'Lighting Design and Installation', 'Feature, cove, linear and emergency lighting set out properly, so the finished space looks the way it was drawn.'],
  [I.store, 'Commercial Fit-Out', 'The full electrical package on shops, salons and offices, from containment and sub-mains through to handover.'],
  [I.plugZap, 'EV Charge Points', 'Home and workplace charge points installed on their own protected circuit and commissioned before we leave.'],
  [I.cable, 'Consumer Units and Rewires', 'Full and partial rewires and board changes, planned around you still being able to use the building.'],
  [I.siren, 'Fire Alarm and Emergency Lighting', 'Panels, call points, detection and emergency lighting installed, commissioned and logged.'],
  [I.searchCheck, 'Testing and Fault Finding', 'Periodic inspection, landlord reports, and tripping circuits traced back to the cause rather than patched over.'],
];
const svc = SERVICES.map(([g, t, d]) =>
`      <article class="svc rv">
        <div class="svc-ico">${ico(g)}</div>
        <h3>${t}</h3>
        <p>${d}</p>
      </article>`).join('\n');
sub(h.slice(h.indexOf('      <article class="svc rv">'), h.indexOf('\n    </div>\n  </div>\n</section>\n\n<!-- ================= TRANSFORMATIONS')), svc);

/* ---------------- transformations ----------------
   Only one matched pair was supplied. b1/a1 were shot from the same spot, so the
   wipe lines up; nothing else in the batch pairs, and a slider whose two frames
   do not register looks broken. One real row beats two where one is fudged. */
sub('<h2 class="title">Real transformations</h2>', '<h2 class="title">Real jobs, before and after</h2>');
sub('<p class="lede">Drag the handle to see how each garden started and how it was left.</p>',
    '<p class="lede">One job filmed from bare drops to switch on, and one shot before and after. Drag the handle on the second to compare.</p>');

const zigStart = h.indexOf('      <article class="zig-row rv">');
const zigEnd = h.indexOf('\n    </div>\n    <div class="center" style="margin-top:34px">');
const zig =
`      <article class="zig-row rv">
        <div class="zig-media">
          <video autoplay muted loop playsinline preload="auto" poster="{{ASSET:t1_poster.jpg}}"
                 role="img" aria-label="Five bare lighting drops on a kitchen ceiling become five glass pendants, hung level and lit">
            <source src="{{ASSET:t1.mp4}}" type="video/mp4">
          </video>
        </div>
        <div class="zig-copy">
          <span class="num">Project 01</span>
          <h3>Kitchen pendant lighting, from bare drops to switch on</h3>
          <p>Five drops left hanging off a set out line across the ceiling. The positions were marked to centre on the island below, the ceiling made good around each one, then the pendants hung, levelled and lamped so the run reads dead straight from either end of the room.</p>
          <div class="zig-tags"><span>Set out to the island</span><span>Ceiling made good</span><span>Five pendants hung</span><span>Levelled and lamped</span></div>
        </div>
      </article>

      <article class="zig-row rv">
        <div class="zig-media">
          <div class="ba" data-ba>
            <img src="{{ASSET:t2_before.jpg}}" alt="A kitchen island lit by four clear glass pendants on chrome fittings">
            <div class="after-wrap"><img src="{{ASSET:t2_after.jpg}}" alt="The same island with the pendants changed to brass fittings and the ceiling downlights on"></div>
            <div class="ba-lbl b">Before</div>
            <div class="ba-lbl a">After</div>
            <div class="ba-handle"><span class="ba-knob"><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5"/><path d="m15 7 5 5-5 5"/></svg></span></div>
          </div>
        </div>
        <div class="zig-copy">
          <span class="num">Project 02</span>
          <h3>Island pendants swapped from chrome to brass</h3>
          <p>The same four drops over the island, with the cool chrome fittings taken off and warmer brass ones hung in their place, then relamped. In the after shot the ceiling downlights are on as well, so the far end of the room reads as bright as the run over the island.</p>
          <div class="zig-tags"><span>Four fittings swapped</span><span>Chrome out, brass in</span><span>Relamped</span><span class="ph">Placeholder</span></div>
        </div>
      </article>`;
sub(h.slice(zigStart, zigEnd), zig);
sub('<p class="lede" style="font-size:13.5px"><span class="ph">Placeholder</span> More before and after videos drop in here as you send them.</p>',
    '<p class="lede" style="font-size:13.5px"><span class="ph">Placeholder</span> Send more clips like this one and each drops in as another row, alternating left and right down the page.</p>');

/* ---------------- gallery ---------------- */
sub('<h2 class="title">Recent projects</h2>', '<h2 class="title">Recent work</h2>');
sub('<p class="lede">Gardens we have designed, built and planted around {{TOWN}}.</p>',
    '<p class="lede">Domestic and commercial jobs finished in and around {{TOWN}}.</p>');

const GAL = [
  /* g1 was the b2 kitchen until that photo became the Project 02 "before" -
     leaving it here made the same room the gallery lead and the slider opener. */
  ['g1.jpg', 'big', 'Wall lights washing up and down a hallway wall beside framed artwork', 'Hallway wall lighting'],
  ['g2.jpg', '', 'A house front lit at night by soffit downlights and wall lights, with an EV charge point beside the garage', 'Exterior lighting and EV charge point'],
  ['g3.jpg', '', 'A consumer unit with the cover off, showing labelled breakers and dressed cabling', 'Consumer unit and emergency lighting test switches'],
  ['g4.jpg', '', 'A wall mounted fire alarm control panel with a break glass call point beside it', 'Fire alarm panel and call points'],
  ['g5.jpg', '', 'Three black and brass pendants over a kitchen island in a finished open plan kitchen', 'Kitchen island pendant run'],
  ['g6.jpg', '', 'A black EV charge point mounted on a red brick external wall', 'EV charge point on an external wall'],
  ['g7.jpg', '', 'An open distribution board with a row of breakers and colour coded cores dressed to the busbar', 'Distribution board, second fix'],
  ['g8.jpg', '', 'Two wall lights washing light up and down either side of a window recess', 'Wall lights in a window recess'],
  ['g9.jpg', '', 'A chrome feature light hanging in a tall white stairwell', 'Feature light in a stairwell'],
];
const gal = GAL.map(([f, cls, alt, cap]) =>
`      <figure${cls ? ' class="' + cls + '"' : ''}><img loading="lazy" src="{{ASSET:${f}}}" alt="${alt}"><figcaption>${cap}</figcaption></figure>`).join('\n');
sub(h.slice(h.indexOf('      <figure class="big"><img loading="lazy" src="{{ASSET:g14.jpg}}"'), h.indexOf('\n    </div>\n\n    <div class="work-cta rv">')), gal);
sub('<span id="workCount">17</span> project photographs', '<span id="workCount">9</span> job photographs');

/* ---------------- why ---------------- */
sub('<h2 class="title">Built properly, planted properly</h2>', '<h2 class="title">Neat is not cosmetic</h2>');
sub('<p class="lede">Plenty of firms can lay a slab. The difference shows in what is underneath it a year later.</p>',
    '<p class="lede">Anyone can make a light come on. The difference shows the next time somebody has to open the board.</p>');

const WHY = [
  [I.clipboardCheck, 'Certificate on completion', 'Installation work is tested and the certificate is issued when we finish. You get the paperwork, not a promise of it.'],
  [I.hardHat, 'We work alongside other trades', 'Used to fit-out programmes, so first fix lands when the ceiling grid needs it and second fix does not hold up handover.'],
  [I.cable, 'Boards you can actually read', 'Containment set out square and every way labelled, because that is what turns the next fault into a ten minute job.'],
  [I.mapPin, 'Genuinely local', 'Based in {{TOWN}} and working across the surrounding areas, so we are close by if something needs looking at again.'],
  [I.users, 'One point of contact', 'The person who prices the job is the person on site. Nothing gets lost between the quote and the work.'],
  [I.building2, 'Commercial and domestic', 'From a full shop fit-out to a single consumer unit change, handled by the same team.'],
];
const why = WHY.map(([g, t, d]) =>
`      <article class="why-card rv">
        ${ico(g)}
        <h3>${t}</h3>
        <p>${d}</p>
      </article>`).join('\n');
sub(h.slice(h.indexOf('      <article class="why-card rv">'), h.indexOf('\n    </div>\n  </div>\n</section>\n\n<!-- ================= REVIEWS')), why);

/* ---------------- reviews ---------------- */
sub('<b style="color:#78846F">?.?</b>', '<b style="color:var(--brand-dp)">?.?</b>');

/* ---------------- about ---------------- */
sub('alt="The {{BUSINESS}} vehicle on site"', 'alt="The {{BUSINESS}} van parked outside a job"');
sub('alt="{{BUSINESS}} branding and contact details on the vehicle"', 'alt="{{BUSINESS}} livery on the side of the van"');
const aboutStart = h.indexOf('        <p>A {{TOWN}} based landscaping business');
const aboutEnd = h.indexOf('\n        <div class="about-sign">');
const about =
`        <p>{{BUSINESS}} is run by {{OWNER}}, covering {{TOWN}} and the surrounding areas. The work splits between commercial fit-out and domestic installations, and it is the same pair of hands on both.</p>
        <p>Lighting is where most of it ends up. Setting a run out so it centres on what is underneath it, and getting the ceiling made good around every fitting, is the part that makes a room look finished rather than just wired.</p>
        <p><span class="ph">Placeholder</span> Your own story goes here. How long you have been contracting, where you served your time, and the kind of work the business is built around. Two or three sentences in your words and this paragraph gets rewritten.</p>`;
sub(h.slice(aboutStart, aboutEnd), about);
sub('            <b>Dylan <span class="ph">Surname to confirm</span></b>', '            <b>{{OWNER}}</b>');

/* ---------------- areas ---------------- */
sub('aria-label="[PLACEHOLDER] Describe the photograph behind this band"',
    'aria-label="A finished kitchen lit by pendant lights over the island and recessed downlights across the ceiling"');
sub('<p class="lede">Based in {{TOWN}} and working across South Yorkshire. If you are just outside the towns listed it is still worth asking.</p>',
    '<p class="lede"><span class="ph">Placeholder</span> Send the towns you cover and they get listed here. If a job is just outside them it is still worth asking.</p>');
const chipStart = h.indexOf('        <span class="chip core">');
const chipEnd = h.indexOf('\n      </div>\n    </div>\n  </div>\n</section>\n\n<!-- ================= CONTACT');
sub(h.slice(chipStart, chipEnd),
`        <span class="chip core">${ico(I.mapPin)}{{TOWN}}</span>
        <span class="chip ph-chip"><span class="ph">Placeholder</span>Send your full town list</span>`);

/* ---------------- contact ---------------- */
sub('<h2 class="title">Tell us about your garden</h2>', '<h2 class="title">Tell us about the job</h2>');
/* The van carries ay-electrical.co.uk but that domain does not resolve, so there
   is no address to publish. Both rows stay inert placeholders, not dead links. */
sub(`        <a class="contact-row" href="mailto:info@sustainablelandscapesolutions.co.uk">
          <svg class="icon" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <div><small>Email</small><b>info@sustainablelandscapesolutions.co.uk</b></div>
        </a>
        <a class="contact-row" href="https://www.facebook.com/profile.php?id=61589813816171" target="_blank" rel="noopener">
          <svg class="icon" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          <div><small>Facebook</small><b>Follow our latest jobs</b></div>
        </a>`,
`        <div class="contact-row">
          <svg class="icon" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <div><small>Email</small><b><span class="ph">Placeholder</span> Address to confirm</b></div>
        </div>
        <div class="contact-row">
          <svg class="icon" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          <div><small>Facebook</small><b><span class="ph">Placeholder</span> Page link to confirm</b></div>
        </div>`);
sub('placeholder="{{TOWN}}, DN1"', 'placeholder="{{TOWN}}, LS1"');
sub(`              <option>Garden design and build</option>
              <option>Patios and paving</option>
              <option>Driveways</option>
              <option>Fencing and timber</option>
              <option>Planting and borders</option>
              <option>Grounds maintenance</option>`,
`              <option>Lighting design and installation</option>
              <option>Commercial fit-out</option>
              <option>EV charge point</option>
              <option>Consumer unit or rewire</option>
              <option>Fire alarm or emergency lighting</option>
              <option>Testing or fault finding</option>`);
sub('<span>Tell us about the job</span><textarea name="detail" placeholder="Rough size of the garden, what you are hoping for and any timescale.">',
    '<span>Tell us about the job</span><textarea name="detail" placeholder="What needs doing, roughly where, and any timescale.">');

/* ---------------- final CTA ----------------
   The band background becomes a video. A <video> carrying .cta-bg picks up the
   class's position/inset/z-index, but NOT its size: an absolutely positioned
   REPLACED element with auto width resolves to its intrinsic size and ignores
   inset:0, so without an explicit width/height the clip lays out at its own
   1400x644 and blows a 390px viewport sideways (which also stops it autoplaying,
   because Chrome will not start a muted video that is parked off screen). That is
   why the kit's own .hero-video spells out width:100%;height:100%. background-size
   does nothing to a replaced element either, hence object-fit. The clip is 2.17:1
   against a wider band, so object-position holds the pendants in the visible slice. */
sub('  <div class="cta-bg" style="background-image:{{VAR:hero2.jpg}}"></div>',
`  <video class="cta-bg" autoplay muted loop playsinline preload="auto"
         poster="{{ASSET:cta_poster.jpg}}" aria-hidden="true"
         style="width:100%;height:100%;object-fit:cover;object-position:center 75%">
    <source src="{{ASSET:cta.mp4}}" type="video/mp4">
  </video>`);


sub('<h2>Ready to get started on your garden</h2>', '<h2>Need a price on some electrical work</h2>');
sub('<p>Send a couple of photographs and a rough idea of what you want, and you will get a straight answer on what is possible.</p>',
    '<p>Send a couple of photographs or the drawings and you will get a straight answer on cost and programme.</p>');

/* ---------------- footer ---------------- */
sub('<p>Landscaping, garden design and grounds maintenance across {{TOWN}} and the surrounding areas. Domestic and commercial, handled from design through to completion.</p>',
    '<p>Commercial and domestic electrical contractors across {{TOWN}} and the surrounding areas. Fit-out, lighting, EV charge points, fire alarms, testing and fault finding.</p>');
/* No Facebook page supplied, so the mark comes out rather than pointing nowhere. */
const socStart = h.indexOf('          <a href="https://www.facebook.com/profile.php?id=61589813816171" target="_blank" rel="noopener" aria-label="Facebook">');
const socEnd = h.indexOf('          <a href="https://wa.me/{{PHONE_WA}}" target="_blank" rel="noopener" aria-label="WhatsApp">');
sub(h.slice(socStart, socEnd), '');
sub(`          <li><a href="#services">Garden design and build</a></li>
          <li><a href="#services">Patios and paving</a></li>
          <li><a href="#services">Driveways</a></li>
          <li><a href="#services">Fencing and timber</a></li>
          <li><a href="#services">Planting and borders</a></li>
          <li><a href="#services">Grounds maintenance</a></li>`,
`          <li><a href="#services">Lighting design and installation</a></li>
          <li><a href="#services">Commercial fit-out</a></li>
          <li><a href="#services">EV charge points</a></li>
          <li><a href="#services">Consumer units and rewires</a></li>
          <li><a href="#services">Fire alarm and emergency lighting</a></li>
          <li><a href="#services">Testing and fault finding</a></li>`);
sub(`          <li>{{TOWN}}</li>
          <li>Sheffield</li>
          <li>Rotherham</li>
          <li>Barnsley</li>
          <li>And the surrounding areas</li>`,
`          <li>{{TOWN}}</li>
          <li>And the surrounding areas</li>
          <li><span class="ph">Placeholder</span> Full town list to confirm</li>`);
sub(`          <li><a href="mailto:info@sustainablelandscapesolutions.co.uk">info@sustainablelandscapesolutions.co.uk</a></li>
          <li><a href="https://wa.me/{{PHONE_WA}}" target="_blank" rel="noopener">WhatsApp us</a></li>
          <li><a href="https://www.facebook.com/profile.php?id=61589813816171" target="_blank" rel="noopener">Facebook</a></li>`,
`          <li><a href="https://wa.me/{{PHONE_WA}}" target="_blank" rel="noopener">WhatsApp us</a></li>
          <li><span class="ph">Placeholder</span> Email address to confirm</li>
          <li><span class="ph">Placeholder</span> Facebook page to confirm</li>`);
sub('<div class="accred"><span class="ph">Placeholder</span> Accreditation and insurance logos go here once supplied.</div>',
    '<div class="accred"><span class="ph">Placeholder</span> Scheme and insurance logos go here once the certificates are supplied.</div>');

/* ---------------- our work panel ---------------- */
sub('<span>Landscaping and grounds care across {{TOWN}} and South Yorkshire</span>',
    '<span>Commercial and domestic electrical work across {{TOWN}} and the surrounding areas</span>');
sub('id="workQuote">Get a quote for your garden</a>', 'id="workQuote">Get a price for your job</a>');

/* ---------------- reviews carousel data ---------------- */
const revStart = h.indexOf('  var REVIEWS = [');
const revEnd = h.indexOf('\n  var AV = [');
sub(h.slice(revStart, revEnd),
`  var REVIEWS = [
    {n:"[Customer name]", t:"[Placeholder review] Replace this with a real review. Around two or three sentences describing the job and how it went reads best on a card this size.", w:"{{TOWN}}", d:"[Date]"},
    {n:"[Customer name]", t:"[Placeholder review] Real reviews carry far more weight than anything written on the site itself, so this section is deliberately left blank until yours are in.", w:"{{TOWN}}", d:"[Date]"},
    {n:"[Customer name]", t:"[Placeholder review] Send over the wording from your Google or Facebook reviews and each one drops straight into a card like this.", w:"{{TOWN}}", d:"[Date]"},
    {n:"[Customer name]", t:"[Placeholder review] Naming the actual work, a rewire, a board change, a lighting job or an EV charger, helps both customers and search engines understand what you do.", w:"{{TOWN}}", d:"[Date]"},
    {n:"[Customer name]", t:"[Placeholder review] A first name and a town is enough. No need for full names or addresses on a public website.", w:"{{TOWN}}", d:"[Date]"},
    {n:"[Customer name]", t:"[Placeholder review] Six is a good number to start with. The carousel handles as many as you want to add.", w:"{{TOWN}}", d:"[Date]"}
  ];`);
sub('var AV = ["#6D9B52","#0CC1E0","#4E7239","#2E8FA8","#7FA85E","#1AA5C4"];',
    'var AV = ["#1E6FA6","#996800","#155376","#E9A319","#2E7FB4","#7A5200"];');

fs.writeFileSync(path.join(ROOT, '_src', 'body.html'), h);
console.log(n + ' replacements applied -> _src/body.html');
