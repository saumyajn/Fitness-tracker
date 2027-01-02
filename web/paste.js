// Turns pasted text, or the words read from a picture, into a recipe, a nutrition label or a list of foods.
// Everything here runs on the device. Nothing it can't read is guessed at silently: it is handed back to be checked.
const readFood = (() => {
  // Names people use, and the ingredient each one means. The longest match wins, so "chicken broth" is never chicken.
  const AKA = `Chicken breast, raw: chicken breast, chicken, boneless chicken, chicken cube, chicken piece, chicken tender, turkey breast
Chicken thigh, boneless raw: chicken thigh, chicken leg, chicken drumstick, chicken with bone
Chicken, cooked: cooked chicken, shredded chicken, rotisserie chicken, leftover chicken, whole chicken, cooked shredded chicken
Ground chicken, raw: ground chicken, minced chicken, chicken mince, chicken keema, chicken sausage
Egg: egg, whole egg, anda
Egg white: egg white
Egg yolk: egg yolk, yolk
Paneer, full fat: paneer, indian cottage cheese
Paneer, low fat: low fat paneer
Tofu, firm: tofu, firm tofu, silken tofu, extra firm tofu
Soya chunks, dry: soya chunk, soy chunk, meal maker, nutrela, tvp
Greek yogurt, nonfat: greek yogurt, greek yoghurt, nonfat greek yogurt, hung curd, skyr
Greek yogurt, whole milk: whole milk greek yogurt, full fat greek yogurt
Curd, whole milk: curd, dahi, yogurt, yoghurt, plain yogurt
Milk, 2%: 2% milk, low fat milk, skim milk, reduced fat milk
Whole milk, liquid: milk, whole milk, full fat milk
Heavy cream: cream, heavy cream, whipping cream, heavy whipping cream, double cream, fresh cream, malai
Half and half: half and half, half half, light cream, single cream
Coconut milk: coconut milk, coconut cream
Mozzarella, part skim: mozzarella, mozzarella cheese, mozarella
Cheese slice: american cheese, cheese slice, processed cheese
Parmesan, grated: parmesan, parmesan cheese, parmigiano, parmigiano reggiano, pecorino, pecorino romano
Cheddar or similar cheese: cheese, cheddar, cheddar cheese, shredded cheese, mexican cheese, gruyere, gouda, monterey jack, pepper jack, swiss cheese, provolone, amul cheese, cheese blend
Cream cheese: cream cheese, mascarpone
Feta: feta, feta cheese, goat cheese, cotija
Butter: butter, unsalted butter, salted butter, makhan, margarine
Ghee: ghee, clarified butter
Oil: oil, vegetable oil, canola oil, sunflower oil, avocado oil, peanut oil, mustard oil, neutral oil, cooking oil, groundnut oil, rapeseed oil, grapeseed oil, oil spray
Olive oil: olive oil, evoo
Sesame oil: sesame oil
Coconut oil: coconut oil
Basmati rice, dry: rice, basmati rice, white rice, jasmine rice, long grain rice, arborio rice, sushi rice, sona masoori, idli rice, uncooked rice
Rice, cooked: cooked rice, leftover rice, steamed rice, boiled rice
Brown rice, dry: brown rice, wild rice
Quinoa, dry: quinoa
Toor dal, dry: toor dal, tur dal, arhar dal, dal, daal, dhal, chana dal, urad dal, split pea
Moong dal, dry: moong dal, mung dal, yellow moong
Red lentils, dry: lentil, red lentil, masoor dal, masoor, brown lentil, green lentil
Green moong, dry: green moong, whole moong, mung bean, green gram
Chickpeas, cooked: chickpea, chick pea, garbanzo, garbanzo bean, chana, chole, kabuli chana
Kidney beans, cooked: kidney bean, rajma, red bean
Black chickpeas, cooked: black chickpea, kala chana
Black-eyed peas, cooked: black eyed pea, black-eyed pea, lobia
Black beans, drained: black bean
White or pinto beans, drained: white bean, pinto bean, cannellini bean, cannellini, navy bean, butter bean, great northern bean, refried bean, bean
Moong sprouts: sprout, bean sprout
Atta, whole wheat flour: atta, whole wheat flour, wheat flour, wholemeal flour, roti flour
All-purpose flour: flour, all purpose flour, all-purpose flour, plain flour, maida, bread flour, self raising flour, self-rising flour, cake flour, white flour
Besan, chickpea flour: besan, chickpea flour, gram flour
Almond flour: almond flour, almond meal, ground almond
Rice flour: rice flour
Ragi flour: ragi, ragi flour, jowar flour, bajra flour, millet flour
Semolina (sooji): semolina, sooji, suji, rava
Poha, flattened rice: poha, flattened rice, aval
Dosa or idli batter: dosa batter, idli batter
Pizza dough: pizza dough, pizza base, pizza crust
Puff pastry: puff pastry
Pasta, dry: pasta, spaghetti, penne, macaroni, fettuccine, linguine, rigatoni, fusilli, lasagna noodle, lasagna sheet, lasagne, lasagne sheet, lasagna, orzo, farfalle, tagliatelle
Noodles, dry: noodle, hakka noodle, ramen noodle, ramen, rice noodle, egg noodle, udon, soba, vermicelli, instant noodle
Couscous, dry: couscous, bulgur
Whole wheat bread: whole wheat bread, brown bread, wholemeal bread, sourdough, multigrain bread
White bread, slices: bread, white bread, sandwich bread, bread slice
Breadcrumbs: breadcrumb, bread crumb, panko, panko breadcrumb, panko bread crumb
Burger bun: bun, burger bun, hamburger bun, pav, slider bun, hot dog bun, english muffin
Tortilla chips: tortilla chip, nacho chip, corn chip, chip
Sun-dried tomatoes: sun dried tomato, sundried tomato, sun-dried tomato
Tortilla, flour: tortilla, flour tortilla
Tortilla, corn: corn tortilla, taco shell
Whole wheat wrap: whole wheat wrap, whole wheat tortilla, wrap
Onion: onion, red onion, yellow onion, white onion, shallot, pyaz
Green onion: green onion, spring onion, scallion, chive
Tomato: tomato, roma tomato, cherry tomato, grape tomato, tamatar, plum tomato
Crushed tomatoes, canned: crushed tomato, canned tomato, diced tomato, tinned tomato, chopped tomato, tomato puree, passata, fire roasted tomato, san marzano tomato
Tomato paste: tomato paste
Tomato sauce: tomato sauce
Pasta sauce, jar: pasta sauce, marinara, marinara sauce, spaghetti sauce, pizza sauce, arrabbiata sauce
Spinach: spinach, baby spinach, palak, arugula, rocket, swiss chard
Kale: kale
Bell pepper: bell pepper, red pepper, green pepper, yellow pepper, red bell pepper, green bell pepper, capsicum, orange pepper, roasted red pepper, poblano pepper, poblano
Green chili: green chili, green chilli, green chile, chili, chilli, red chili, thai chili, serrano, serrano pepper, hari mirch
Jalapeño: jalapeño, jalapeno, jalapeño pepper, jalapeno pepper
Carrot: carrot, gajar, baby carrot
Celery: celery, celery stalk, celery rib
Cabbage: cabbage, coleslaw mix, napa cabbage, bok choy, pak choi, brussels sprout, brussel sprout
Green peas: pea, green pea, frozen pea, matar, snow pea, snap pea
Green beans: green bean, french bean, string bean
Potato: potato, aloo, russet potato, yukon gold potato, baby potato
Sweet potato: sweet potato, yam
Cauliflower: cauliflower, gobi, cauliflower rice, cauliflower floret
Broccoli: broccoli, broccoli floret, broccolini
Cucumber: cucumber
Lettuce: lettuce, romaine, romaine lettuce, salad green, mixed green, iceberg, spring mix
Mushrooms: mushroom, button mushroom, cremini mushroom, portobello mushroom, shiitake mushroom
Zucchini: zucchini, courgette, yellow squash, lauki, bottle gourd
Eggplant: eggplant, aubergine, brinjal, baingan
Butternut squash: butternut squash, squash, acorn squash, pumpkin, kaddu
Pumpkin puree: pumpkin puree, canned pumpkin
Okra: okra, bhindi, lady finger
Asparagus: asparagus
Corn kernels: corn, sweet corn, sweetcorn, corn kernel, baby corn
Mixed vegetables: mixed vegetable, frozen vegetable, mixed veg, vegetable, stir fry vegetable
Methi, fenugreek leaves: methi, fenugreek leaf, methi leaf
Avocado, raw: avocado, guacamole
Olives: olive, black olive, green olive, kalamata olive
Fresh herbs: cilantro, coriander leaf, fresh coriander, coriander, parsley, basil, fresh basil, mint, mint leaf, dill, dhania, pudina, fresh herb, basil leaf, flat leaf parsley
Garlic: garlic, garlic clove, clove garlic, clove of garlic, lehsun, minced garlic
Ginger: ginger, ginger root, adrak
Ginger-garlic paste: ginger garlic paste, ginger-garlic paste, ginger garlic, ginger paste, garlic paste
Lemon juice: lemon juice, lime juice, lemon, lime, juice of lemon, juice of lime, lime wedge, lemon wedge
Orange, raw: orange
Banana, raw: banana
Apple, raw: apple, granny smith apple
Mango, raw: mango
Strawberries, raw: strawberry
Blueberries, raw: blueberry
Mixed berries: berry, mixed berry, frozen berry, raspberry, blackberry
Pineapple: pineapple
Jackfruit, young: jackfruit
Beetroot: beet, beetroot
Radish: radish, mooli, daikon
Grapes, raw: grape
Peach: peach, nectarine, apricot, plum
Pear: pear
Cherries: cherry
Watermelon: watermelon, melon, cantaloupe
Raisins: raisin, kishmish, sultana, currant
Dates: date, medjool date, khajur
Dried cranberries: dried cranberry, cranberry
Almonds, whole: almond, badam, sliced almond, slivered almond
Walnuts: walnut, akhrot
Pecans: pecan
Pistachios: pistachio, pista
Cashews: cashew, kaju, cashew nut, mixed nut, nut
Peanuts: peanut, groundnut
Peanut butter, smooth: peanut butter, creamy peanut butter
Almond butter: almond butter, cashew butter, nut butter
Tahini: tahini
Sesame seeds: sesame seed, til, sesame
Chia seeds, dry: chia seed, chia
Flax seeds, ground: flax seed, flaxseed, ground flaxseed, flax meal, linseed
Pumpkin or sunflower seeds: pumpkin seed, sunflower seed, pepita, hemp seed
Coconut, shredded: coconut, shredded coconut, desiccated coconut, grated coconut, coconut flake
Sugar: sugar, white sugar, granulated sugar, caster sugar, cane sugar
Brown sugar: brown sugar, light brown sugar, dark brown sugar
Powdered sugar: powdered sugar, icing sugar, confectioners sugar, confectioner sugar
Jaggery: jaggery, gur
Honey: honey, agave, agave nectar, agave syrup
Maple syrup: maple syrup, corn syrup, golden syrup, date syrup, molasses
Chocolate chips: chocolate chip, semisweet chocolate chip, semi-sweet chocolate chip, dark chocolate chip, white chocolate chip
Dark chocolate, baking: chocolate, dark chocolate, baking chocolate, semisweet chocolate, bittersweet chocolate
Cocoa powder: cocoa, cocoa powder, unsweetened cocoa powder, cacao powder
Protein powder, whey: protein powder, whey protein, whey, vanilla protein powder, chocolate protein powder
Rolled oats, dry: oat, rolled oat, oatmeal, old fashioned oat, quick oat, steel cut oat
Cornstarch: cornstarch, corn starch, cornflour, corn flour, arrowroot, potato starch, tapioca starch, custard powder
Soy sauce: soy sauce, tamari, light soy sauce, dark soy sauce, low sodium soy sauce, coconut aminos
Oyster sauce: oyster sauce
Hoisin sauce: hoisin, hoisin sauce, teriyaki sauce
Fish sauce: fish sauce
Sriracha: sriracha, chili sauce, chilli sauce, gochujang, sambal, sweet chili sauce, schezwan sauce, chili garlic sauce
Mayonnaise: mayonnaise, mayo, ranch dressing, ranch, caesar dressing
Mustard: mustard, dijon, dijon mustard, yellow mustard
Ketchup: ketchup, tomato ketchup
Barbecue sauce: barbecue sauce, bbq sauce
Salsa: salsa, pico de gallo, enchilada sauce
Pesto: pesto
Curry paste: curry paste, red curry paste, green curry paste, thai curry paste
Balsamic vinegar: balsamic vinegar, balsamic, balsamic glaze
Cooking wine: wine, white wine, red wine, mirin, rice wine, shaoxing wine, cooking wine, sherry
Vegetable broth: vegetable broth, vegetable stock, veg stock, broth, stock
Chicken broth: chicken broth, chicken stock, bone broth, chicken bouillon
Beef broth: beef broth, beef stock
Ground turkey, raw: ground turkey, turkey mince, minced turkey, turkey
Ground beef, 85% lean raw: ground beef, beef mince, minced beef, hamburger meat, mince, lean ground beef
Ground beef, 90% lean raw: 90% lean ground beef, 93% lean ground beef, extra lean ground beef
Beef, stewing or steak raw: beef, steak, sirloin, flank steak, stewing beef, chuck roast, beef chuck, ribeye, skirt steak, beef stew meat
Lamb, raw: lamb, lamb shoulder, ground lamb
Goat, raw: goat, mutton, goat meat, keema
Pork loin, raw: pork, pork loin, pork chop, pork tenderloin
Ground pork, raw: ground pork, pork mince, pork shoulder, pork belly
Bacon, raw: bacon, pancetta, turkey bacon
Italian sausage, raw: sausage, italian sausage, chorizo, bratwurst
Ham: ham, prosciutto, deli ham
Salmon, raw: salmon, salmon fillet
White fish, raw: fish, white fish, cod, tilapia, halibut, haddock, fish fillet, rohu, pomfret, sea bass, snapper
Canned tuna, drained: tuna, canned tuna
Shrimp, raw: shrimp, prawn
Cottage cheese: cottage cheese
Ricotta: ricotta, ricotta cheese, khoya, mawa
Sour cream: sour cream, creme fraiche, crème fraîche
Evaporated milk: evaporated milk
Condensed milk, sweetened: condensed milk, sweetened condensed milk, milkmaid
Almond milk, unsweetened: almond milk, unsweetened almond milk, cashew milk
Soy milk: soy milk, soya milk
Oat milk: oat milk
Buttermilk, low fat: buttermilk, chaas
Edamame: edamame
Tempeh: tempeh
Spices: spice, garam masala, cumin, cumin seed, cumin powder, jeera, turmeric, turmeric powder, haldi, paprika, smoked paprika, chili powder, chilli powder, red chili powder, coriander powder, ground coriander, curry powder, oregano, dried oregano, thyme, rosemary, italian seasoning, taco seasoning, garlic powder, onion powder, cinnamon, cardamom, nutmeg, ground ginger, allspice, mustard seed, fennel seed, coriander seed, biryani masala, tikka masala, chaat masala, kasuri methi, cayenne, cayenne pepper, seasoning, masala, dried basil, dried parsley, dried thyme, dried herb, star anise, sambar powder, pav bhaji masala, five spice, za'atar, sumac, everything bagel seasoning, fenugreek seed`;
  // Worth almost no calories at the amounts people use
  const FREE = `salt, sea salt, kosher salt, water, warm water, cold water, hot water, boiling water, pasta water, ice, ice cube, black pepper, pepper, white pepper, ground pepper, ground black pepper, peppercorn, red pepper flake, chili flake, chilli flake, baking powder, baking soda, yeast, dry yeast, vanilla, vanilla extract, vanilla essence, almond extract, vinegar, white vinegar, apple cider vinegar, rice vinegar, red wine vinegar, white wine vinegar, wine vinegar, bay leaf, curry leaf, cooking spray, nonstick spray, food coloring, food colour, hing, asafoetida, saffron, hot sauce, worcestershire sauce, worcestershire, xanthan gum, gelatin, lemon zest, lime zest, orange zest, clove, green tea, tea, coffee, stevia, erythritol, cream of tartar, liquid smoke, rose water, kewra water, eno, salt and pepper, salt pepper, parchment paper, tamarind, lemongrass, cinnamon stick, cardamom pod, kaffir lime leaf`;
  const plain = s => s.toLowerCase().normalize('NFKC').replace(/[’‘`]/g, '').replace(/[^\p{L}\p{N}%'\- ]/gu, ' ').replace(/'/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  const one = w => w.length < 4 || /(ss|us|ous)$/.test(w) ? w : /ies$/.test(w) && w.length > 4 ? w.slice(0, -3) + 'y' : /leaves$/.test(w) ? w.slice(0, -6) + 'leaf' : /(oes|ches|shes|xes)$/.test(w) ? w.slice(0, -2) : /s$/.test(w) ? w.slice(0, -1) : w;
  const words = s => plain(s).split(' ').filter(Boolean).map(one);
  const WORD = new Map(), put = (k, v) => { const w = words(k).join(' '); if (w && !WORD.has(w)) WORD.set(w, v); };
  AKA.split('\n').forEach(l => { const i = l.indexOf(': '), n = l.slice(0, i); if (IM.has(n)) l.slice(i + 2).split(', ').forEach(a => put(a, { n })); });
  FREE.split(',').forEach(a => put(a, { free: true }));
  // Ready dishes and foods, for lists like "2 rotis, 1 cup rajma"
  const DISH = new Map(); FOODS.forEach(f => { const b = f.n.split(',')[0].replace(/\(.*/, ''); [f.n, b].forEach(k => { const w = words(k).join(' '); if (!DISH.has(w)) DISH.set(w, f); }); });
  [['chapati', 'Roti'], ['chapatti', 'Roti'], ['phulka', 'Roti'], ['dal', 'Dal, cooked'], ['daal', 'Dal, cooked'], ['rice', 'White rice, cooked'], ['cooked rice', 'White rice, cooked'], ['rajma', 'Rajma curry'], ['chole', 'Chana masala'], ['chai', 'Chai with milk and sugar'], ['salad', 'Green salad, no dressing'], ['khichdi', 'Dal khichdi'], ['dosa', 'Dosa, plain'], ['egg', 'Egg, boiled'], ['toast', 'Toast, whole wheat'], ['biryani', 'Chicken biryani'], ['coffee', 'Coffee, black'], ['oatmeal', 'Oatmeal, cooked'], ['chicken', 'Chicken breast, cooked'], ['grilled chicken', 'Chicken breast, cooked'], ['chicken breast', 'Chicken breast, cooked'], ['salmon', 'Salmon, cooked'], ['momo', 'Chicken momos, steamed'], ['pasta', 'Pasta, cooked'], ['brown rice', 'Brown rice, cooked'], ['quinoa', 'Quinoa, cooked'], ['broccoli', 'Broccoli, cooked'], ['sweet potato', 'Sweet potato, baked'], ['ice cream', 'Ice cream, vanilla']].forEach(([a, n]) => { const f = FOODS.find(x => x.n === n); if (f) DISH.set(words(a).join(' '), f); });
  const longest = (w, M) => { for (let n = Math.min(5, w.length); n; n--) for (let i = w.length - n; i >= 0; i--) { const k = w.slice(i, i + n).join(' '), v = M.get(k); if (v) return { v, n, k }; } return null; };
  const SKIP = /\b(optional|for (serving|garnish|garnishing|topping|the|frying|greasing|brushing|dusting|sprinkling).*|to (taste|serve|garnish)|as (needed|required)|plus more.*|divided|such as.*|or more.*|i used.*|adjust.*)\b/gi;
  function match(name, dish) {
    const core = name.replace(/\([^)]*\)?/g, ' ').replace(SKIP, ' '), first = core.split(/,| - | or /i)[0], tries = [first, core, name];
    for (const t of tries) { const w = words(t); if (!w.length) continue; const a = longest(w, WORD), d = longest(w, DISH); if (dish && d && (!a || d.n >= a.n)) return { food: d.v, sure: d.n >= w.length - 1 }; if (d && (!a || d.n > a.n) && d.n > 1) return { food: d.v, sure: true }; if (a) return { ...a.v, sure: a.n >= 1 }; }
    return null;
  }

  // ---------- Amounts ----------
  const FR = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8', '⅕': '1/5', '⅖': '2/5', '⅙': '1/6' };
  const SAY = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, half: .5, 'half a': .5, dozen: 12, 'a dozen': 12, 'a few': 3, 'a couple of': 2 };
  const UNIT = [['tbsp', 'tbsps?|tbs|tbls?p?|tablespoons?|table ?spoons?|T'], ['tsp', 'tsps?|teaspoons?|tea ?spoons?|t'], ['cup', 'cups?|c|katoris?|bowls?|glass(?:es)?'], ['kg', 'kgs?|kilos?|kilograms?'], ['g', 'gms?|grams?|gr|g'], ['mg', 'mg'], ['lb', 'lbs?|pounds?'], ['floz', 'fl\\.? ?oz|fluid ounces?'], ['oz', 'oz|ounces?'], ['ml', 'mls?|millilit(?:er|re)s?'], ['l', 'lit(?:er|re)s?|l|L'], ['pint', 'pints?'], ['quart', 'quarts?'], ['clove', 'cloves?'], ['can', 'cans?|tins?'], ['jar', 'jars?'], ['pack', 'packs?|packets?|packages?|pkgs?|bags?|box(?:es)?|cartons?|containers?|blocks?'], ['stick', 'sticks?'], ['slice', 'slices?|strips?|rashers?'], ['piece', 'pieces?|pcs?|nos?|numbers?'], ['bunch', 'bunch(?:es)?'], ['handful', 'handfuls?'], ['stalk', 'stalks?|ribs?'], ['scoop', 'scoops?'], ['inch', 'inch(?:es)?'], ['ear', 'ears?|cobs?'], ['head', 'heads?'], ['spear', 'spears?'], ['sprig', 'sprigs?'], ['square', 'squares?'], ['sheet', 'sheets?'], ['fillet', 'fil+ets?'], ['link', 'links?'], ['pinch', 'pinch(?:es)?|dash(?:es)?'], ['small', 'small|sm'], ['medium', 'medium|med'], ['large', 'large|lg|big|extra[- ]large']];
  const UR = UNIT.map(([k, r]) => [k, new RegExp(`^(?:${r})(?![\\p{L}\\p{N}])\\.?`, 'u'), new RegExp(`^(?:${r})(?![\\p{L}\\p{N}])\\.?`, 'iu')]);
  const ML = { tsp: 5, tbsp: 15, cup: 240, floz: 30, ml: 1, l: 1000, pint: 480, quart: 960 }, GR = { g: 1, kg: 1000, mg: .001, oz: 28.35, lb: 453.6 };
  const unitAt = s => { const t = s.replace(/^[\s\-]+(?=\p{L})/u, ''); for (const [k, r, ri] of UR) { const m = t.match(k === 'tbsp' || k === 'tsp' ? r : ri) || (k === 'tbsp' || k === 'tsp' ? t.length > 1 && t.slice(0, 3) !== t.slice(0, 3).toLowerCase() && t.match(new RegExp(r.source.replace(/\|T\)|\|t\)/, ')'), 'iu')) : null); if (m) return { u: k, rest: t.slice(m[0].length) }; } return null; };
  const val = s => { const m = s.match(/^(?:(\d+)[\s-]+)?(\d+)\s*\/\s*(\d+)$/); if (m) return +m[3] ? (+m[1] || 0) + m[2] / m[3] : null; const v = +s.replace(',', '.'); return Number.isFinite(v) ? v : null; };
  const NUM = '(?:\\d+[\\s-]+\\d+\\s*\\/\\s*\\d+|\\d+\\s*\\/\\s*\\d+|\\d+(?:[.,]\\d+)?|\\.\\d+)';
  const QTY = new RegExp(`^(?:about |approx\\.? |around |~ ?)?(${NUM})(?:\\s*(?:-|–|to|or)\\s*(${NUM}))?\\s*(?:x\\s+)?`, 'i');
  const tidy = s => s.replace(/[½⅓⅔¼¾⅛⅜⅝⅞⅕⅖⅙]/g, c => ' ' + FR[c] + ' ').replace(/⁄/g, '/').replace(/[–—]/g, '-').replace(/\u00a0|\t/g, ' ').replace(/\p{Extended_Pictographic}|[\ufe0f\u200d\u20e3]/gu, ' ').replace(/^[\s•·▪◦●○■□▢☐✓✔*–\-+»>|©®°"“”]+(?=\S)/, '').replace(/^[oe¢]\s+(?=[\d½¼¾])/i, '').replace(/\s+/g, ' ').replace(/(\d)\s+,/g, '$1,').trim();
  function qtyAt(s) {
    // Text readers often see ½, ¼ and ¾ as other signs. These are marked, so they always get checked.
    let m = s.match(/^(\d)?\s?(%|[YVyv¥][2za4]?|[Il]\/[24])\s*(?=\p{L}|\()/u); if (m && unitAt(s.slice(m[0].length).trim()) && (m[2] === '%' || !/^\p{L}/u.test(s) || /^\S{1,2}\s/.test(s))) return { q: /a|4/.test(m[2]) ? (+m[1] || 0) + .25 : m[1] === '3' ? .75 : (+m[1] || 0) + .5, rest: s.slice(m[0].length), guess: true };
    m = s.match(QTY); if (m) { const a = val(m[1]), b = m[2] ? val(m[2]) : null; if (a == null) return null; return { q: b && b > a ? (a + b) / 2 : a, rest: s.slice(m[0].length), range: !!(b && b > a), guess: /^[^\p{L}\p{N}(\s\-.,'"]/u.test(s.slice(m[0].length)) }; }
    m = s.match(/^(a couple of|a few|half an?|a dozen|an?|one|two|three|four|five|six|seven|eight|half|dozen)\s+(?=\p{L})/iu); if (m) return { q: SAY[m[1].toLowerCase().replace('half an', 'half a')] ?? 1, rest: s.slice(m[0].length), word: true }; return null;
  }
  // One line, such as "1 (14 oz) can chickpeas, drained" or "Paneer - 200 g"
  function amountOf(line) {
    let s = tidy(line).replace(/^\d+[.)]\s+(?=\d)/, '').replace(/^(?:the )?(juice|zest) (?:of|from) (?=\d|an? |one |half )(.*)$/i, (m, w, r) => r + (/zest/i.test(w) ? ' zest' : '')), note = {}, q = qtyAt(s), size = null; const inP = s.match(/\(\s*(?:about |approx\.? |around )?(\d+(?:[.,]\d+)?)\s*-?\s*(g|gms?|grams?|oz|ounces?|ml|kg|lbs?|pounds?)\b[^)]*\)/i); if (inP) { const u = unitAt(inP[2]); size = { q: val(inP[1]), u: u.u }; }
    if (!q) { // The amount can come last
      const m = s.match(new RegExp(`^(\\D{2,60}?)[\\s:,\\-]+(${NUM})(?:\\s*-\\s*(${NUM}))?\\s*(\\p{L}+\\.?)?\\s*(?:[(,].*)?$`, 'iu')); if (m && !/^(step|serves|servings?|makes|yields?|day|week|total|prep|cook)\b/i.test(m[1])) { const u = m[4] ? unitAt(m[4]) : null; if (!m[4] || u) return { q: m[3] ? (val(m[2]) + val(m[3])) / 2 : val(m[2]), u: u?.u || null, name: m[1].trim(), size }; }
      return { q: null, u: null, name: s, size };
    }
    note.guess = q.guess; note.word = q.word; let r = q.rest.replace(/^\([^)]*\)\s*/, ''), u = unitAt(r), dash = r.match(/^-?\s?(\d+(?:\.\d+)?)\s*-?\s*(oz|ounce|g|gram|ml)\.?\s+/i);
    if (dash && !u) { size = { q: +dash[1], u: unitAt(dash[2]).u }; r = r.slice(dash[0].length); u = unitAt(r); }
    let big = 1, sized = false; if (u && /^(small|medium|large)$/.test(u.u)) { big = { small: .7, medium: 1, large: 1.3 }[u.u]; sized = true; const v = unitAt(u.rest); u = v && !/^(small|medium|large)$/.test(v.u) ? v : { u: null, rest: u.rest }; }
    r = (u ? u.rest : r).replace(/^\s*\/\s*\d[^\s]*\s*\p{L}*\s/u, ' ').replace(/^\s*(?:heaping|heaped|level|packed|scant|generous)\s/i, ' ').replace(/^\s*\([^)]*\)/, '').replace(/^\s*of\s+/i, '').trim(); if (!u && !sized) { const t = r.match(/\b(cloves?|slices?|stalks?|fillets?|sticks?)\s*$/i); if (t && words(r).length > 1) u = { u: unitAt(t[1]).u }; }
    return { q: q.q, u: u?.u || null, big, sized, name: r, size, ...note };
  }
  // Puts that amount in a measure the ingredient knows. Returns null when it can't be worked out.
  function measure(n, a) {
    const x = IM.get(n), m = x.m, r2 = v => Math.round(v * 100) / 100, L = (q, u) => lineOf(n, r2(q), u), g = q => m.oz && /oz|lb/.test(a.u || a.size?.u || '') ? L(q / 28.35, 'oz') : L(q, 'g'), { q, u, size } = a; if (q == null) return null;
    if (GR[u]) return g(q * GR[u]);
    if (size && (GR[size.u] || ML[size.u]) && !(n === 'Egg')) { const each = GR[size.u] ? size.q * GR[size.u] : size.q * (ML[size.u] || 1); return g((ML[u] || ['small', 'medium', 'large', null].includes(u) && q > 1 && each > 60 * q ? 1 : q) * each); }
    if (ML[u]) { if (m[u]) return L(q, u); const k = ['cup', 'tbsp', 'tsp'].find(k => m[k]); return k ? L(q * ML[u] * m[k] / ML[k], 'g') : { ...L(q * ML[u] * .6, 'g'), check: 1 }; }
    if (u === 'pinch') return L(q * .4, 'g'); if (u === 'sprig') return L(q * 2, 'g'); if (u === 'handful') return m.cup ? L(q * .5, 'cup') : L(q * 30, 'g');
    if (u && m[u]) return L(q, u); if (u === 'head') return n === 'Garlic' ? L(q * 11, 'clove') : m.medium ? L(q, 'medium') : null; if (u === 'bunch' || u === 'stick' || u === 'jar' || u === 'can') return n === 'Green onion' && u === 'bunch' ? L(q * 6, 'medium') : null;
    if (u === 'pack') return n === 'Cream cheese' ? L(q * 8, 'oz') : m.pack ? L(q, 'pack') : null; if (u && !/^(piece|slice|small|medium|large|fillet)$/.test(u)) return null;
    const k = ['large', 'medium', 'breast', 'thigh', 'fillet', 'clove', 'stalk', 'slice', 'wrap', 'ball', 'link', 'chop', 'ear', 'can', 'scoop', 'sheet', 'stick', 'spear', 'square', 'pack', 'whole'].find(k => m[k]); if (!k || u === 'slice' && k !== 'slice') return null; return L(q * (a.big || 1) / (k === 'large' && a.big > 1 ? 1.3 : 1), k);
  }
  const fits = (f, a) => { const u = unitAt(String(f.s).replace(/^[\d./ ]+/, ''))?.u; return GR[a.u] ? !!GR[u] : ML[a.u] ? !!ML[u] : !/^(handful|pinch|bunch|clove|can)$/.test(a.u); };
  function dishLine(f, a) {
    const m = String(f.s).match(/^(\d+(?:\.\d+)?)(?:\/(\d+))? ?(.*)$/), per = m ? m[1] / (m[2] || 1) : 1, su = m && unitAt(m[3].trim())?.u, L = q => ({ n: f.n, q: Math.round(q * 100) / 100, u: f.s, k: f.k, p: f.p, c: f.c, f: f.f, t: f.t }); if (a.q == null) return { ...L(1), check: 1 };
    if (GR[a.u] && GR[su]) return L(a.q * GR[a.u] / (per * GR[su])); if (ML[a.u] && ML[su]) return L(a.q * ML[a.u] / (per * ML[su])); if (GR[a.u] && su === 'cup') return { ...L(a.q * GR[a.u] / (per * 200)), check: 1 }; if (GR[a.u] || ML[a.u]) return { ...L(1), check: 1 }; return ML[su] ? { ...L(a.q), check: a.word ? 0 : 1 } : L(a.q * (a.big || 1) / per);
  }

  // ---------- Nutrition numbers ----------
  function label(text) {
    const T = text.replace(/[–—]/g, '-').replace(/\b[oO](?=\s?g\b)/g, '0').replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/(\d),(?=\d{1,2}\s?g)/g, '$1.'), L = T.split(/\n/).map(l => l.trim()).filter(Boolean), o = {}, v = { }, loose = {};
    const after = (re, no, s) => { for (let i = 0; i < L.length; i++) { const l = L[i], m = l.match(re); if (!m || no?.test(l.slice(Math.max(0, m.index - 12), m.index + m[0].length + 9))) continue; let t = l.slice(m.index + m[0].length), x = t.match(/^[^\d<\n]{0,22}(<\s*)?(\d+(?:\.\d+)?)\s*(g(?![a-z])|kcal|cal|kj|mg|%|9(?=\s|$))?/i); if (!x && !/\d/.test(t) && L[i + 1]) x = L[i + 1].match(/^(<\s*)?(\d+(?:\.\d+)?)\s*(g(?![a-z])|kcal|cal|kj|mg|%)?/i); if (x && !/%|mg/i.test(x[3] || '')) { if (s === 'k' && /kj/i.test(x[3] || '')) { const y = l.match(/(\d+(?:\.\d+)?)\s*kcal/i); return y ? +y[1] : Math.round(x[2] / 4.184); } if (s !== 'k') loose[s] = x[2]; return x[1] ? x[2] / 2 : +x[2]; } } return null; };
    const before = re => { const m = T.match(re); return m ? +m[1] : null; };
    const hits = re => (T.match(re) || []).length, B = hits(/\d[ \t]*g?[ \t]+(?:of[ \t]+|net[ \t]+|total[ \t]+)?(?:protein|carb|fat)/gi) > hits(/(?:protein|carb\w*|fat)[ \t]*[:\-]?[ \t]*<?[ \t]*\d/gi), pick = (a, b) => B ? b() ?? a() : a() ?? b();
    o.k = before(/(?:energy|energie)[^\n]*?(\d+(?:\.\d+)?)\s*kcal/i) ?? before(/(\d{2,5}(?:\.\d+)?)\s*(?:k?cals?|calories)\b(?!\s*(?:from fat|a day|per day|diet|daily))/i) ?? after(/\b(calories|energy|kcals?|cals?)\b/i, /from fat|a day|daily|diet/i, 'k');
    o.p = pick(() => after(/\bproteins?\b/i, /powder|bar\b/i, 'p'), () => before(/(\d+(?:\.\d+)?)\s*g?\s*(?:of\s+)?protein/i)); o.c = pick(() => after(/\b(total carb\w*|carb\w*)\b/i, null, 'c'), () => before(/(\d+(?:\.\d+)?)\s*g?\s*(?:of\s+)?(?:net\s+)?carb/i));
    o.f = pick(() => after(/\btotal fat\b/i, null, 'f') ?? after(/\bfats?\b/i, /satur|trans|from|poly|mono|low|free|full|non|reduced/i, 'f'), () => before(/(\d+(?:\.\d+)?)\s*g?\s*(?:of\s+)?(?:total\s+)?fat\b/i));
    for (const k of 'pcf') o[k] ??= before(new RegExp(`\\b(\\d+(?:\\.\\d+)?)\\s*g?\\s*${k}\\b`, 'i'));
    if (o.k == null) return null; const have = ['p', 'c', 'f'].filter(k => o[k] != null);
    // A reader can take the g in "3g" for a 9. Drop it only where that makes the numbers add up.
    if (have.length === 3) { const off = x => Math.abs(x.p * 4 + x.c * 4 + x.f * 9 - o.k), S = have.filter(k => loose[k] && /\d9$/.test(loose[k])); let best = { ...o }; for (let b = 1; b < 1 << S.length; b++) { const t = { ...o }; S.forEach((k, i) => { if (b >> i & 1) t[k] = +loose[k].slice(0, -1); }); if (off(t) < off(best) - 15) best = t; } Object.assign(o, best); }
    if (o.k > 5000 || have.some(k => o[k] > 900)) return null; const s = T.match(/serving size\s*[:.]?\s*([^\n]{2,50})/i), per = T.match(/\bper\s+(100\s?(?:g|ml))\b/i), g = s?.[1].match(/(\d+(?:\.\d+)?)\s*(g|ml|9)\b/i); let sv = s ? s[1].replace(/\s*(amount|calories|servings).*$/i, '').replace(/^(about|approx\.?)\s/i, '').trim() : per ? per[1] : '1 serving';
    sv = sv.replace(/\((\d{1,3})9\)/, '($1g)'); return { k: o.k, p: o.p, c: o.c, f: o.f, s: sv.slice(0, 60) || '1 serving', g: g ? +g[1] : per ? 100 : null, un: /ml/i.test(g?.[2] || per?.[1] || '') ? 'ml' : 'g', part: have.length < 3, real: have.length };
  }

  // ---------- Whole text ----------
  const H_ING = /^\W*(ingredients?|what you(?:'|’)?ll need|you will need|you need|shopping list|for the \w[\w ]{2,30}|samagri)\b[^.]{0,40}$/i, H_HOW = /^\W*(instructions?|directions?|method|preparation|steps?|how to (make|cook)( it)?|procedure|recipe steps|cooking steps|to make)\s*[:\-]?\s*$/i, H_END = /^\W*(nutrition|nutritional|notes?|tips?|storage|equipment|video|comments?|you may also|reviews?|did you make|faq)\b.{0,40}$/i;
  const META = /^\W*(prep|cook|total|active|rest|ready|course|cuisine|author|keyword|rating|calories|servings?|serves|yield|makes|print|pin|save|share|jump to|difficulty|time|by |posted|updated|\d+(\.\d+)? (from|votes?|reviews?|stars?)|★|us customary|metric|1x|scale)/i;
  const HOWS = t => { const m = t.match(/\b(?:serves|servings?|yields?|makes|portions?)\b(?!\s*(?:size|per))\s*[:\-]?\s*(?:about |approx\.? )?(\d+)(?:\s*(?:-|–|to)\s*(\d+))?/i) || t.match(/\b(\d+)(?:\s*(?:-|–|to)\s*(\d+))?\s+(?:servings?|portions?|people|persons?)\b(?!\s*per)/i); if (!m) return null; const v = m[2] && +m[2] > +m[1] ? Math.round((+m[1] + +m[2]) / 2) : +m[1]; return v > 0 && v <= 100 ? v : null; };
  // Recipe data copied from a web page
  function fromData(t) {
    if (!/^\s*[[{]/.test(t) || !/recipeIngredient|ingredients/i.test(t)) return null; let j; try { j = JSON.parse(t); } catch { return null; }
    const find = (x, d = 0) => !x || typeof x !== 'object' || d > 6 ? null : Array.isArray(x.recipeIngredient || x.ingredients) ? x : Object.values(x).reduce((r, y) => r || find(y, d + 1), null), r = find(j); if (!r) return null;
    const str = x => typeof x === 'string' ? x.replace(/<[^>]+>/g, ' ') : x?.text || x?.name ? String(x.text || x.name) : x?.ingredient || x?.item ? [x.quantity ?? x.amount ?? x.qty, x.unit, x.ingredient || x.item].filter(y => y != null).join(' ') : '', steps = (x, d = 0) => d > 4 ? [] : Array.isArray(x) ? x.flatMap(y => y?.itemListElement ? steps(y.itemListElement, d + 1) : str(y)) : x ? [str(x)] : [], ing = x => x && typeof x === 'object' && x.name && (x.quantity ?? x.amount ?? x.qty) != null ? [x.quantity ?? x.amount ?? x.qty, x.unit, x.name].filter(y => y != null).join(' ') : str(x), y = [r.recipeYield ?? r.servings ?? r.yield].flat().map(String).find(s => /\d/.test(s)), N = r.nutrition || {};
    return `${r.name || r.title || 'My recipe'}\n${y ? 'Servings: ' + y.match(/\d+/)[0] : ''}\nIngredients\n${(r.recipeIngredient || r.ingredients).slice(0, 60).map(ing).join('\n')}\nInstructions\n${steps(r.recipeInstructions || r.instructions || r.steps).join('\n')}\nNutrition\n${N.calories ? 'Calories: ' + N.calories : ''}\n${N.proteinContent ? 'Protein: ' + N.proteinContent : ''}\n${N.carbohydrateContent ? 'Carbs: ' + N.carbohydrateContent : ''}\n${N.fatContent ? 'Total fat: ' + N.fatContent : ''}`;
  }
  function read(raw, pic) {
    let text = String(raw || '').slice(0, 40000); const made = fromData(text); if (made) text = made; text = text.replace(/\r/g, '').replace(/^\s*(?:#[\p{L}\p{N}_]+[ \t]*)+$/gmu, '').replace(/#[\p{L}_][\p{L}\p{N}_]*/gu, ' ').replace(/<\/?[a-z][^>\n]{0,300}>/gi, ' ').replace(/\*\*|__|^#+\s*/gm, '');
    if (/^\s*https?:\/\/\S+\s*$/.test(text)) return { kind: 'link' };
    text = text.replace(/([\d%½¼¾])[ \t]*[I|1l]b(s?)\b/g, '$1 lb$2').replace(/^[^\p{L}\p{N}\n]{0,6}$/gmu, '');
    let L = text.split('\n').map(l => l.trim()).filter(Boolean); if (!L.length) return { kind: 'none' };
    // "Ingredients: 2 eggs, 1 cup milk" on one line
    L = L.flatMap(l => { const m = l.match(/^(ingredients|instructions|directions|method)\s*[:\-]\s*(\S.+)$/i); return m ? [m[1], m[2]] : [l]; });
    const counts = l => (tidy(l).match(/(?:^|[,;]|\band\b)\s*(?:\d|half|an? )/gi) || []).length; L = L.flatMap(l => l.length < 400 && counts(l) > 1 && !/\b(minutes?|mins?|hours?|degrees|°)\b/i.test(l) ? tidy(l).split(/\s*[;\n]\s*|,\s*(?=(?:\d|half\b|an? |[^,]{2,30}$))|\s+and\s+(?=\d|an? |half\b)/i) : [l]);
    L = L.flatMap((l, i) => i && H_ING.test(L[i - 1]) && !/\d/.test(l) && (l.match(/,/g) || []).length > 1 ? l.split(/,\s*/) : [l]);
    const iH = L.findIndex(l => H_ING.test(l)), iM = L.findIndex((l, i) => i > iH && H_HOW.test(l)), headed = iH >= 0, stop = (from, re) => { const i = L.findIndex((l, j) => j > from && re.test(l)); return i < 0 ? L.length : i; };
    const from = headed ? iH + 1 : 0, to = iM >= 0 ? iM : stop(headed ? iH : -1, H_END), sv = HOWS(text), nut = label(headed || iM >= 0 ? L.slice(0, headed ? iH : 0).concat(L.slice(to)).join('\n') : text);
    // A long line broken in two by a narrow column is joined again
    let I = []; L.slice(from, to).forEach(l => { const t = tidy(l); if (!t || H_ING.test(l) || headed && META.test(t) && !qtyAt(t)) return; if (I.length && !qtyAt(t) && /^(\p{Ll}|\()/u.test(t) && headed && qtyAt(I.at(-1)) && !/\d\s*\p{L}*$/u.test(t) && (/[,(]$|\b(and|or|with|of|into)$/i.test(I.at(-1)) || /^(and|or|into|cut|chopped|sliced|diced|minced|drained|peeled|for|at|to)\b|^\(/i.test(t) || !match(t, false))) I[I.length - 1] += ' ' + t; else I.push(t); });
    const loose = !headed && iM < 0, steps = iM >= 0 ? L.slice(iM + 1, stop(iM, H_END)) : [], dish = loose && !sv && I.length <= 12, name = [], lines = [], miss = [], free = []; let amts = 0;
    for (const t of I) {
      if (t.length > 160 || !headed && META.test(t)) continue; const a = amountOf(t), nm = a.name.replace(/\s*[,(].*$/, '').trim(); if (!/\p{L}{2}/u.test(a.name)) continue; if (/^(total |saturated |trans |dietary |added )?(fat|carb\w*|protein|sodium|cholesterol|fiber|fibre|sugars?|calories|energy|kcal|vitamin|calcium|iron|potassium|serving size|servings per|amount per|daily value)\b/i.test(a.name) && nut || /\b(calories|kcal|protein|carbs)\b/i.test(t) && nut && !headed && /\d\s*g?\s*(of )?(protein|carbs|cal)/i.test(t)) continue;
      const none = a.q == null; if (!none) amts++; let hit = match(a.name, dish), raw = false; if (hit?.food && dish && a.u && !fits(hit.food, a)) { const h = match(a.name, false); if (h?.n) { hit = h; raw = /raw|dry/.test(h.n); } } if (none && !headed) { if (!lines.length && !name.length || !hit || !dish) { name.push(t); continue; } } if (!hit) { if (!none || headed && words(t).length <= 7 && !/[.:]$/.test(t)) miss.push({ t: t.slice(0, 120), a }); continue; }
      if (hit.free) { free.push(nm.toLowerCase().slice(0, 30)); continue; } if (hit.food) { lines.push({ ...dishLine(hit.food, a), from: t }); continue; } if (none && /^(Spices|Fresh herbs)$/.test(hit.n)) { free.push(nm.toLowerCase().slice(0, 30)); continue; }
      const y = measure(hit.n, a); lines.push(y ? { ...y, from: t, ...(a.guess || raw ? { check: 1 } : {}) } : { ...lineOf(hit.n, 0, Object.keys(IM.get(hit.n).m)[0]), from: t, check: 1 });
    }
    const ok = lines.length, recipe = nut && nut.real > 1 && !amts ? false : headed ? ok >= 1 : ok >= 2 || ok === 1 && !nut && miss.length + name.length <= 2; if (!recipe) return nut && nut.real ? { kind: 'label', name: labelName(L), nut } : nut ? { kind: 'label', name: labelName(L), nut: { ...nut, part: true } } : { kind: 'none', miss: miss.length };
    return { kind: 'recipe', name: title(headed ? L.slice(0, iH) : name, 0, pic) || '', sv: sv || (dish ? 1 : null), one: dish && !sv, lines, miss, free: [...new Set(free)], how: clean(steps), nut };
  }
  const labelName = L => { const i = L.findIndex(l => /\b(nutrition|serving|calories|energy|kcal|amount per|protein|typical values)\b/i.test(l)); return i < 0 ? '' : title([...L.slice(0, i), ...(/^[^\d]{3,60}?\s*[:,\-(]?\s*\d/.test(L[i]) ? [L[i]] : [])], 1); };
  const calm = s => s === s.toUpperCase() && s.length > 5 ? s[0] + s.slice(1).toLowerCase() : s;
  const title = (L, lab, pic) => {
    const good = l => l.length > 2 && l.length < 90 && /\p{L}{3}/u.test(l) && !META.test(l) && !H_ING.test(l) && !/^(nutrition|amount|serving|calories|energy|kcal|valeur|supplement|typical|per \d|https?:|home\b|recipes?$)/i.test(l) && (!lab || !/^\W*(total|protein|carb|fat|energy|sodium)/i.test(l)), T = L.slice(0, 6).map(tidy).filter(Boolean), i = T.findIndex(good); if (i < 0) return '';
    let l = T[i]; if (pic && !lab && l.length < 28 && T[i + 1] && T[i + 1].length < 28 && good(T[i + 1]) && !/\d|[.!]$/.test(T[i + 1]) && /^\p{Lu}/u.test(T[i + 1])) l += ' ' + T[i + 1]; // A big heading often runs over two lines
    const n = (lab ? l.replace(/\s*[:,\-(]?\s*\d.*$/, '') : l).replace(/\s*[|–-]\s*(recipe|[A-Z][\w ]+\.com).*$/i, '').replace(/\s+recipe$/i, '').replace(/[\s:,\-]+$/, '').trim(); return calm(n.replace(/\s*\((?:serves|makes|servings?)[^)]*\)/i, '')).slice(0, 60).trim();
  };
  const clean = S => { const o = []; for (const s of S) { const num = /^\s*(?:step\s*)?\d+\s*[.):]?\s+|^\s*(?:step\s*)?\d+[.):]/i, t = tidy(s.replace(num, '')); if (!t || /^step\s*\d+$|^\d+$/i.test(tidy(s))) continue; if (o.length && !num.test(s) && (!/[.!?:)]$/.test(o.at(-1)) || /^\p{Ll}/u.test(t))) o[o.length - 1] += ' ' + t; else o.push(t); } return o.slice(0, 40).map(x => x.slice(0, 600)); };
  const score = r => r.kind === 'recipe' ? r.lines.filter(l => l.q > 0).length * 2 - r.lines.filter(l => l.check).length * .5 - r.miss.length * .5 + (r.sv ? 1 : 0) + Math.min(2, r.how.length * .2) : r.kind === 'label' ? 2 + r.nut.real * 2 : 0;
  return { read, score, words, match, amountOf, measure };
})();
