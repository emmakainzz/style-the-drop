const products = [
  { name: 'Suede jacket', image: 'jacket', alt: 'Model wearing an oversized chestnut suede jacket', detail: 'Rich chestnut suede with an oversized cut.' },
  { name: 'Cherry-red shoulder bag', image: 'bag', alt: 'Glossy cherry-red shoulder bag with silver hardware', detail: 'Glossy leather in a statement shade.' },
  { name: 'Matching knit set', image: 'knit', alt: 'Model wearing a sage rib-knit cardigan and matching skirt', detail: 'A soft ribbed cardigan and skirt in sage.' },
];

const audiences = [
  { name: 'College students', detail: 'From morning lectures to last-minute plans.' },
  { name: 'Young professionals', detail: 'Pieces that carry a look past the workday.' },
  { name: 'Weekend shoppers', detail: 'Easy styling for days with room to wander.' },
];

const platforms = [
  { name: 'TikTok', detail: 'Pitch a short video with a strong opening hook.' },
  { name: 'Instagram', detail: 'Tell the story in a swipe-through carousel.' },
  { name: 'In-person pop-up', detail: 'Build an experience shoppers can try on.' },
];

// Each row pairs a product and audience. Concepts follow platform order.
const briefs = [
  [
    ['The Campus Layer', 'Early lecture. Late plans. Same jacket.', 'Cut on the beat from a lecture outfit to a library look to a gig outfit, using the same suede jacket in each shot.'],
    ['The Lecture-to-Late Edit', 'Save this for the days that turn into nights.', 'Build a three-look carousel with a hoodie for class, a striped shirt for study group, and black denim for a campus show.'],
    ['The Campus Coat Check', 'Bring your everyday fit. Add a little suede.', 'Set up a try-on rail near campus with three layers students can borrow for a mirror photo.'],
  ],
  [
    ['Clock Out in Suede', 'Your 6 p.m. outfit starts at 9.', 'Film an elevator-door transition from office trousers to a dinner outfit, keeping the suede jacket in the same position in the frame.'],
    ['After Hours in Suede', 'The jacket that takes the later reservation.', 'Open with a close-up of the suede, then swipe from a commute look to a relaxed office look to an evening outfit.'],
    ['The After-Work Fitting', 'Swing by on your way out.', 'Host a fitting near a commuter hub with mirrors, three jacket sizes, and cards showing office and evening pairings.'],
  ],
  [
    ['Saturday in Suede', 'A good jacket for plans that keep changing.', 'Follow a Saturday itinerary in 15 seconds, from coffee counter to record shop to a late lunch on the patio.'],
    ['The Long Weekend Layer', 'One jacket, a whole weekend of plans.', 'Show a Saturday market outfit and a Sunday brunch outfit, with a final slide on how to brush and care for suede.'],
    ['The Market Jacket', 'Try it on before your next coffee.', 'Set up at a weekend market with a full-length mirror and a styling rail of denim and striped layers.'],
  ],
  [
    ['One Bag, Three Going-Out Looks', 'Group chat says yes. The bag is already packed.', 'Shoot a quick outfit-change video with three going-out looks. Match-cut on the red bag hitting the model’s shoulder and end with a vote for look one, two, or three.'],
    ['Red Bag, Group Plans', 'Send this to the friend who always plans the night.', 'Make a swipe-through guide with looks for a dorm dinner, a concert, and a birthday, plus a final flat lay of what fits in the bag.'],
    ['The Red Bag Photo Booth', 'Pick a look. Bring a friend. Take the photo.', 'Build a photo booth near campus with changeable backdrops for gig night, birthday dinner, and house party. Let students style and shoot the bag in each scene.'],
  ],
  [
    ['A Pop of Red at Five', 'Desk cleared. Red bag on.', 'Film a bag swap at the office door, then use a quick what-fits reveal to show keys, cards, and the essentials for dinner.'],
    ['From Work to Dinner', 'A little red goes a long way after five.', 'Create a swipe-through carousel with a blazer and tailored trousers on slide one, a dinner outfit on slide two, and a close-up of the cherry-red bag on slide three.'],
    ['The Dinner Reservation Edit', 'Stop in before you head out.', 'Host an after-work pop-up with a desk-to-dinner styling station and a counter where guests can see what fits in the bag.'],
  ],
  [
    ['Red Bag, No Itinerary', 'Coffee first. See where the red bag goes.', 'Film a Sunday bag diary from bakery to bookstore, opening on a close-up of the buckle snapping shut.'],
    ['A Weekend in Cherry Red', 'Save the outfit for your next slow Saturday.', 'Make a carousel of the bag with blue denim, an ivory sweater, and a trench, using the same sidewalk backdrop for each look.'],
    ['The Cherry Stop', 'A small bag worth making a stop for.', 'Partner with a weekend café and place a mirror near a display of the bag. Let shoppers try it with a denim jacket or trench on the styling rack.'],
  ],
  [
    ['Get Dressed in One Move', 'Slept through the alarm. Still made the fit.', 'Start with an alarm screen and cut straight to the knit set. Show how sneakers and a tote make it work for class.'],
    ['The No-Guesswork Set', 'Save this for your next 8 a.m.', 'Show the full set for class, the cardigan with jeans for a study session, and the skirt with a tee for a campus event.'],
    ['The Campus Outfit Swap', 'Try it together. Style the pieces your way.', 'Set up a student-center try-on rail with the knit set, denim, and tees so students can style the separates and photograph their favorite pairing.'],
  ],
  [
    ['The Meeting-to-Train Set', 'Polished at nine. Comfortable on the ride home.', 'Film a 15-second commute with close-ups of the rib knit, then show the full set under a blazer at a morning meeting.'],
    ['Soft Structure', 'The set you’ll reach for on busy mornings.', 'Open with the full knit set, then show it under a blazer for work, layered under a coat for the commute, and styled with flats for dinner.'],
    ['The Workday Knit Fitting', 'Try on tomorrow’s easiest outfit.', 'Host a lunchtime fitting with a seated mirror and an outerwear rail so shoppers can check comfort, movement, and layers.'],
  ],
  [
    ['The Slow Sunday Set', 'A matching set for taking your time.', 'Cut from a coffee pour to a close-up of the rib knit, then follow the outfit through a market stroll and a late brunch.'],
    ['The Sunday Uniform', 'Bookmark a softer kind of Sunday.', 'Build a carousel with the full knit set, a detail of the ribbing, and two ways to style the separates with weekend basics.'],
    ['The Knit Lounge', 'Take a seat. Try on the set.', 'Create a weekend fitting lounge with fabric swatches, seating to test the fit, and a mirror beside a rack of casual layers.'],
  ],
];

const steps = [
  { label: 'Product', title: 'Choose a product.', description: 'Pick the piece you want to put in the spotlight.', options: products },
  { label: 'Audience', title: 'Choose an audience.', description: 'Decide who you want the campaign to reach.', options: audiences },
  { label: 'Platform', title: 'Choose a platform.', description: 'Pick where your audience will discover the drop.', options: platforms },
];

const form = document.querySelector('#campaign-form');
const intro = document.querySelector('#intro');
const studio = document.querySelector('#studio');
const result = document.querySelector('#result');
const stepTitle = document.querySelector('#step-title');
const options = document.querySelector('#options');
const error = document.querySelector('#choice-error');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
let choices = [];
let currentStep = 0;

function showScreen(screen, heading) {
  for (const section of [intro, studio, result]) {
    section.hidden = section !== screen;
  }
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderStep() {
  const step = steps[currentStep];
  stepTitle.textContent = step.title;
  document.querySelector('#step-description').textContent = step.description;
  document.querySelector('#progress').innerHTML = steps.map(({ label }, index) =>
    `<li class="label" ${index === currentStep ? 'aria-current="step"' : ''}>0${index + 1} ${label}</li>`
  ).join('');
  options.innerHTML = step.options.map((option, index) => `
    <label class="choice">
      <input type="radio" name="choice" value="${index}" ${choices[currentStep] === index ? 'checked' : ''}>
      <span class="choice-body">
        ${option.image ? `<img src="./${option.image}.jpg" alt="">` : ''}
        <span class="choice-text"><strong>${option.name}</strong><span>${option.detail}</span></span>
      </span>
    </label>
  `).join('');
  error.hidden = true;
  back.hidden = currentStep === 0;
  next.textContent = currentStep === steps.length - 1 ? 'Reveal My Campaign' : 'Continue';
  showScreen(studio, stepTitle);
}

function restart() {
  choices = [];
  currentStep = 0;
  renderStep();
}

function revealCampaign() {
  const [productIndex, audienceIndex, platformIndex] = choices;
  const product = products[productIndex];
  const audience = audiences[audienceIndex];
  const platform = platforms[platformIndex];
  const [headline, caption, idea] = briefs[productIndex * audiences.length + audienceIndex][platformIndex];
  const image = document.querySelector('#result-image');
  image.src = `./${product.image}.jpg`;
  image.alt = product.alt;
  document.querySelector('#result-product').textContent = product.name;
  const title = document.querySelector('#result-title');
  title.textContent = headline;
  document.querySelector('#result-target').textContent = `${audience.name} / ${platform.name}`;
  document.querySelector('#result-caption').textContent = `“${caption}”`;
  document.querySelector('#result-platform').textContent = `${platform.name} idea`;
  document.querySelector('#result-idea').textContent = idea;
  showScreen(result, title);
}

form.addEventListener('change', (event) => {
  choices[currentStep] = Number(event.target.value);
  error.hidden = true;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (choices[currentStep] === undefined) {
    error.hidden = false;
    options.querySelector('input').focus();
    return;
  }
  if (currentStep === steps.length - 1) {
    revealCampaign();
    return;
  }
  currentStep += 1;
  renderStep();
});

back.addEventListener('click', () => {
  currentStep -= 1;
  renderStep();
});
document.querySelector('#start').addEventListener('click', restart);
document.querySelector('#reset').addEventListener('click', restart);
