// Ingredients and recipes. A dish's calories come from its ingredients, so changing one changes the dish.
// name | per 100 g: calories | protein | carbs | fat | contains (as in FOODS) | measures in grams
const INGREDIENTS = `Chicken breast, raw|120|22.5|0|2.6|c|oz:28.35,breast:175
Chicken thigh, boneless raw|121|19.7|0|4.1|c|oz:28.35,thigh:100
Ground chicken, raw|143|17.4|0|8.1|c|oz:28.35,cup:225
Egg|143|12.6|0.7|9.5|e|large:50
Egg white|52|10.9|0.7|0.2|e|large:33
Paneer, full fat|304|18|4|24|d|cup:150,cube:15,oz:28.35
Paneer, low fat|160|20|6|6|d|cup:150,cube:15,oz:28.35
Tofu, firm|144|17|3|9|v|cup:150,oz:28.35
Tempeh|192|20|8|11|v|cup:166,oz:28.35
Soya chunks, dry|345|52|33|0.5|v|cup:50
Greek yogurt, nonfat|59|10.2|3.6|0.4|d|cup:245,tbsp:15
Curd, whole milk|61|3.5|4.7|3.3|d|cup:245,tbsp:15
Milk, 2%|50|3.3|4.8|2|d|cup:244,tbsp:15
Heavy cream|340|2.8|2.8|36|d|tbsp:15,cup:238
Coconut milk|197|2|2.8|21|v|cup:226,tbsp:15,can:400
Mozzarella, part skim|254|24|2.8|16|d|cup:112,oz:28.35,slice:21
Cheese slice|330|19|5|26|d|slice:21
Parmesan, grated|431|38|4|29|d|tbsp:5,cup:100,oz:28.35
Butter|717|0.9|0.1|81|d|tbsp:14,tsp:4.7,cup:227,stick:113
Ghee|880|0|0|99.5|d|tbsp:13.5,tsp:4.5,cup:218
Oil|884|0|0|100|v|tbsp:13.5,tsp:4.5,cup:218
Olive oil|884|0|0|100|v|tbsp:13.5,tsp:4.5,cup:216
Sesame oil|884|0|0|100|v|tbsp:13.5,tsp:4.5
Basmati rice, dry|360|7.5|79|0.7|v|cup:185
Brown rice, dry|367|7.5|76|3|v|cup:185
Quinoa, dry|368|14|64|6|v|cup:170
Toor dal, dry|343|22|63|1.5|v|cup:200
Moong dal, dry|347|24|63|1.2|v|cup:200
Red lentils, dry|352|24.6|63|1.1|v|cup:192
Green moong, dry|347|24|63|1.2|v|cup:207
Chickpeas, cooked|164|8.9|27.4|2.6|v|cup:164,can:250
Kidney beans, cooked|127|8.7|22.8|0.5|v|cup:177,can:250
Black chickpeas, cooked|164|8.9|27.4|2.6|v|cup:164
Black-eyed peas, cooked|116|7.7|20.8|0.5|v|cup:172
Moong sprouts|30|3|5.9|0.2|v|cup:104
Atta, whole wheat flour|340|13|72|2.5|v|cup:120,tbsp:7.5
All-purpose flour|364|10|76|1|v|cup:125,tbsp:8
Besan, chickpea flour|387|22|58|6.7|v|cup:92,tbsp:6
Semolina (sooji)|360|12.7|73|1|v|cup:167
Poha, flattened rice|350|7|77|1.2|v|cup:60
Dosa or idli batter|140|4|29|0.6|v|cup:240
Pizza dough|260|8|50|3|v|ball:450,oz:28.35
Pasta, dry|371|13|75|1.5|v|cup:90,oz:28.35
Noodles, dry|360|11|74|1.5|v|pack:150,oz:28.35
Whole wheat bread|247|13|41|3.4|v|slice:32
Whole wheat wrap|290|9|49|6.7|v|wrap:45
Onion|40|1.1|9.3|0.1|v|medium:110,cup:160,tbsp:10
Tomato|18|0.9|3.9|0.2|v|medium:123,cup:180
Crushed tomatoes, canned|32|1.6|7.3|0.3|v|cup:240,tbsp:15,can:411
Tomato paste|82|4.3|19|0.5|v|tbsp:16,can:170
Spinach|23|2.9|3.6|0.4|v|cup:30,bunch:300
Bell pepper|26|1|6|0.3|v|medium:120,cup:150
Carrot|41|0.9|9.6|0.2|v|medium:61,cup:120
Cabbage|25|1.3|5.8|0.1|v|cup:80,medium:900
Green peas|81|5.4|14.5|0.4|v|cup:145
Potato|77|2|17|0.1|v|medium:170,cup:150
Cauliflower|25|1.9|5|0.3|v|cup:107,medium:575
Broccoli|34|2.8|6.6|0.4|v|cup:91,medium:350
Cucumber|15|0.7|3.6|0.1|v|cup:104,medium:250
Lettuce|15|1.4|2.9|0.2|v|cup:40,medium:360
Mushrooms|22|3.1|3.3|0.3|v|cup:70,medium:18,oz:28.35
Mixed vegetables|65|3.3|13|0.5|v|cup:140
Methi, fenugreek leaves|49|4.4|6|0.9|v|cup:30
Ginger-garlic paste|110|3|23|0.5|v|tbsp:15,tsp:5
Lemon juice|22|0.4|6.9|0.2|v|tbsp:15,medium:45,tsp:5
Soy sauce|53|8|5|0.6|v|tbsp:16,tsp:5.3
Cornstarch|381|0.3|91|0.1|v|tbsp:8,tsp:2.7
Cashews|553|18|30|44|v|tbsp:9,cup:137
Peanuts|567|26|16|49|v|tbsp:9,cup:146
Spices|325|12|50|13|v|tsp:2,tbsp:6
Sugar|387|0|100|0|v|tsp:4,tbsp:12.5,cup:200
Honey|304|0.3|82|0|v|tbsp:21,tsp:7
Garlic|149|6.4|33|0.5|v|clove:3,tbsp:8.5,tsp:2.8
Ginger|80|1.8|18|0.8|v|tbsp:6,tsp:2,inch:10
Green onion|32|1.8|7.3|0.2|v|medium:15,cup:100
Green chili|40|2|9.5|0.2|v|medium:8,tbsp:9
Jalapeño|29|0.9|6.5|0.4|v|medium:14
Celery|14|0.7|3|0.2|v|stalk:40,cup:101
Zucchini|17|1.2|3.1|0.3|v|medium:196,cup:124
Eggplant|25|1|5.9|0.2|v|medium:450,cup:82
Sweet potato|86|1.6|20|0.1|v|medium:130,cup:133
Pumpkin puree|34|1.1|8.1|0.3|v|cup:245,can:425
Butternut squash|45|1|11.7|0.1|v|cup:140,medium:900
Kale|35|2.9|4.4|1.5|v|cup:21,bunch:200
Okra|33|1.9|7.5|0.2|v|cup:100
Green beans|31|1.8|7|0.2|v|cup:100
Asparagus|20|2.2|3.9|0.1|v|cup:134,spear:16,bunch:450
Corn kernels|86|3.3|19|1.4|v|cup:154,ear:100,can:285
Avocado, raw|160|2|8.5|14.7|v|medium:150,cup:150
Olives|145|1|3.8|15.3|v|tbsp:8.4,cup:135
Fresh herbs|25|2.5|4|0.5|v|tbsp:3,cup:30,bunch:60
Banana, raw|89|1.1|22.8|0.3|v|medium:118,cup:150
Apple, raw|52|0.3|13.8|0.2|v|medium:182,cup:125
Mango, raw|60|0.8|15|0.4|v|medium:200,cup:165
Strawberries, raw|32|0.7|7.7|0.3|v|cup:152,medium:12
Blueberries, raw|57|0.7|14.5|0.3|v|cup:148
Mixed berries|50|0.8|12|0.3|v|cup:140
Pineapple|50|0.5|13|0.1|v|cup:165
Orange, raw|47|0.9|11.8|0.1|v|medium:131,cup:180
Raisins|299|3.1|79|0.5|v|tbsp:9,cup:145
Dates|277|1.8|75|0.2|v|medium:24,cup:147
Dried cranberries|308|0.2|83|1.1|v|tbsp:8,cup:120
Almonds, whole|579|21|22|50|v|tbsp:9,cup:143,oz:28.35
Walnuts|654|15|14|65|v|tbsp:7,cup:100,oz:28.35
Pecans|691|9.2|14|72|v|tbsp:7,cup:99,oz:28.35
Pistachios|560|20|28|45|v|tbsp:8,cup:123,oz:28.35
Peanut butter, smooth|598|22|22|51|v|tbsp:16,cup:258
Almond butter|614|21|19|56|v|tbsp:16,cup:250
Tahini|595|17|21|54|v|tbsp:15,cup:240
Almond flour|571|21|21|50|v|tbsp:6,cup:96
Sesame seeds|573|18|23|50|v|tbsp:9,tsp:3
Chia seeds, dry|486|17|42|31|v|tbsp:12
Flax seeds, ground|534|18|29|42|v|tbsp:7
Pumpkin or sunflower seeds|570|25|15|49|v|tbsp:9,cup:130
Coconut, shredded|660|6.9|24|65|v|tbsp:5,cup:85
Coconut oil|892|0|0|99|v|tbsp:13.6,tsp:4.5
Brown sugar|380|0|98|0|v|tbsp:13.8,tsp:4.6,cup:220
Powdered sugar|389|0|100|0|v|tbsp:8,cup:120
Maple syrup|260|0|67|0|v|tbsp:20,cup:315
Jaggery|383|0.4|98|0.1|v|tbsp:12,cup:180
Chocolate chips|480|4.2|64|30|d|tbsp:15,cup:170
Dark chocolate, baking|546|4.9|61|31|d|oz:28.35,square:10
Cocoa powder|228|20|58|14|v|tbsp:5,cup:86
Protein powder, whey|375|78|9|4|d|scoop:31
Rolled oats, dry|379|13|68|6.5|v|cup:81,tbsp:5
Breadcrumbs|395|13|72|5.3|v|cup:108,tbsp:7
White bread, slices|266|8.9|49|3.3|v|slice:28
Burger bun|279|9|50|4|v|medium:50
Tortilla, flour|306|8.2|50|8|v|medium:45
Tortilla, corn|218|5.7|45|2.9|v|medium:26
Puff pastry|558|7.4|46|38|v|sheet:245
Rice flour|366|6|80|1.4|v|cup:158,tbsp:10
Rice, cooked|130|2.7|28|0.3|v|cup:158
Couscous, dry|376|12.8|77|0.6|v|cup:173
Ragi flour|336|7.3|72|1.3|v|cup:120,tbsp:8
Vegetable broth|6|0.3|1|0.1|v|cup:240
Chicken broth|7|0.9|0.5|0.2|c|cup:240
Beef broth|7|1.1|0.3|0.2|m|cup:240
Ground turkey, raw|148|19.7|0|7.7|c|oz:28.35
Ground beef, 85% lean raw|215|18.6|0|15|m|oz:28.35
Ground beef, 90% lean raw|176|20|0|10|m|oz:28.35
Beef, stewing or steak raw|180|21|0|10.5|m|oz:28.35
Lamb, raw|230|17.5|0|17|m|oz:28.35
Goat, raw|109|20.6|0|2.3|m|oz:28.35
Pork loin, raw|143|21|0|6|m|oz:28.35,chop:150
Ground pork, raw|263|17|0|21|m|oz:28.35
Bacon, raw|393|13.7|1|37|m|slice:28,oz:28.35
Italian sausage, raw|304|14|1|27|m|link:100,oz:28.35
Ham|145|21|1.5|5.5|m|slice:28,oz:28.35
Salmon, raw|208|20.4|0|13.4|f|oz:28.35,fillet:170
White fish, raw|90|18.5|0|1.2|f|oz:28.35,fillet:140
Canned tuna, drained|116|25.5|0|0.8|f|can:113,oz:28.35
Shrimp, raw|85|20|0|0.5|f|oz:28.35,medium:8,cup:145
Cheddar or similar cheese|403|23|3.1|33|d|cup:113,oz:28.35,slice:21,tbsp:7
Cream cheese|342|6|5.5|34|d|tbsp:14.5,cup:232,oz:28.35
Feta|265|14|3.9|21|d|cup:150,tbsp:9,oz:28.35
Cottage cheese|90|11.5|4|3|d|cup:220,tbsp:14
Ricotta|150|11|5|10|d|cup:246,tbsp:15
Sour cream|198|2.4|4.6|19|d|tbsp:12,cup:230
Whole milk, liquid|61|3.2|4.8|3.3|d|cup:244,tbsp:15
Half and half|130|3|4.3|11.5|d|tbsp:15,cup:242
Evaporated milk|134|6.8|10|7.6|d|cup:252,tbsp:16,can:354
Condensed milk, sweetened|321|7.9|54|8.7|d|tbsp:19,cup:306,can:397
Almond milk, unsweetened|15|0.6|0.6|1.2|v|cup:240,tbsp:15
Soy milk|33|2.8|1.8|1.6|v|cup:243,tbsp:15
Oat milk|48|0.8|6.7|2|v|cup:240,tbsp:15
Buttermilk, low fat|40|3.3|4.8|0.9|d|cup:245,tbsp:15
Greek yogurt, whole milk|97|9|4|5|d|cup:245,tbsp:15
Egg yolk|322|15.9|3.6|26.5|e|large:17
Mayonnaise|680|1|0.6|75|e|tbsp:13.8,cup:220
Mustard|60|3.7|5.8|3.3|v|tbsp:15,tsp:5
Ketchup|101|1|27|0.1|v|tbsp:17,cup:270
Barbecue sauce|172|0.8|41|0.6|v|tbsp:17,cup:279
Tomato sauce|29|1.2|5.3|0.3|v|cup:245,tbsp:15,can:425
Pasta sauce, jar|50|1.4|7.5|1.5|v|cup:257,tbsp:16,jar:680
Salsa|29|1.5|6.6|0.2|v|tbsp:16,cup:260
Hoisin sauce|220|3.3|44|3.4|v|tbsp:16
Oyster sauce|51|1.4|11|0.3|f|tbsp:18,tsp:6
Fish sauce|35|5|3.6|0|f|tbsp:18,tsp:6
Sriracha|93|1.9|19|0.9|v|tbsp:20,tsp:6.5
Pesto|460|5|6|46|d|tbsp:16,cup:250
Curry paste|110|2.5|14|5|v|tbsp:16,tsp:5
Balsamic vinegar|88|0.5|17|0|v|tbsp:16
Cooking wine|83|0.1|2.7|0|v|tbsp:15,cup:236
Black beans, drained|132|8.9|23.7|0.5|v|cup:172,can:250
White or pinto beans, drained|140|9|25|0.6|v|cup:175,can:250
Edamame|121|12|8.9|5.2|v|cup:155
Sun-dried tomatoes|258|14|56|3|v|cup:54,tbsp:3.4
Tortilla chips|497|7|66|23|v|oz:28.35,cup:26
Chicken, cooked|190|29|0|7.5|c|cup:140,oz:28.35,whole:600
Jackfruit, young|33|1.7|6|0.5|v|cup:150,can:280
Beetroot|43|1.6|9.6|0.2|v|medium:82,cup:136
Radish|16|0.7|3.4|0.1|v|cup:116,medium:9
Grapes, raw|69|0.7|18|0.2|v|cup:151
Peach|39|0.9|9.5|0.3|v|medium:150,cup:154
Pear|57|0.4|15|0.1|v|medium:178,cup:140
Cherries|63|1.1|16|0.2|v|cup:154
Watermelon|30|0.6|7.6|0.2|v|cup:152`.split('\n').map(l => { const [n, k, p, c, f, t, m] = l.split('|'); return { n, k: +k, p: +p, c: +c, f: +f, t, m: { ...Object.fromEntries(m.split(',').map(x => { const [u, g] = x.split(':'); return [u, +g]; })), g: 1 } }; });
const IM = new Map(INGREDIENTS.map(x => [x.n, x]));
// Dish name as in FOODS | servings it makes | amount unit ingredient; ... | how to make it
const RECIPES = new Map(`Chicken biryani|8|1 lb Chicken thigh, boneless raw; 2 cup Basmati rice, dry; 0.5 cup Curd, whole milk; 2 medium Onion; 1 medium Tomato; 3 tbsp Oil; 1 tbsp Ginger-garlic paste; 4 tsp Spices|Marinate the chicken in curd, ginger-garlic and spices for at least 30 minutes.; Fry the onions until deep brown. Add the chicken and tomato and cook 10 minutes.; Boil the rice until almost done, then drain.; Layer the rice over the chicken, cover tightly and steam on low for 20 minutes, until the chicken reaches 165°F.
Vegetable biryani|8|2 cup Basmati rice, dry; 3 cup Mixed vegetables; 0.5 cup Curd, whole milk; 2 medium Onion; 2.5 tbsp Oil; 1 tbsp Ginger-garlic paste; 4 tsp Spices|Fry the onions until brown, then add ginger-garlic, spices, vegetables and curd. Cook 8 minutes.; Boil the rice until almost done, then drain.; Layer the rice on top, cover and steam on low for 15 minutes.
Paneer pizza|8|1 ball Pizza dough; 0.75 cup Crushed tomatoes, canned; 1.25 cup Mozzarella, part skim; 1.25 cup Paneer, full fat; 1 medium Bell pepper; 0.5 medium Onion; 1 tbsp Olive oil; 2 tsp Spices|Heat the oven to 475°F with the tray inside.; Toss the paneer in spices and half the oil.; Roll out the dough. Spread the tomatoes, then add cheese, paneer, pepper and onion.; Bake 12 to 14 minutes, until the base is crisp.
Chicken tikka pizza|8|1 ball Pizza dough; 0.75 cup Crushed tomatoes, canned; 1.25 cup Mozzarella, part skim; 10 oz Chicken breast, raw; 0.25 cup Greek yogurt, nonfat; 0.5 medium Onion; 1.5 tbsp Olive oil; 3 tsp Spices|Marinate small pieces of chicken in yogurt and spices for 30 minutes.; Cook them in a hot pan with a little oil until they reach 165°F.; Spread the dough with tomatoes, cheese, chicken and onion.; Bake at 475°F for 12 to 14 minutes.
Chicken in tikka sauce, homemade|4|1.25 lb Chicken breast, raw; 0.5 cup Greek yogurt, nonfat; 1 medium Onion; 1.5 cup Crushed tomatoes, canned; 2 tbsp Heavy cream; 2 tbsp Oil; 1 tbsp Ginger-garlic paste; 4 tsp Spices|Marinate the chicken in yogurt and half the spices for 30 minutes.; Brown it in half the oil and set it aside.; Cook the onion in the rest of the oil, add ginger-garlic, spices and tomatoes, and simmer 10 minutes.; Return the chicken, add the cream and simmer until it reaches 165°F.
Paneer tikka masala|4|2 cup Paneer, full fat; 1 medium Onion; 1 medium Bell pepper; 1.5 cup Crushed tomatoes, canned; 2 tbsp Heavy cream; 1 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Brown the paneer and pepper in a little oil and set them aside.; Cook the onion until golden, then add ginger-garlic, spices and tomatoes. Simmer 10 minutes.; Stir in the cream, paneer and pepper for 3 minutes.
Chicken momos, steamed|24|1.5 cup All-purpose flour; 12 oz Ground chicken, raw; 1 cup Cabbage; 0.5 medium Onion; 1 tbsp Ginger-garlic paste; 1 tbsp Soy sauce; 1 tsp Oil|Knead the flour with water to a firm dough and rest it 20 minutes.; Mix the chicken with everything else.; Roll 24 thin circles, fill and pinch them shut.; Steam 12 minutes, until the filling reaches 165°F.
Paneer momos, steamed|24|1.5 cup All-purpose flour; 0.75 cup Paneer, full fat; 2 cup Cabbage; 1 medium Carrot; 1 tbsp Ginger-garlic paste; 1 tbsp Soy sauce; 1 tsp Oil|Knead the flour with water and rest it 20 minutes.; Crumble the paneer and mix with the vegetables and seasoning.; Fill 24 thin circles, pinch shut and steam 10 minutes.
Vegetable momos, steamed|24|1.5 cup All-purpose flour; 3 cup Cabbage; 1 medium Carrot; 0.5 medium Onion; 1 tbsp Ginger-garlic paste; 1 tbsp Soy sauce; 1 tsp Oil|Knead the flour with water and rest it 20 minutes.; Chop the vegetables finely, salt them, wait 10 minutes and squeeze out the water.; Fill 24 thin circles, pinch shut and steam 10 minutes.
Pasta in tomato sauce|5|8 oz Pasta, dry; 1.5 cup Crushed tomatoes, canned; 0.5 medium Onion; 1 tbsp Olive oil; 2 tsp Ginger-garlic paste|Cook the onion and garlic in the oil, add the tomatoes and simmer 10 minutes.; Boil the pasta, keeping a cup of the water.; Toss together, loosening with the pasta water.
Chicken pasta in tomato sauce|6|8 oz Pasta, dry; 1 lb Chicken breast, raw; 1.5 cup Crushed tomatoes, canned; 0.5 medium Onion; 2 tbsp Olive oil; 3 tbsp Parmesan, grated; 2 tsp Ginger-garlic paste|Brown the chicken in half the oil until it reaches 165°F, then slice it.; Cook the onion and garlic, add the tomatoes and simmer 10 minutes.; Toss with the cooked pasta and chicken, and top with Parmesan.
Vegetable noodles|4|7 oz Noodles, dry; 2 cup Cabbage; 1 medium Carrot; 1 medium Bell pepper; 2 tbsp Oil; 2 tbsp Soy sauce; 1 tbsp Ginger-garlic paste|Boil the noodles, rinse them in cold water and drain.; Stir-fry the vegetables on high heat for 3 minutes.; Add the noodles and soy sauce and toss for 2 minutes.
Chicken noodles|5|7 oz Noodles, dry; 12 oz Chicken breast, raw; 2 cup Cabbage; 1 medium Carrot; 1 medium Bell pepper; 3 tbsp Oil; 2 tbsp Soy sauce; 1 tbsp Ginger-garlic paste|Boil the noodles, rinse and drain.; Stir-fry thin strips of chicken until they reach 165°F. Set them aside.; Cook the vegetables on high heat for 3 minutes.; Add everything back with the soy sauce and toss.
Soya chunks curry|3|2 cup Soya chunks, dry; 1 medium Onion; 1 cup Crushed tomatoes, canned; 1.5 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Soak the soya in hot salted water for 10 minutes and squeeze it dry.; Cook the onion, ginger-garlic, spices and tomatoes until thick.; Add the soya and a cup of water and simmer 10 minutes.
Dal, cooked|4|1 cup Toor dal, dry; 0.5 medium Onion; 1 medium Tomato; 1 tbsp Oil; 1 tsp Ginger-garlic paste; 2 tsp Spices|Pressure cook the dal with 3 cups of water and turmeric until soft.; Fry the onion, ginger-garlic, spices and tomato in the oil. Ghee works too.; Stir it into the dal and simmer 5 minutes.
Rajma curry|4|3 cup Kidney beans, cooked; 1 medium Onion; 1.25 cup Crushed tomatoes, canned; 1.5 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Cook the onion until brown, then add ginger-garlic, spices and tomatoes for 8 minutes.; Add the beans and a cup of water, mash a few and simmer 15 minutes. If you start from dry beans, boil them hard for 10 minutes first.
Chana masala|4|3 cup Chickpeas, cooked; 1 medium Onion; 1.25 cup Crushed tomatoes, canned; 1.5 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Brown the onion, then cook ginger-garlic, spices and tomatoes for 8 minutes.; Add the chickpeas and half a cup of water and simmer 15 minutes.; Finish with lemon.
Kala chana curry|4|2.5 cup Black chickpeas, cooked; 1 medium Onion; 1 cup Crushed tomatoes, canned; 1 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Cook the onion, ginger-garlic, spices and tomatoes until thick.; Add the chickpeas and a cup of water and simmer 15 minutes.
Lobia curry|4|3 cup Black-eyed peas, cooked; 1 medium Onion; 1 cup Crushed tomatoes, canned; 1 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Cook the onion, ginger-garlic, spices and tomatoes until thick.; Add the beans and a cup of water and simmer 15 minutes.
Palak paneer|4|1.5 cup Paneer, full fat; 1.5 bunch Spinach; 1 medium Onion; 1.5 tbsp Oil; 2 tbsp Heavy cream; 1 tbsp Ginger-garlic paste; 2 tsp Spices|Blanch the spinach for 2 minutes, cool it and blend.; Cook the onion, ginger-garlic and spices.; Add the spinach, simmer 5 minutes, then stir in the cream and paneer.
Chicken curry|5|1.5 lb Chicken thigh, boneless raw; 2 medium Onion; 1.25 cup Crushed tomatoes, canned; 3 tbsp Oil; 1 tbsp Ginger-garlic paste; 4 tsp Spices|Brown the onions slowly, then add ginger-garlic, spices and tomatoes.; Add the chicken and a cup of water.; Cover and simmer 25 minutes, until it reaches 165°F.
Butter chicken|5|1.5 lb Chicken thigh, boneless raw; 0.5 cup Greek yogurt, nonfat; 1.75 cup Crushed tomatoes, canned; 4 tbsp Butter; 8 tbsp Heavy cream; 2 tbsp Cashews; 1 tbsp Ginger-garlic paste; 4 tsp Spices|Marinate the chicken in yogurt and spices, then brown it.; Simmer the tomatoes, cashews and ginger-garlic for 15 minutes and blend.; Add the butter, cream and chicken and simmer until it reaches 165°F.
Egg curry|3|6 large Egg; 1 medium Onion; 1 cup Crushed tomatoes, canned; 1.75 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Boil the eggs for 9 minutes, cool and peel.; Cook the onion, ginger-garlic, spices and tomatoes until thick.; Add a cup of water and the eggs and simmer 5 minutes.
Masala omelette|1|2 large Egg; 0.25 medium Onion; 0.25 medium Tomato; 1 tsp Oil; 0.5 tsp Spices|Beat the eggs with the vegetables and spices.; Cook in the oil on medium heat until set, then fold.
Egg bhurji|1|2 large Egg; 0.33 medium Onion; 0.33 medium Tomato; 1 tsp Oil; 0.5 tsp Spices|Cook the onion, tomato and spices until soft.; Add the beaten eggs and stir until just set.
Paneer bhurji|3|0.85 cup Paneer, full fat; 1 medium Onion; 1 medium Tomato; 1 medium Bell pepper; 1 tsp Oil; 2 tsp Spices|Cook the onion, pepper, tomato and spices until soft.; Crumble in the paneer and cook 3 minutes.
Paneer tikka|3|1.5 cup Paneer, full fat; 0.5 cup Greek yogurt, nonfat; 1 medium Bell pepper; 0.5 medium Onion; 1 tsp Oil; 3 tsp Spices|Marinate the paneer and vegetables in yogurt and spices for 30 minutes.; Grill or bake at 450°F for 12 minutes, turning once.
Chicken tikka|4|1.1 lb Chicken breast, raw; 0.5 cup Greek yogurt, nonfat; 1 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Marinate the chicken in everything for at least an hour.; Grill or bake at 450°F for 15 minutes, until it reaches 165°F.
Moong dal chilla|6|1 cup Moong dal, dry; 0.5 medium Onion; 1 tsp Ginger-garlic paste; 1.5 tsp Oil; 1 tsp Spices|Soak the dal for 4 hours, drain and blend with a little water.; Stir in the onion, ginger-garlic and spices.; Cook thin pancakes in a lightly oiled pan until golden on both sides.
Besan chilla|4|1.25 cup Besan, chickpea flour; 0.5 medium Onion; 0.5 medium Tomato; 1.25 tbsp Oil; 1 tsp Spices|Whisk the besan with a cup of water until smooth.; Add the vegetables and spices.; Cook on medium heat until set and golden on both sides.
Pesarattu|5|1 cup Green moong, dry; 0.25 medium Onion; 1 tsp Ginger-garlic paste; 3 tsp Oil|Soak the moong overnight and blend it with ginger.; Spread thin on a hot pan and top with onion.; Cook until crisp.
Roti|8|2.25 cup Atta, whole wheat flour|Knead the flour with water until soft and rest it 15 minutes.; Roll 8 thin circles.; Cook on a hot tawa until it puffs. Brush with ghee if you like, and add it to the ingredients.
Methi thepla|10|1.75 cup Atta, whole wheat flour; 0.25 cup Besan, chickpea flour; 2 cup Methi, fenugreek leaves; 0.25 cup Curd, whole milk; 2.5 tbsp Oil; 2 tsp Spices|Knead everything with a little water, using a third of the oil.; Roll 10 thin circles.; Cook on a hot pan with the remaining oil.
Vegetable uttapam|3|1.5 cup Dosa or idli batter; 0.5 medium Onion; 1 medium Tomato; 1.5 tbsp Oil|Pour thick rounds of batter onto a hot pan.; Press in the vegetables, drizzle with oil and cover for 3 minutes.; Flip and cook 2 more minutes.
Dal khichdi|6|0.75 cup Basmati rice, dry; 0.75 cup Moong dal, dry; 1 medium Tomato; 0.5 cup Green peas; 1.5 tbsp Oil; 2 tsp Spices|Rinse the rice and dal.; Warm the oil or ghee and spices, then add the tomato and peas.; Add everything with 5 cups of water and pressure cook until soft.
Poha|3|2 cup Poha, flattened rice; 0.5 medium Onion; 0.5 medium Potato; 2 tbsp Peanuts; 1.25 tbsp Oil; 1 tsp Spices|Rinse the poha and let it soften.; Fry the peanuts, onion and potato with the spices until cooked.; Fold in the poha, cover for 2 minutes and finish with lemon.
Upma|3|0.75 cup Semolina (sooji); 0.5 medium Onion; 0.5 cup Mixed vegetables; 1.5 tbsp Oil; 1 tsp Spices|Toast the semolina until it smells nutty.; Cook the onion, vegetables and spices, then add 2 cups of hot water.; Pour in the semolina while stirring, cover and rest 5 minutes.
Sambar|5|0.67 cup Toor dal, dry; 2 cup Mixed vegetables; 1 medium Tomato; 1 tbsp Oil; 3 tsp Spices|Cook the dal until soft and mash it.; Boil the vegetables with tamarind water and sambar spices.; Add the dal and finish with spices fried in oil.
Vegetable pulao|5|1.25 cup Basmati rice, dry; 1.5 cup Mixed vegetables; 0.5 medium Onion; 1.5 tbsp Oil; 2 tsp Spices|Fry the onion and whole spices.; Add the vegetables and rinsed rice and stir for a minute.; Add 2 cups of water, cover and cook 12 minutes on low.
Mixed vegetable curry|4|3 cup Mixed vegetables; 1 medium Onion; 1 cup Crushed tomatoes, canned; 1.75 tbsp Oil; 1 tbsp Ginger-garlic paste; 3 tsp Spices|Cook the onion, ginger-garlic, spices and tomatoes.; Add the vegetables and half a cup of water and simmer until tender.
Tofu and vegetable stir-fry|3|1.25 cup Tofu, firm; 2 cup Broccoli; 1 medium Bell pepper; 1 medium Carrot; 1 tbsp Oil; 2 tbsp Soy sauce; 1 tbsp Ginger-garlic paste; 0.5 tbsp Cornstarch|Press the tofu dry, cube it and brown it in the oil.; Stir-fry the vegetables for 4 minutes.; Add ginger-garlic, soy sauce and cornstarch mixed with water, and toss until glossy.
Raita|4|1.5 cup Curd, whole milk; 1 cup Cucumber; 0.5 tsp Spices|Whisk the curd smooth.; Stir in grated cucumber, roasted cumin and salt.
Sprouts chaat|2|2 cup Moong sprouts; 0.5 cup Black chickpeas, cooked; 0.5 medium Onion; 1 medium Tomato; 1 tbsp Lemon juice; 1 tsp Spices|Steam the sprouts for 5 minutes until hot all through.; Toss with everything else.
Lentil soup|5|1 cup Red lentils, dry; 1 medium Onion; 1 medium Carrot; 1 medium Tomato; 0.5 tbsp Olive oil; 2 tsp Spices|Cook the onion and carrot in the oil.; Add the lentils, tomato, spices and 5 cups of water.; Simmer 20 minutes, until soft.
Vegetable soup|4|2.5 cup Mixed vegetables; 0.5 medium Onion; 1 medium Tomato; 1 tsp Olive oil; 1 tsp Ginger-garlic paste|Cook the onion and garlic in the oil.; Add everything else with 4 cups of water or stock and simmer 15 minutes.
Green salad, no dressing|1|1.5 cup Lettuce; 0.25 cup Cucumber; 0.25 medium Tomato|Chop and toss.
Grilled chicken salad|1|4.5 oz Chicken breast, raw; 2 cup Lettuce; 0.5 cup Cucumber; 0.5 medium Tomato; 2 tsp Olive oil; 1 tbsp Lemon juice|Grill the chicken until it reaches 165°F, then slice it.; Toss the vegetables with oil and lemon and lay the chicken on top.
Chicken wrap|1|1 wrap Whole wheat wrap; 4 oz Chicken breast, raw; 0.5 cup Lettuce; 0.25 medium Onion; 2 tbsp Curd, whole milk; 2 tsp Oil; 1 tsp Spices|Cook strips of chicken with the oil and spices until they reach 165°F.; Fill the wrap with chicken, vegetables and curd, and roll it up.`.split('\n').map(l => { const [n, sv, ing, how] = l.split('|'); return [n, { sv: +sv, l: ing.split('; ').map(x => { const [, q, u, m] = x.match(/^([\d.]+) (\S+) (.+)$/); return u === 'lb' ? lineOf(m, q * 16, 'oz') : lineOf(m, +q, u); }), how: how.split(/;\s/) }]; }));
// One ingredient line: an amount, a measure, and the numbers for one of that measure
function lineOf(n, q, u) { const i = IM.get(n), g = i?.m[u]; if (!g) throw new Error('recipe: ' + n + ' ' + u); const v = x => i[x] * g / 100; return { n, q, u, k: v('k'), p: v('p'), c: v('c'), f: v('f'), t: i.t }; }
const measuresOf = x => Object.keys(IM.get(x.n)?.m || { [x.u]: 1 });
// Totals for one serving, and what the dish contains
function recipeSum(r) { const o = mealOf({ parts: r.l }), s = Math.max(.25, +r.sv || 1); return { k: o.k / s, p: o.p / s, c: o.c / s, f: o.f / s, t: o.t || 'v' }; }
// Built-in dishes take their numbers from their recipes, so the two always agree
for (const [n, r] of RECIPES) { const x = FM.get(n), s = recipeSum(r); if (!x) throw new Error('no food for ' + n); x.was = x.k; x.k = Math.round(s.k); for (const m of ['p', 'c', 'f']) x[m] = Math.round(s[m] * 10) / 10; x.t = s.t; }
MEALS.forEach((m, i) => { MEALS[i] = mealOf({ ...m, parts: m.parts.map(x => ({ ...FM.get(x.n), q: x.q })) }); });
