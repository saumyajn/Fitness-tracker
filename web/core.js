// Foods: name | serving | kcal | protein | carbs | fat | contains (v nothing from animals, d dairy, e egg, c chicken or turkey, f fish or seafood, m red meat)
const FOODS=`Oatmeal, cooked|1 cup|158|6|27|3.2|v
Greek yogurt, plain nonfat|3/4 cup|100|17|6|0.7|d
Curd, plain whole milk|1 cup|149|8.5|11|8|d
Milk, 2%|1 cup|122|8|12|4.8|d
Milk, whole|1 cup|149|8|12|8|d
Soy milk, unsweetened|1 cup|80|7|4|4|v
Egg, boiled|1 large|78|6.3|0.6|5.3|e
Scrambled eggs|2 eggs|182|12|2|13.5|de
Toast, whole wheat|1 slice|81|4|14|1.1|v
White bread|1 slice|75|2.5|14|1|v
Bagel, plain|1 bagel|277|11|55|1.4|v
Pancakes|2 medium|175|5|22|7.4|de
Corn flakes|1 cup|100|2|24|0.1|v
Granola|1/2 cup|298|9|32|15|v
Banana|1 medium|105|1.3|27|0.4|v
Apple|1 medium|95|0.5|25|0.3|v
Orange|1 medium|62|1.2|15|0.2|v
Mango|1 cup|99|1.4|25|0.6|v
Blueberries|1 cup|84|1.1|21|0.5|v
Strawberries|1 cup|49|1|12|0.5|v
Grapes|1 cup|104|1.1|27|0.2|v
Avocado|1/2 fruit|160|2|8.5|14.7|v
Almonds|1 oz|164|6|6|14|v
Peanuts, roasted|1 oz|166|7|6|14|v
Peanut butter|2 tbsp|190|7|7|16|v
Cashews|1 oz|157|5|9|12|v
Hummus|1/4 cup|100|5|9|6|v
Whey protein|1 scoop|120|24|3|1.5|d
Protein bar|1 bar|200|20|22|7|d
Cottage cheese, low-fat|1 cup|163|28|6|2.3|d
Cheddar cheese|1 oz|114|7|0.4|9.4|d
Paneer|100 g|300|19|4|23|d
Tofu, firm|100 g|144|17|3|9|v
Chicken breast, cooked|4 oz|187|35|0|4|c
Chicken thigh, cooked|4 oz|237|29|0|12.4|c
Ground turkey, cooked|4 oz|230|31|0|12|c
Ground beef 85%, cooked|4 oz|284|29|0|17.5|m
Steak, sirloin|4 oz|240|33|0|11|m
Pork chop, cooked|4 oz|235|31|0|12|m
Salmon, cooked|4 oz|234|25|0|14|f
Tuna, canned in water|3 oz|99|22|0|0.7|f
Shrimp, cooked|4 oz|112|27|0.2|0.3|f
White rice, cooked|1 cup|205|4.3|45|0.4|v
Brown rice, cooked|1 cup|216|5|45|1.8|v
Quinoa, cooked|1 cup|222|8|39|3.6|v
Pasta, cooked|1 cup|220|8|43|1.3|v
Potato, baked|1 medium|161|4.3|37|0.2|v
Sweet potato, baked|1 medium|103|2.3|24|0.2|v
Roti|1 medium|110|3.5|20|2|v
Naan|1 piece|262|8.7|45|5|d
Paratha, plain|1 piece|258|5|36|10|d
Idli|2 pieces|120|4|24|0.6|v
Dosa, plain|1 medium|168|4|29|3.7|v
Masala dosa|1 medium|330|7|50|11|v
Poha|1 cup|250|5|43|7|v
Upma|1 cup|250|6|38|8|v
Sambar|1 cup|140|6|21|4|v
Dal, cooked|1 cup|210|12|31|5|v
Rajma curry|1 cup|240|13|36|5|v
Chana masala|1 cup|280|12|40|9|v
Palak paneer|1 cup|290|14|11|22|d
Chicken curry|1 cup|290|27|10|16|c
Butter chicken|1 cup|430|30|14|28|cd
Chicken biryani|1 cup|290|16|35|9|c
Vegetable biryani|1 cup|240|5|39|7|v
Samosa|1 piece|260|4|28|15|v
Mixed vegetable curry|1 cup|150|4|18|7|v
Black beans, cooked|1 cup|227|15|41|0.9|v
Lentil soup|1 cup|160|10|26|2.5|v
Broccoli, cooked|1 cup|55|3.7|11|0.6|v
Spinach, cooked|1 cup|41|5.3|6.8|0.5|v
Green salad, no dressing|2 cups|35|2|7|0.4|v
Olive oil|1 tbsp|119|0|0|13.5|v
Butter|1 tbsp|102|0.1|0|11.5|d
Ghee|1 tbsp|123|0|0|14|d
Salad dressing, vinaigrette|2 tbsp|120|0|3|12|v
Flour tortilla|1 medium|146|3.8|25|3.5|v
Chicken burrito|1 burrito|650|38|70|23|cd
Cheese pizza|1 slice|285|12|36|10|d
Hamburger|1 burger|350|20|33|15|m
French fries|1 medium|365|4|48|17|v
Turkey sandwich|1 sandwich|330|24|38|9|cd
Caesar salad with chicken|1 bowl|440|34|14|28|cdf
Popcorn, air-popped|3 cups|93|3|19|1.1|v
Potato chips|1 oz|152|2|15|10|v
Dark chocolate|1 oz|170|2.2|13|12|d
Ice cream, vanilla|1/2 cup|137|2.3|16|7.3|de
Cookie, chocolate chip|1 medium|148|1.5|20|7.4|de
Coffee, black|1 cup|2|0.3|0|0|v
Chai with milk and sugar|1 cup|105|3|15|3.5|d
Orange juice|1 cup|112|1.7|26|0.5|v
Cola|12 oz|140|0|39|0|v
Beer|12 oz|153|1.6|13|0|v
Red wine|5 oz|125|0.1|3.8|0|v
Moong dal chilla|1 medium|128|7.5|21|1.6|v
Besan chilla|1 medium|150|7|17|6|v
Pesarattu|1 medium|150|7|22|3.5|v
Vegetable uttapam|1 medium|220|6|34|6.5|v
Methi thepla|1 medium|130|3.5|18|5|d
Ragi roti|1 medium|120|3|24|1.2|v
Jowar roti|1 medium|110|3|22|1|v
Whole wheat wrap|1 medium|130|4|22|3|v
Low-fat paneer|100 g|160|20|6|6|d
Paneer bhurji|1 small cup|173|10|10.5|10|d
Paneer tikka|100 g|260|16|6|19|d
Raita|1/2 cup|60|3|5|3|d
Buttermilk (chaas)|1 cup|60|3.5|5|2.8|d
Dal khichdi|1 cup|220|8|36|5|v
Kala chana curry|1 cup|230|11|34|6|v
Lobia curry|1 cup|210|12|32|4|v
Vegetable pulao|1 cup|220|5|38|5|v
Soya chunks, dry|30 g|103|15.6|10|0.2|v
Soya chunks curry|1 cup|230|21|18|8|v
Tofu and vegetable stir-fry|1 cup|210|15|12|12|v
Tempeh|3 oz|163|17|7|9|v
Edamame, shelled|1/2 cup|94|9|7|4|v
Chickpeas, cooked|1/2 cup|135|7|22|2|v
Roasted chana|1 oz|105|6|17|1.5|v
Moong sprouts|1 cup|31|3.2|6.2|0.2|v
Sprouts chaat|1 cup|140|9|24|1.5|v
Makhana, roasted|1 cup|110|3|20|2|v
Chia seeds|1 tbsp|58|2|5|3.7|v
Vegetable soup|1 cup|80|3|14|1.5|v
Paneer pizza|1 slice|313|15|34|13|d
Chicken tikka pizza|1 slice|300|17|33|11|cd
Chicken in tikka sauce, homemade|1 cup|300|32|11|14|cd
Paneer tikka masala|1 cup|350|17|14|25|d
MorningStar chik'n patty|1 patty|160|9|17|7|v
Cheese slice|1 slice|70|4|1|5.5|d
Lettuce and tomato|1/2 cup|12|0.7|2.5|0.1|v
Chicken momos, steamed|1 piece|50|2.5|6.2|1.6|c
Paneer momos, steamed|1 piece|45|2|5.5|1.7|d
Vegetable momos, steamed|1 piece|38|1.2|6|1|v
Pasta in tomato sauce|1 cup|220|8|41|2.5|v
Chicken pasta in tomato sauce|1 cup|310|23|36|8|c
Vegetable noodles|1 cup|240|6|36|8|v
Chicken noodles|1 cup|290|18|33|9.5|c
Egg whites|3 large|51|11|0.7|0.2|e
Masala omelette|2 eggs|200|13|3|15|e
Egg bhurji|2 eggs|210|13|4|16|e
Egg curry|2 eggs|260|14|9|19|e
Chicken tikka|4 oz|190|30|3|6|cd
Grilled chicken salad|1 bowl|300|33|12|13|c
Chicken wrap|1 wrap|380|30|35|13|c`.split('\n').map(l=>{const [n,s,k,p,c,f,t]=l.split('|');return{n,s,k:+k,p:+p,c:+c,f:+f,t}});
const FM=new Map(FOODS.map(x=>[x.n,x]));
// Meal ideas: title | meals | food*servings + ...
const MEALS=`Oatmeal with banana and almonds|B|Oatmeal, cooked*1+Banana*1+Almonds*0.5
Yogurt, blueberries and granola|BS|Greek yogurt, plain nonfat*1.5+Blueberries*0.5+Granola*0.5
Eggs on toast with fruit|B|Scrambled eggs*1+Toast, whole wheat*2+Orange*1
Idli with sambar|BD|Idli*2+Sambar*1
Poha with curd|B|Poha*1+Curd, plain whole milk*0.5
Tofu scramble on toast|B|Tofu, firm*1.5+Toast, whole wheat*2+Spinach, cooked*0.5
Peanut butter banana toast|BS|Toast, whole wheat*1+Peanut butter*0.5+Banana*0.5
Chicken, rice and broccoli|LD|Chicken breast, cooked*1.5+White rice, cooked*1+Broccoli, cooked*1
Dal, roti and curd|LD|Dal, cooked*1+Roti*2+Curd, plain whole milk*0.5
Rajma with rice|LD|Rajma curry*1+White rice, cooked*1
Chana masala with roti|LD|Chana masala*1+Roti*2
Palak paneer with roti|LD|Palak paneer*1+Roti*2
Chicken curry with brown rice|LD|Chicken curry*1+Brown rice, cooked*1
Salmon, sweet potato and spinach|LD|Salmon, cooked*1.25+Sweet potato, baked*1+Spinach, cooked*1
Tofu quinoa bowl|LD|Tofu, firm*1.5+Quinoa, cooked*1+Broccoli, cooked*1
Black bean and avocado tortillas|LD|Black beans, cooked*1+Flour tortilla*2+Avocado*0.5
Shrimp pasta with salad|LD|Shrimp, cooked*1.25+Pasta, cooked*1.5+Olive oil*0.5+Green salad, no dressing*1
Tuna and salad on toast|L|Tuna, canned in water*1.5+Toast, whole wheat*2+Green salad, no dressing*1
Lentil soup with toast|LD|Lentil soup*1.5+Toast, whole wheat*1
Turkey bowl with rice and beans|LD|Ground turkey, cooked*1+White rice, cooked*0.75+Black beans, cooked*0.5
Cottage cheese and strawberries|S|Cottage cheese, low-fat*0.75+Strawberries*1
Apple with peanut butter|S|Apple*1+Peanut butter*0.5
Hummus with toast|S|Hummus*1+Toast, whole wheat*1
Whey shake with banana|S|Whey protein*1+Banana*1
Boiled eggs and grapes|S|Egg, boiled*2+Grapes*0.5
Soy milk and almonds|S|Soy milk, unsweetened*1+Almonds*0.5
Moong dal chilla with curd|B|Moong dal chilla*2+Curd, plain whole milk*0.5
Besan chilla with paneer|B|Besan chilla*1+Low-fat paneer*0.75
Pesarattu with sambar|B|Pesarattu*2+Sambar*0.5
Paneer bhurji with toast|B|Low-fat paneer*0.5+Paneer bhurji*1+Toast, whole wheat*1
Yogurt, oats, chia and berries|B|Greek yogurt, plain nonfat*1.5+Oatmeal, cooked*0.5+Chia seeds*1+Strawberries*0.5
Cottage cheese on toast with fruit|B|Cottage cheese, low-fat*0.75+Toast, whole wheat*2+Strawberries*0.5
Masala omelette with toast|B|Masala omelette*1+Toast, whole wheat*2
Egg bhurji with roti|BD|Egg bhurji*1+Egg whites*0.5+Roti*1
Upma with boiled eggs|B|Upma*0.75+Egg, boiled*2
Egg white and spinach scramble|B|Egg whites*1+Egg, boiled*1+Spinach, cooked*0.5+Toast, whole wheat*1
Soya chunks curry with roti|LD|Soya chunks curry*1+Roti*2
Dal khichdi with paneer and salad|LD|Dal khichdi*1+Low-fat paneer*0.75+Green salad, no dressing*0.5
Paneer tikka, roti and salad|LD|Paneer tikka*1+Roti*1+Green salad, no dressing*1
Low-fat paneer quinoa bowl|LD|Low-fat paneer*1+Quinoa, cooked*1+Spinach, cooked*0.5
Tofu stir-fry with brown rice|LD|Tofu and vegetable stir-fry*1.5+Brown rice, cooked*0.75
Kala chana curry with rice and curd|LD|Kala chana curry*1+White rice, cooked*0.5+Curd, plain whole milk*0.5
Lobia, jowar roti and curd|LD|Lobia curry*1+Jowar roti*2+Curd, plain whole milk*0.5
Rajma, brown rice and curd|LD|Rajma curry*1+Brown rice, cooked*0.5+Curd, plain whole milk*0.5
Chickpea, edamame and quinoa salad|L|Chickpeas, cooked*1+Edamame, shelled*1+Quinoa, cooked*0.5+Olive oil*0.5
Tempeh rice bowl|LD|Tempeh*1.5+Brown rice, cooked*0.75+Broccoli, cooked*1
Pulao, dal and raita|LD|Vegetable pulao*0.75+Dal, cooked*1+Raita*1
Sambar rice with tofu|LD|Sambar*1.5+White rice, cooked*0.5+Tofu, firm*1
Egg curry with roti|LD|Egg curry*1+Egg whites*0.5+Roti*1
Chicken tikka, roti and salad|LD|Chicken tikka*1+Roti*2+Green salad, no dressing*1
Chicken curry with roti|LD|Chicken curry*1+Roti*2
Chicken tikka rice bowl|LD|Chicken tikka*1.25+White rice, cooked*0.75+Raita*1
Grilled chicken salad with toast|LD|Grilled chicken salad*1+Toast, whole wheat*1
Chicken wrap with fruit|L|Chicken wrap*1+Apple*1
Chicken, quinoa and spinach|LD|Chicken breast, cooked*1.25+Quinoa, cooked*1+Spinach, cooked*1+Olive oil*0.5
Chicken biryani with raita|LD*|Chicken biryani*1.5+Raita*1
Vegetable biryani with raita and paneer|LD*|Vegetable biryani*1+Raita*1+Low-fat paneer*0.75
Paneer pizza and salad|LD*|Paneer pizza*1.5+Green salad, no dressing*1
Chicken tikka pizza and salad|LD*|Chicken tikka pizza*1.5+Green salad, no dressing*1
Chicken in homemade tikka sauce with rice|LD*|Chicken in tikka sauce, homemade*1+White rice, cooked*0.75
Chicken in homemade tikka sauce with roti|LD*|Chicken in tikka sauce, homemade*1+Roti*1.5
Paneer tikka masala with roti|LD*|Paneer tikka masala*0.75+Roti*1.5+Green salad, no dressing*1
MorningStar chik'n sandwich|LD*|MorningStar chik'n patty*1+Toast, whole wheat*2+Cheese slice*1+Lettuce and tomato*1
Chicken momos with vegetable soup|LDS*|Chicken momos, steamed*7+Vegetable soup*1
Paneer momos with edamame|LDS*|Paneer momos, steamed*6+Edamame, shelled*1
Chicken pasta and salad|LD*|Chicken pasta in tomato sauce*1.25+Green salad, no dressing*1
Paneer pasta in tomato sauce|LD*|Pasta in tomato sauce*1+Low-fat paneer*1+Spinach, cooked*0.5
Chicken noodles with vegetables|LD*|Chicken noodles*1.25+Broccoli, cooked*1
Vegetable noodles with tofu|LD*|Vegetable noodles*1+Tofu, firm*1.5
Vegetable noodles with paneer|LD*|Vegetable noodles*1+Low-fat paneer*1
Roasted chana and buttermilk|S|Roasted chana*1+Buttermilk (chaas)*1
Sprouts chaat|S|Sprouts chaat*1
Edamame|S|Edamame, shelled*1.5
Low-fat paneer cubes and apple|S|Low-fat paneer*0.5+Apple*0.5
Greek yogurt and berries|S|Greek yogurt, plain nonfat*1+Blueberries*0.5
Makhana and milk|S|Makhana, roasted*0.5+Milk, 2%*1`.split('\n').map(l=>{const [n,m,r]=l.split('|');return mealOf({n,m:m.replace('*',''),...(m.includes('*')?{fav:1}:{}),parts:r.split('+').map(x=>{const i=x.lastIndexOf('*');return{...FM.get(x.slice(0,i)),q:+x.slice(i+1)}})})});
// Adds up a meal and works out what it contains
function mealOf(m){const s=k=>m.parts.reduce((t,x)=>t+(+x[k]||0)*x.q,0),t=new Set(m.parts.flatMap(x=>[...(x.t||'?')]));if(t.size>1)t.delete('v');return{...m,k:s('k'),p:s('p'),c:s('c'),f:s('f'),t:[...t].join('')}}
// What each way of eating includes. The old codes a and e still work.
const DIETS={veg:['Vegetarian','vd'],egg:['Vegetarian and eggs','vde'],chick:['Vegetarian, eggs and chicken','vdec'],pesc:['Vegetarian, eggs and fish','vdef'],cf:['Vegetarian, eggs, chicken and fish','vdecf'],a:['Everything','vdecfm'],v:['Vegan','v']};
const dietOf=p=>DIETS[p.diet]?p.diet:p.diet==='e'?'veg':'a';
const suits=(p,t)=>[...(t||'')].every(c=>c==='?'||DIETS[dietOf(p)][1].includes(c));
// Rough kinds, so a swap offers bread for bread and a main dish for a main dish. The first match wins.
const KINDS = [['drink', /coffee|chai|juice|\bcola|beer|wine|^milk|soy milk|buttermilk/i], ['treat', /cookie|ice cream|chocolate|chips|fries|samosa|popcorn|makhana|protein bar|whey|roasted chana|pancakes/i], ['meal', /momos|noodles|pasta in|burrito|pizza|hamburger|sandwich|caesar|chicken wrap|chicken salad|biryani|khichdi|masala dosa/i], ['bread', /toast|bread|bagel|roti|naan|paratha|tortilla|wrap|thepla|idli|dosa|chilla|pesarattu|uttapam/i], ['grain', /rice|quinoa|pasta|potato|poha|upma|pulao|oatmeal|flakes|granola/i], ['fruit', /banana|apple|orange|mango|berries|grapes/i], ['side', /broccoli|spinach|green salad|mixed vegetable|vegetable soup|sprouts$/i], ['fat', /olive oil|butter$|ghee|dressing|avocado|almond|peanut|cashew|chia|hummus/i], ['dairy', /yogurt|curd|raita|cottage|cheddar/i]];
const kindOf = n => /butter chicken/i.test(n) ? 'main' : (KINDS.find(k => k[1].test(n)) || ['main'])[0];
// Whole things come in halves, spoonable things in quarters
const step=x=>/momos/i.test(x.n)?1:/medium|large|slice|piece|egg|wrap|burrito|sandwich|burger|bowl|patty/i.test(x.s)?.5:.25;
const snap=(x,q)=>Math.max(step(x),Math.round(q/step(x))*step(x));
// Effort values (METs) are from the 2024 Compendium where it lists the activity. Sculpt and barre aren't listed, so they use similar ones.
const CLASSES=['Pilates','Sculpt','Strength class','Yoga','Barre'];
const METS={Pilates:2.8,Sculpt:3.8,'Strength class':3.5,Barre:2.8,'Walking, brisk':4.3,'Strength training':3.5,Running:9.8,Jogging:7,Cycling:6.8,'HIIT or circuits':8,Yoga:2.5,Swimming:5.8,Elliptical:5,Rowing:4.8,'Stair climbing':8,Hiking:6,Badminton:5.5,Cricket:4.8,Tennis:7.3,Basketball:6.5,Soccer:7,Dancing:5,Other:4};
const LB=0.45359237,num=v=>v===''||v==null||!isFinite(v)?null:+v,pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),addDay=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return iso(new Date(y,m-1,d+n))};
const vals=o=>Object.entries(o||{}).filter(([,v])=>v).map(([id,v])=>({id,...v})).sort((a,b)=>(a.at||0)-(b.at||0));
const eaten=day=>vals(day?.food).reduce((t,x)=>{for(const k of 'kpcf')t[k]+=(+x[k]||0)*(+x.q||0);return t},{k:0,p:0,c:0,f:0});
const wkcal=(type,min,kg)=>Math.round(Math.max(0,(METS[type]||4)-1)*(kg||70)*min/60);
// Age comes from the birthday, so it stays right every year. Older profiles have only a birth year.
function ageOf(p){const n=new Date();if(!p.bday)return p.born?n.getFullYear()-p.born:null;const [y,m,d]=p.bday.split('-').map(Number);return n.getFullYear()-y-((n.getMonth()+1)*100+n.getDate()<m*100+d?1:0)}
// Daily target. No numbers for under-18s, pregnancy or missing measurements.
function target(p,kg,day){
 const age=ageOf(p);
 if(age!=null&&age<18)return{none:'Under 18, so there is no calorie target. Growing children need advice from their doctor.'};
 if(p.preg)return{none:'No calorie target during pregnancy or breastfeeding. Needs change, so ask your clinician.'};
 if(!kg||!p.cm||!age)return{none:'Add height and weight to get a target.'};
 const bmr=10*kg+6.25*p.cm-5*age+(p.sex==='m'?5:-161),bmi=kg/(p.cm/100)**2,w=vals(day?.work).reduce((t,x)=>t+(+x.k||0),0),dev=num(day?.active);
 const move=dev!=null?bmr*.2+dev:bmr*((p.act||1.2)-1),burn=bmr+move+(dev!=null?0:w);let adj=+p.goal||0,why=dev!=null?'Movement uses the active calories from your watch or phone for this day.':w?'Includes '+Math.round(w)+' from workouts.':'Rises when you log a workout.';
 if(adj<0&&bmi<18.5){adj=0;why='Your weight is already below the healthy range for your height, so this keeps it steady. A doctor can help. '+why}
 // A fixed 500 is a mild cut for a big person and a harsh one for a small person, so it is capped at a fifth of what they burn.
 if(adj<0&&-adj>burn*.2){adj=-burn*.2;why='Your cut is limited to a fifth of what you burn, because you are smaller than the average that "500 less" is based on. '+why}
 // Never below resting needs plus the energy spent in workouts
 const rest=Math.max(p.sex==='m'?1500:1200,bmr),min=Math.min(burn,rest+(dev!=null?0:w));let k=burn+adj;if(k<min-1){k=min;why='Kept at what your body needs at rest'+(w&&dev==null?', plus your workout':'')+'. Eating less than that costs muscle and energy. '+why}
 if(k<rest&&adj<0)k=rest;
 const pr=1.6*Math.min(kg,(p.asian?25:27)*(p.cm/100)**2),f=k*.3/9;return{k:Math.round(k),burn:Math.round(burn),bmr:Math.round(bmr),move:Math.round(move),work:dev!=null?0:Math.round(w),cut:Math.round(k-burn),p:Math.round(pr),f:Math.round(f),c:Math.round(Math.max(0,k-pr*4-f*9)/4),why};
}
// Meals that suit the person and fit what is left. Their own saved meals come first and are never resized. "turn" shows the next set.
function ideasFor(p,t,ate,meal,had=0,mine=[],turn=0){
 const likes=(p.likes||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean),loved=m=>likes.some(s=>(m.n+' '+m.parts.map(x=>x.n).join(' ')).toLowerCase().includes(s));
 const code=meal[0],skip=(p.avoid||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean),fine=m=>m.m.includes(code)&&suits(p,m.t)&&!skip.some(s=>(m.n+' '+m.parts.map(x=>x.n).join(' ')).toLowerCase().includes(s));
 const own=mine.map(m=>({...mealOf(m),own:1})).filter(m=>m.m.includes(code)),day=Math.floor(Date.now()/864e5),pick=l=>{const n=Math.max(1,Math.ceil(l.length/6)),i=turn%n;return[...(turn?[]:own),...l.slice(i*6,i*6+6)]};
 let l=MEALS.filter(fine);if(!t.k)return{budget:null,list:pick(l.sort((a,b)=>loved(b)-loved(a)||(b.fav||0)-(a.fav||0))),more:l.length>6};
 const left=t.k-ate.k,b=Math.min(left,t.k*{B:.25,L:.3,D:.32,S:.12}[code]-had),want=Math.max(0,t.p-ate.p)/Math.max(left,1);
 if(b<120)return{budget:b,list:[...own,...l.sort((x,y)=>x.k-y.k).slice(0,3)],more:false};
 l=l.map(m=>{let s=/sandwich/i.test(m.n)?1:Math.max(.5,Math.min(1.75,b/m.k)),r;do{r=mealOf({...m,parts:m.parts.map(x=>({...x,q:snap(x,x.q*s)}))});s-=.1}while(s>.4&&r.k>left);return{...r,sc:s+.1}});
 const wob=m=>parseInt(hash(m.n+day),36)%100/250;// small daily shuffle, so the same meal isn't always first
 const score=m=>Math.abs(m.k-b)/b+Math.max(0,want-m.p/m.k)*9+Math.abs(m.sc-1)*.2+wob(m)*(m.fav?2:1)-(loved(m)?1.2:0)-(m.fav?.22:0);
 return{budget:b,list:pick(l.sort((x,y)=>score(x)-score(y))),more:l.length>6};
}
// CSV
function parseCSV(s){s=s.replace(/^\uFEFF/,'');const h=s.slice(0,s.search(/[\r\n]|$/)),D=['\t',';',','].sort((a,b)=>h.split(b).length-h.split(a).length)[0],R=[];let r=[],c='',q=false;
 for(let i=0;i<s.length;i++){const x=s[i];if(q){if(x==='"'){if(s[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===D){r.push(c.trim());c=''}else if(x==='\n'){r.push(c.trim());R.push(r);r=[];c=''}else if(x!=='\r')c+=x}
 r.push(c.trim());R.push(r);return R.filter(r=>r.some(Boolean))}
// Excel (.xlsx) is a zip of XML files. Returns one table per sheet.
async function parseXLSX(buf){const v=new DataView(buf),u=new Uint8Array(buf),dec=new TextDecoder;let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('zip');
 const at={};for(let i=0,p=v.getUint32(e+16,true);i<v.getUint16(e+10,true);i++){const n=v.getUint16(p+28,true);at[dec.decode(u.subarray(p+46,p+46+n))]={m:v.getUint16(p+10,true),z:v.getUint32(p+20,true),o:v.getUint32(p+42,true)};p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true)}
 const xml=async n=>{const f=at[n];if(!f)return null;const s=f.o+30+v.getUint16(f.o+26,true)+v.getUint16(f.o+28,true),d=u.subarray(s,s+f.z);return new DOMParser().parseFromString(f.m?await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():dec.decode(d),'text/xml')};
 const all=(x,t)=>[...x.getElementsByTagNameNS('*',t)],txt=x=>all(x,'t').map(t=>t.textContent).join(''),ss=await xml('xl/sharedStrings.xml'),S=ss?all(ss,'si').map(txt):[],out=[];
 for(const n of Object.keys(at).filter(n=>/^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort((a,b)=>parseInt(a.match(/\d+/)||0)-parseInt(b.match(/\d+/)||0))){const R=[];for(const r of all(await xml(n),'row')){const o=[];let i=0;for(const c of all(r,'c')){const L=(c.getAttribute('r')||'').match(/^[A-Z]+/);if(L)i=[...L[0]].reduce((a,x)=>a*26+x.charCodeAt(0)-64,0)-1;const t=c.getAttribute('t'),w=all(c,'v')[0]?.textContent??'';o[i++]=(t==='s'?S[+w]??'':t==='inlineStr'?txt(c):w).trim()}if(o.some(Boolean))R.push(Array.from(o,x=>x||''))}out.push(R)}return out}
// Any supported file to rows, starting at the header row.
async function readTable(f){const buf=await f.arrayBuffer(),b=new Uint8Array(buf);let T;if(b[0]===0x50&&b[1]===0x4b)T=await parseXLSX(buf);else if(b[0]===0xd0&&b[1]===0xcf)throw Error('old');else{const s=new TextDecoder(b[0]===0xff&&b[1]===0xfe?'utf-16le':'utf-8').decode(buf);T=/^\s*</.test(s)?[...new DOMParser().parseFromString(s,'text/html').querySelectorAll('table')].map(t=>[...t.rows].map(r=>[...r.cells].map(c=>c.textContent.trim()))):[parseCSV(s)]}
 for(const t of T)for(let i=0;i<Math.min(t.length,20);i++){const g=guess(t[i]);if(g.date>=0&&['weight','steps','active','min'].some(k=>g[k]>=0)){const n=Math.max(...t.slice(i).map(r=>r.length));return t.slice(i).map(r=>Array.from({length:n},(_,j)=>r[j]||''))}}return T.find(t=>t.length)||[]}
const COLS={date:['Date',/date|time|^day$|start/i,/zone|end|update|duration/i],name:['Person',/^(user|name|member|nick ?name|profile|person)/i,/id$/i],weight:['Weight',/weight|body ?mass(?! index)/i,/free|goal|target|ideal|standard|lean|control|unit/i],fat:['Body fat %',/body ?fat|fat ?(%|rate|percent|ratio)/i,/free|mass|visceral|subcut|weight/i],steps:['Steps',/steps?/i,/goal|cadence/i],active:['Active calories',/active.*(cal|energy)/i,/goal|total/i],type:['Workout type',/(exercise|workout|activity|sport).*(type|name)|^(exercise|workout|activity|sport)$/i,/^$/],min:['Workout minutes',/duration|minutes/i,/sleep/i],wk:['Workout calories',/^(total )?(calories|energy|kcal)|(exercise|workout).*(cal|energy)/i,/active|food|intake/i]};
// Every other scale measurement in the file is kept under its own name.
const SKIP=/date|time|zone|unit|remark|note|device|mac|serial|email|gender|sex|birth|height|name|user|member|^id$|^no\.?$|steps?|calories|workout|exercise|duration/i;
function measure(head,raw,unit){let u=/%/.test(head+raw)?'%':/kcal/i.test(head+raw)?'kcal':/\blbs?\b|pound/i.test(head+' '+raw.replace(/\d/g,' '))?'lb':/kg/i.test(head+raw)?'kg':(/mass|muscle weight|fat.?free/i.test(head)||(/muscle|fat/i.test(head)&&/arm|leg|trunk|torso/i.test(head)))&&!/rate|index|ratio|percent|level|standard/i.test(head)?unit:'';
 let n=head.replace(/[(\[（].*?[)\]）]/g,' ').replace(/[%_/:.~$]/g,' ').replace(/\b(kg|lbs?|kcal)\b/gi,' ').replace(/\s+/g,' ').trim().toLowerCase();if(!n||n.length>50)return null;n=n[0].toUpperCase()+n.slice(1);n=n.replace(/^Bmi$/,'BMI').replace(/^Bmr$/,'BMR');
 const v=/\d/.test(raw)?fig(raw):null;if(v==null)return/type|grade|level|shape|status/i.test(head)&&/[a-z]/i.test(raw)?[n,{v:raw.slice(0,30),u:''}]:null;return[n,{v:Math.round(v*(u==='lb'?LB:1)*100)/100,u:u==='lb'?'kg':u}]}
const TYPES={Rest:[],Pilates:['Core','Glutes'],Sculpt:['Core','Glutes','Legs','Shoulders'],'Strength class':['Legs','Glutes','Back','Chest','Shoulders'],Yoga:['Core'],Barre:['Legs','Glutes','Core'],Push:['Chest','Shoulders','Triceps'],Pull:['Back','Biceps'],Legs:['Legs','Glutes'],Upper:['Chest','Back','Shoulders','Biceps','Triceps'],Lower:['Legs','Glutes','Core'],'Full body':['Chest','Back','Shoulders','Legs','Glutes','Core'],'Chest and triceps':['Chest','Triceps'],'Back and biceps':['Back','Biceps'],'Shoulders and core':['Shoulders','Core'],Arms:['Biceps','Triceps'],Core:['Core'],Cardio:['Cardio']};
// Sunday first
const PRESETS={'Full body, 3 days':['Rest','Full body','Rest','Full body','Rest','Full body','Rest'],'Push, pull, legs, 3 days':['Rest','Push','Rest','Pull','Rest','Legs','Rest'],'Upper and lower, 4 days':['Rest','Upper','Lower','Rest','Upper','Lower','Rest'],'One area a day, 5 days':['Rest','Chest and triceps','Back and biceps','Legs','Shoulders and core','Arms','Rest'],'Push, pull, legs, 6 days':['Rest','Push','Pull','Legs','Push','Pull','Legs']};
const planOn=(p,d)=>p?.split?.[new Date(d+'T12:00').getDay()]||null;
const guess=h=>Object.fromEntries(Object.entries(COLS).map(([k,[,y,n]])=>[k,h.findIndex(x=>y.test(x)&&!n.test(x))]));
const fig=s=>{s=String(s??'').trim();if(/^-?\d{1,3}(,\d{3})+(\.\d+)?/.test(s))s=s.replace(/,/g,'');else s=s.replace(/(\d),(\d)/,'$1.$2');const m=s.match(/-?\d+(\.\d+)?/);return m?+m[0]:null};
const mins=s=>{const m=String(s||'').match(/^(\d+):(\d+)(?::(\d+))?$/);return m?(m[3]!=null?+m[1]*60+ +m[2]+m[3]/60:+m[1]+m[2]/60):fig(s)};
function when(s,dmy){s=String(s||'').trim();let m,y,mo,d;const t=(s.match(/(\d{1,2}):(\d{2})/)||[0,0,0]);let hh=+t[1]+(/pm/i.test(s)&&+t[1]<12?12:0)-(/\bam/i.test(s)&&+t[1]===12?12:0);
 if(/^[3-6]\d{4}(\.\d+)?$/.test(s)){const n=Math.round(+s*1440),x=new Date(Date.UTC(1899,11,30)+n*6e4);return{d:x.toISOString().slice(0,10),t:n%1440}} // Excel date number
 if(/^\d{10}(\d{3})?$/.test(s)){const x=new Date(s.length===10?s*1e3:+s);return{d:iso(x),t:x.getHours()*60+x.getMinutes()}}
 if(m=s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/)){[,y,mo,d]=m.map(Number);if(/T.*(Z|[+-]\d\d:?\d\d)$/.test(s)){const x=new Date(s);if(!isNaN(x))return{d:iso(x),t:x.getHours()*60+x.getMinutes()}}}
 else if(m=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/)){let a=+m[1],b=+m[2];y=+m[3]<100?2000+ +m[3]:+m[3];[mo,d]=dmy?[b,a]:[a,b]}
 else{const x=new Date(s);if(isNaN(x)||!/\d{4}/.test(s))return null;y=x.getFullYear();mo=x.getMonth()+1;d=x.getDate()}
 const x=new Date(y,mo-1,d);if(x.getMonth()!==mo-1||x.getDate()!==d||y<1990||x>new Date(Date.now()+864e5))return null;return{d:iso(x),t:hh*60+ +t[2]}}
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
function readRows(rows,map,o){ // -> {pid:{date:patch}}
 const h=rows[0],B=rows.slice(1),g=(r,k)=>map[k]>=0?r[map[k]]:'',out={},st={ok:0,bad:0,who:new Set};
 const dmy=o.order==='auto'?B.some(r=>/^(1[3-9]|2\d|3[01])[-/.]/.test(g(r,'date'))):o.order==='dmy',hw=h[map.weight]||'';
 const F=B.map(r=>fig(g(r,'fat'))),frac=F.some(x=>x>0)&&F.every(x=>x==null||x<=1);
 B.forEach((r,i)=>{const w=when(g(r,'date'),dmy);if(!w){st.bad++;return}let pid=o.pid;const nm=g(r,'name');if(nm){const p=o.people.find(p=>p.name.trim().toLowerCase()===nm.toLowerCase());if(!p){st.who.add(nm);return}pid=p.id}
  const D=((out[pid]??={})[w.d]??={d:w.d}),raw=g(r,'weight');let v=fig(raw),used=false;
  if(v>0){const u=o.unit!=='auto'?o.unit:/lb|pound/i.test(raw+hw)?'lb':/kg|kilo/i.test(raw+hw)?'kg':/lb|pound/i.test(r.join(' '))?'lb':/\bkg\b/i.test(r.join(' '))?'kg':(st.guess=true,o.fallback);v*=u==='lb'?LB:1;if(v>=5&&v<=400&&(D._t==null||w.t>=D._t)){D._t=w.t;D.kg=Math.round(v*100)/100;used=true;if(F[i]>0)D.fat=Math.round(F[i]*(frac?1000:10))/10;D.body={};h.forEach((x,j)=>{if(j===map.weight||j===map.fat||j===map.date||j===map.name||SKIP.test(x)||!r[j])return;const m=measure(x,r[j],u);if(m)D.body[m[0]]=m[1]})}}
  v=fig(g(r,'steps'));if(v>=0&&v!=null){D.steps=Math.round((D.steps||0)+v);used=true}
  v=fig(g(r,'active'));if(v>=0&&v!=null){D.active=Math.round((D.active||0)+v);used=true}
  const ty=g(r,'type'),mi=mins(g(r,'min'));if(ty&&mi>0&&mi<=1440){(D.work??={})['i'+hash(ty+g(r,'date'))]={n:ty.slice(0,60),m:Math.round(mi),k:Math.round(fig(g(r,'wk'))??wkcal(ty,mi,o.kg)),at:i,note:'Imported'};used=true}
  used?st.ok++:st.bad++});
 for(const p of Object.values(out))for(const [d,x] of Object.entries(p)){delete x._t;if(Object.keys(x).length<2)delete p[d]}
 return{out,...st,days:Object.values(out).reduce((t,p)=>t+Object.keys(p).length,0)}}

// ---------- Strength training ----------
const MUSCLES = ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs', 'Glutes', 'Core'];
// name | main muscle | also works
const EXERCISES = `Bench press|Chest|Triceps,Shoulders
Incline bench press|Chest|Shoulders,Triceps
Dumbbell bench press|Chest|Triceps,Shoulders
Incline dumbbell press|Chest|Shoulders,Triceps
Machine chest press|Chest|Triceps
Cable fly|Chest|
Pec deck|Chest|
Push-up|Chest|Triceps,Core
Dip|Chest|Triceps
Deadlift|Back|Glutes,Legs
Barbell row|Back|Biceps
Dumbbell row|Back|Biceps
Seated cable row|Back|Biceps
Lat pulldown|Back|Biceps
Pull-up|Back|Biceps
Chin-up|Back|Biceps
T-bar row|Back|Biceps
Back extension|Back|Glutes
Overhead press|Shoulders|Triceps
Dumbbell shoulder press|Shoulders|Triceps
Arnold press|Shoulders|Triceps
Lateral raise|Shoulders|
Rear delt fly|Shoulders|Back
Face pull|Shoulders|Back
Upright row|Shoulders|
Shrug|Back|Shoulders
Barbell curl|Biceps|
Dumbbell curl|Biceps|
Hammer curl|Biceps|
Preacher curl|Biceps|
Cable curl|Biceps|
Triceps pushdown|Triceps|
Overhead triceps extension|Triceps|
Skull crusher|Triceps|
Close-grip bench press|Triceps|Chest
Squat|Legs|Glutes,Core
Front squat|Legs|Glutes,Core
Goblet squat|Legs|Glutes
Leg press|Legs|Glutes
Hack squat|Legs|Glutes
Lunge|Legs|Glutes
Bulgarian split squat|Legs|Glutes
Step-up|Legs|Glutes
Leg extension|Legs|
Leg curl|Legs|
Calf raise|Legs|
Romanian deadlift|Glutes|Legs,Back
Hip thrust|Glutes|Legs
Glute bridge|Glutes|
Cable kickback|Glutes|
Hip abduction|Glutes|
Kettlebell swing|Glutes|Back,Core
Crunch|Core|
Cable crunch|Core|
Hanging leg raise|Core|
Russian twist|Core|
Ab wheel rollout|Core|
Sit-up|Core|
Bodyweight squat|Legs|Glutes
Reverse lunge|Legs|Glutes
Wall sit|Legs|
Single-leg glute bridge|Glutes|Core
Donkey kick|Glutes|
Dumbbell Romanian deadlift|Glutes|Legs,Back
Superman|Back|Glutes
Reverse snow angel|Back|Shoulders
Dumbbell pullover|Back|Chest
Incline push-up|Chest|Triceps
Dumbbell floor press|Chest|Triceps
Pike push-up|Shoulders|Triceps
Bench dip|Triceps|Chest
Triceps kickback|Triceps|
Plank|Core|
Side plank|Core|
Dead bug|Core|
Bird dog|Core|Back
Bicycle crunch|Core|`.split('\n').map(l => { const [n, m, s] = l.split('|'); return { n, m, s: s ? s.split(',') : [] }; });
const ROUTINES = {
  Push: ['Bench press', 'Overhead press', 'Incline dumbbell press', 'Lateral raise', 'Triceps pushdown'],
  Pull: ['Lat pulldown', 'Barbell row', 'Seated cable row', 'Face pull', 'Barbell curl'],
  Legs: ['Squat', 'Romanian deadlift', 'Leg press', 'Leg curl', 'Calf raise'],
  Upper: ['Bench press', 'Barbell row', 'Overhead press', 'Lat pulldown', 'Dumbbell curl', 'Triceps pushdown'],
  Lower: ['Squat', 'Romanian deadlift', 'Lunge', 'Leg extension', 'Calf raise', 'Cable crunch'],
  'Full body': ['Squat', 'Bench press', 'Seated cable row', 'Overhead press', 'Romanian deadlift', 'Crunch'],
  'Chest and triceps': ['Bench press', 'Incline dumbbell press', 'Cable fly', 'Triceps pushdown', 'Skull crusher'],
  'Back and biceps': ['Lat pulldown', 'Barbell row', 'Seated cable row', 'Barbell curl', 'Hammer curl'],
  'Shoulders and core': ['Overhead press', 'Lateral raise', 'Rear delt fly', 'Hanging leg raise', 'Cable crunch'],
  Arms: ['Barbell curl', 'Triceps pushdown', 'Hammer curl', 'Overhead triceps extension'],
  Core: ['Hanging leg raise', 'Cable crunch', 'Russian twist'],
};
// Estimated one-rep max (Epley). Less reliable above 12 reps, so those sets don't count.
const oneRep = (w, r) => !(w > 0) || !(r >= 1) || r > 12 ? 0 : r === 1 ? w : w * (1 + r / 30);
// Two apps often record the same workout. When recordings overlap by half or more, or repeat one that was logged by hand, only one is kept.
const kindW = w => /walk/i.test(w.z || w.n) ? 'walk' : /run|jog/i.test(w.z || w.n) ? 'run' : w.z || w.n, timed = w => /^h/.test(w.id) || (w.ex && w.s);
function dupesOf(D) {
  const L = vals(D?.work), out = {}, worth = w => (w.ex ? 8 : 0) + (w.eff ? 4 : 0) + (w.n !== 'Workout' ? 2 : 0) + Math.min(1, w.m / 600), from = w => w.ex && w.s ? w.s : w.at, T = L.filter(timed).sort((a, b) => worth(b) - worth(a)), kept = [];
  for (const w of T) { const k = kept.find(q => { const o = Math.min(from(w) + w.m * 6e4, from(q) + q.m * 6e4) - Math.max(from(w), from(q)); return o > 0 && o >= Math.min(w.m, q.m) * 3e4; }); if (k) out[w.id] = k.id; else kept.push(w); }
  // Watches rarely know a class by name, so a recording of about the same length with a general or unknown name is that class.
  const free = kept.filter(w => !w.ex), vague = w => !(w.z && w.eff) && (/^(Workout|Strength training|HIIT or circuits|Dancing|Other)$/.test(w.n) || !METS[w.n] || CLASSES.includes(w.n)), near = (w, t) => Math.abs(w.m - t.m) <= Math.max(10, t.m * .5);
  for (const fits of [(w, t) => kindW(w) === kindW(t), (w, t) => (isClass(t) || isStrength(t)) && vague(w)]) for (const t of L.filter(w => !timed(w) && !Object.values(out).includes(w.id))) { const w = free.filter(w => fits(w, t) && near(w, t)).sort((a, b) => Math.abs(a.m - t.m) - Math.abs(b.m - t.m))[0]; if (w) { out[w.id] = t.id; free.splice(free.indexOf(w), 1); } }
  return out;
}
const workOf = D => { const x = D?.work && dupesOf(D); return vals(D?.work).filter(w => !x[w.id]); };
const sessionsOf = days => Object.keys(days).sort().flatMap(d => workOf(days[d]).map(w => ({ d, ...w })));
// Active minutes the way the guidelines count them: a moderate minute is one, a minute of hard cardio is two, an easy one is none.
// Strength and studio classes have pauses and their own weekly target, so they count once however hard they feel.
function activeOf(D) {
  const dup = D?.work ? dupesOf(D) : {}, rows = vals(D?.work).map(w => {
    const met = METS[w.z] || METS[w.n] || 4, long = /^h/.test(w.id) && w.m > 240 && !/hik|cycl/i.test(w.n || ''), x = dup[w.id] || long || w.eff === 1 ? 0 : !w.ex?.length && !isClass(w) && !isStrength(w) && w.n !== 'Workout' && (w.eff >= 4 || (met >= 6 && w.eff !== 2)) ? 2 : 1;
    return { w, x, min: Math.round(w.m) * x, why: dup[w.id] ? 'same workout recorded twice' : long ? 'over 4 hours, probably left running' : x === 0 ? 'easy, so it doesn’t count' : x === 2 ? 'hard cardio, counts double' : '' };
  }), walked = rows.filter(r => r.x && !/^h/.test(r.w.id) && /walk|run/.test(kindW(r.w))).reduce((a, r) => a + r.w.m, 0), brisk = Math.max(0, Math.round((D?.brisk || 0) - walked));
  return { rows, brisk, min: rows.reduce((a, r) => a + r.min, 0) + brisk };
}
const activeBetween = (days, a, b) => Object.keys(days).filter(d => d >= a && d <= b).reduce((t, d) => t + activeOf(days[d]).min, 0);
// Today isn't over, so it stays out of the average
function stepsAvg(days, now, n = 7) { const s = Array.from({ length: n }, (_, i) => days[addDay(now, -1 - i)]?.steps).filter(x => x != null); return s.length > 2 ? s.reduce((a, b) => a + b, 0) / s.length : null; }
function exerciseInfo(name, own = []) { return [...EXERCISES, ...own].find(x => x.n.toLowerCase() === String(name).toLowerCase()) || { n: name, m: null, s: [] }; }
function lastSets(list, name) { for (let i = list.length - 1; i >= 0; i--) { const e = (list[i].ex || []).find(x => x.n === name); if (e && e.s.length) return { d: list[i].d, s: e.s }; } return null; }
function bestOf(list, name) {
  const b = { one: 0, w: 0, set: null, d: null };
  for (const x of list) for (const e of x.ex || []) if (e.n === name) for (const s of e.s) { const o = oneRep(s.w, s.r); if (o > b.one) Object.assign(b, { one: o, set: s, d: x.d }); b.w = Math.max(b.w, s.w || 0); }
  return b;
}
const volume = ex => (ex || []).reduce((t, e) => t + e.s.reduce((a, s) => a + (s.w || 0) * (s.r || 0), 0), 0);
// Sets per muscle. The main muscle gets a full set, helpers get half. Workouts logged without sets count as sessions.
function muscleLoad(list, own) {
  const o = Object.fromEntries(MUSCLES.map(m => [m, { sets: 0, days: new Set(), last: null }]));
  const hit = (m, n, d) => { if (!o[m]) return; o[m].sets += n; o[m].days.add(d); if (!o[m].last || d > o[m].last) o[m].last = d; };
  for (const x of list) {
    if (x.ex?.length) for (const e of x.ex) { const i = exerciseInfo(e.n, own); if (i.m) hit(i.m, e.s.length, x.d); i.s.forEach(m => hit(m, e.s.length / 2, x.d)); }
    else (x.f || TYPES[x.z] || TYPES[x.n] || []).forEach(m => hit(m, 0, x.d));
  }
  return o;
}
// Pilates, yoga and barre are tracked, but only loaded work counts as strength training.
const isStrength = w => !!w.ex?.length || (!!w.z && !['Cardio', 'Rest', 'Pilates', 'Yoga', 'Barre'].includes(w.z)) || (!w.z && /strength|sculpt|weight ?lift/i.test(w.n || ''));
// Phones record short walks as sessions, and those shouldn't fill a workout goal.
const countsAs = w => (w.m >= 10 || (w.lib && w.z && w.m >= 5)) && !(/^walk/i.test(w.n || '') && w.m < 30);
const isClass = w => CLASSES.includes(w.z || w.n);
// Monday of the week a day is in
const monday = d => addDay(d, -((new Date(d + 'T12:00').getDay() + 6) % 7));
// Weeks in a row that met the goal. The current week counts once it is met, and doesn't break the run before that.
function weekRun(list, goal, now) { const c = {}; for (const w of list) if (countsAs(w)) (c[monday(w.d)] ??= new Set()).add(w.d + w.id); let n = 0, k = monday(now); if ((c[k]?.size || 0) >= goal) n++; for (k = addDay(k, -7); (c[k]?.size || 0) >= goal; k = addDay(k, -7)) n++; return { now: c[monday(now)]?.size || 0, run: n }; }
const tally = list => { const c = {}; list.forEach(w => c[w.z || w.n] = (c[w.z || w.n] || 0) + 1); return Object.entries(c).sort((a, b) => b[1] - a[1]); };

// ---------- Body composition ----------
const METRIC_ORDER = ['Weight', 'Body fat', 'Muscle mass', 'Skeletal muscle', 'Fat-free mass', 'Fat mass', 'Waist', 'Hips', 'Thigh', 'Upper arm', 'BMI', 'Lean mass for height', 'Waist to height', 'Body water', 'Body water mass', 'Protein', 'Bone mass', 'Visceral fat', 'Subcutaneous fat', 'BMR', 'Metabolic age', ...['muscle', 'fat'].flatMap(t => ['Left arm', 'Right arm', 'Arms', 'Trunk', 'Left leg', 'Right leg', 'Legs'].map(k => k + ' ' + t))];
const METRIC_INFO = {
  Weight: 'Everything together. It can move by a few pounds in a day from water and food alone.',
  'Body fat': 'The share of your weight that is fat.',
  'Muscle mass': 'All muscle, including organs, as estimated by the scale.',
  'Skeletal muscle': 'The muscle you move with, and the kind that training builds.',
  'Fat-free mass': 'Everything except fat: muscle, bone, water and organs.',
  'Fat mass': 'The weight of your fat: body fat % times weight.',
  Waist: 'Measured with a tape halfway between your lowest rib and hip bone, after breathing out. It often shows change that weight hides.',
  Hips: 'Measured with a tape around the widest part.',
  Thigh: 'Measured with a tape around the widest part. Use the same leg each time.',
  'Upper arm': 'Measured with a tape halfway up, arm relaxed. Use the same arm each time.',
  'Lean mass for height': 'Fat-free mass divided by height squared. It is a fair way to compare muscle between short and tall people.',
  'Waist to height': 'Your waist divided by your height. Keeping it under half your height is a simple health check at any size.',
  BMI: 'Weight relative to height. It cannot tell muscle from fat.',
  'Body water': 'The share of your weight that is water. It shifts with drinking, salt and exercise.',
  'Body water mass': 'The weight of the water in your body.',
  Protein: 'The share of your weight that is protein, mostly in muscle.',
  'Bone mass': 'Estimated bone mineral weight. It changes very slowly.',
  'Visceral fat': "A rating of the fat around your organs, on the scale maker's own scale.",
  'Subcutaneous fat': 'Fat just under the skin.',
  BMR: 'Calories your body uses at complete rest.',
  'Trunk muscle': 'Muscle in your chest, back and middle. If your scale leaves it out, this is total muscle minus arms and legs.',
  'Trunk fat': 'Fat on your chest, back and middle. If your scale leaves it out, this is total fat minus arms and legs.',
  'Metabolic age': 'The age whose average BMR matches yours, by the scale maker’s formula.',
};
const ALIAS = [[/^(fat ?-?free (body )?(weight|mass)|lean (body )?mass|lean body weight)$/i, 'Fat-free mass'], [/^skeletal muscle( mass| rate| percentage)?$/i, 'Skeletal muscle'], [/^muscle( mass| weight)?$/i, 'Muscle mass'], [/^(body )?water( rate| percentage)?$/i, 'Body water'], [/^visceral fat( grade| index| level| rating)?$/i, 'Visceral fat'], [/^subcutaneous fat( rate| percentage)?$/i, 'Subcutaneous fat'], [/^bone( mass| weight)?$/i, 'Bone mass'], [/^protein( rate| percentage| mass)?$/i, 'Protein'], [/^(bmr|basal metabolic rate|basal metabolism)$/i, 'BMR'], [/^(metabolic|body|physical) age$/i, 'Metabolic age'], [/^(fat mass|body fat mass|fat weight)$/i, 'Fat mass'], [/^bmi$/i, 'BMI']];
const canon = n => (ALIAS.find(([r]) => r.test(n)) || [0, n])[1];
// Every measurement for one day, named consistently, with the simple ones worked out when the scale didn't send them.
function metricsOf(p, D) {
  const o = {}; if (!D) return o;
  if (D.kg) o.Weight = { v: +D.kg, u: 'kg' };
  if (D.fat) o['Body fat'] = { v: +D.fat, u: '%' };
  for (const [k, x] of Object.entries(D.body || {})) if (x) { const n = partName(k) || canon(k); if (!o[n]) o[n] = { v: x.v, u: n === 'BMI' ? 'bmi' : x.u || '' }; }
  if (D.kg && D.fat) { o['Fat mass'] ??= { v: D.kg * D.fat / 100, u: 'kg', calc: 1 }; o['Fat-free mass'] ??= { v: D.kg * (1 - D.fat / 100), u: 'kg', calc: 1 }; }
  fillParts(o);
  if (p?.cm && D.kg && D.fat) o['Lean mass for height'] = { v: D.kg * (1 - D.fat / 100) / (p.cm / 100) ** 2, u: 'idx', calc: 1 };
  if (p?.cm && D.body?.Waist) o['Waist to height'] = { v: D.body.Waist.v / p.cm, u: 'r', calc: 1 };
  if (D.kg && p?.cm) o.BMI ??= { v: D.kg / (p.cm / 100) ** 2, u: 'bmi', calc: 1 };
  return o;
}
// Which body part and tissue a scale's column is about, whatever it calls it
function partOf(n) {
  const t = /muscle|lean/i.test(n) ? 'muscle' : /fat/i.test(n) && !/free/i.test(n) ? 'fat' : null; if (!t) return null;
  const side = /\b(left|l)\b/i.test(n) ? 'left' : /\b(right|r)\b/i.test(n) ? 'right' : '', arm = /\barms?\b|upper (limb|extrem)|\bhands?\b/i.test(n), leg = /\blegs?\b|lower (limb|extrem)|\b(foot|feet|thighs?)\b/i.test(n);
  if (arm) return { t, k: side + 'arm' }; if (leg) return { t, k: side + 'leg' };
  return /trunk|torso|truck|trunc|abdom|midsection|\bcore\b|\btrun|chest and|upper body|body trunk|\bwaist\b/i.test(n) ? { t, k: 'trunk' } : null;
}
const PARTS = { leftarm: 'Left arm', rightarm: 'Right arm', arm: 'Arms', trunk: 'Trunk', leftleg: 'Left leg', rightleg: 'Right leg', leg: 'Legs' };
const partName = n => { const q = partOf(n); return q ? PARTS[q.k] + ' ' + q.t : null; };
// Gives the parts a unit when the file had none, and works out the trunk when the scale left it out
function fillParts(o) {
  for (const t of ['muscle', 'fat']) {
    const K = ['leftarm', 'rightarm', 'leftleg', 'rightleg', 'arm', 'leg'].map(k => PARTS[k] + ' ' + t).filter(k => typeof o[k]?.v === 'number'), T = 'Trunk ' + t; if (!K.length) continue;
    const kg = k => o[k]?.u === 'kg' ? o[k].v : null, tot = t === 'fat' ? kg('Fat mass') : kg('Muscle mass') ?? (kg('Fat-free mass') ? kg('Fat-free mass') * .95 : kg('Skeletal muscle')), all = K.length === 4 || (K.length === 2 && K[0].startsWith('Arms')), sum = K.reduce((a, k) => a + o[k].v, 0); if (!tot) continue;
    // Limbs hold roughly a third to two thirds of the total, which tells pounds from kilograms
    if (all && K.every(k => !o[k].u)) { const f = [1, LB].find(f => sum * f / tot > .27 && sum * f / tot < .72); if (f) for (const k of [...K, T]) if (o[k]) o[k] = { ...o[k], v: o[k].v * f, u: 'kg' }; }
    if (!o[T] && all && K.every(k => o[k].u === 'kg')) { const v = tot - K.reduce((a, k) => a + o[k].v, 0); if (v / tot > .2 && v / tot < .75) o[T] = { v, u: 'kg', calc: 1, est: 1 }; }
  }
}
// Muscle or fat by body part, as series
function partsOf(S, t) { const o = {}; for (const k in PARTS) { const n = PARTS[k] + ' ' + t, a = S[n]?.filter(x => typeof x.v === 'number'); if (a?.length) o[k] = { n, a, u: a.at(-1).u, est: a.at(-1).est }; } return o; }
const measured = D => !!(D && (D.kg || D.fat || Object.values(D.body || {}).some(Boolean)));
function metricSeries(p, days) {
  const s = {};
  for (const d of Object.keys(days).sort()) if (measured(days[d])) for (const [k, x] of Object.entries(metricsOf(p, days[d]))) (s[k] ??= []).push(x.est ? { d, v: x.v, u: x.u, est: 1 } : { d, v: x.v, u: x.u });
  for (const k in s) { const u = s[k].at(-1).u; s[k] = s[k].filter(x => x.u === u); }
  return s;
}
const metricSort = k => { const i = METRIC_ORDER.indexOf(k); return i < 0 ? 99 : i; };
const dayGap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
// Change between the average of the first few and last few readings, which hides day-to-day water swings.
function shift(a) {
  const x = a.filter(q => typeof q.v === 'number'); if (x.length < 2) return null;
  const q = Math.max(1, Math.min(3, Math.floor(x.length / 2))), avg = l => l.reduce((t, y) => t + y.v, 0) / l.length, from = avg(x.slice(0, q)), to = avg(x.slice(-q));
  return { from, to, by: to - from, pct: (to / from - 1) * 100, days: dayGap(x[0].d, x.at(-1).d), n: x.length };
}
// ---------- Personal ranges and goals ----------
// Body fat: Gallagher et al. 2000, by sex and age. BMI: WHO, with the lower cut-offs NICE uses for Asian and some other backgrounds.
// Lean mass for height: Kyle et al. 2003. Waist to height: NICE NG246. Adults only, and not during pregnancy.
function fatRange(p) { const a = Math.max(20, ageOf(p) || 30), i = a < 40 ? 0 : a < 60 ? 1 : 2; return p.sex === 'm' ? [[8, 20, 25], [11, 22, 28], [13, 25, 30]][i] : [[21, 33, 39], [23, 34, 40], [24, 36, 42]][i]; }
const adultOk = p => { const a = ageOf(p); return !p.preg && a != null && a >= 18; };
// Bands for a measurement: where each starts, its name, and its tone (0 good, 1 watch, 2 act)
function bandsOf(p, k) {
  if (!adultOk(p)) return null; const [lo, hi, vhi] = fatRange(p), b = p.asian ? [18.5, 23, 27.5] : [18.5, 25, 30], f = p.sex === 'm' ? [16.7, 19.8] : [14.6, 16.8];
  if (k === 'Body fat') return { min: Math.max(0, lo - 9), max: vhi + 9, cut: [lo, hi, vhi], names: ['Below healthy', 'Healthy', 'Above healthy', 'Well above'], tone: [1, 0, 1, 2], u: '%' };
  if (k === 'BMI') return { min: 15, max: b[2] + 6, cut: b, names: ['Underweight', 'Healthy', 'Overweight', 'Obesity range'], tone: [2, 0, 1, 2], u: 'bmi' };
  if (k === 'Lean mass for height') return { min: f[0] - 3, max: f[1] + 4, cut: f, names: ['Low', 'Typical', 'Above typical'], tone: [1, 0, 0], u: 'idx' };
  if (k === 'Waist to height') return { min: .35, max: .68, cut: [.4, .5, .6], names: ['Low', 'Healthy', 'Raised', 'High'], tone: [1, 0, 1, 2], u: 'r' };
  return null;
}
const bandAt = (b, v) => b.cut.filter(c => v >= c).length;
function rangeOf(p, k, v) { const b = typeof v === 'number' && bandsOf(p, k); return b ? b.names[bandAt(b, v)] : null; }
// The latest value of everything, even when it was measured on different days
function latestOf(p, days) { const s = metricSeries(p, days), o = {}; for (const k in s) o[k] = s[k].at(-1); return o; }
// The middle of the healthy band for a measurement
function middle(p, k) { const b = bandsOf(p, k), i = b?.tone.indexOf(0); return b ? (b.cut[i - 1] + b.cut[i]) / 2 : null; }
// Four goals to choose from. Body fat comes from the healthy range for the person's sex and age (Gallagher 2000);
// athletic sits at the lean edge, where ACE's "athletes" and "fitness" groups meet, with more muscle than is typical (Kyle 2003).
const LEVELS = { top: ['Top of healthy', 'The smallest change that puts you inside the healthy range.'], mid: ['Middle of healthy', 'Room on both sides, so normal ups and downs don’t matter.'], low: ['Lean end of healthy', 'Lighter and leaner, still inside the healthy range.'], ath: ['Athletic', 'Lean with more muscle than most. Takes the most training, and patience.'] };
function levelFat(p, l) { const [lo, hi] = fatRange(p), m = p.sex === 'm'; return l === 'top' ? hi - 1 : l === 'low' ? lo + (m ? 4 : 1) : l === 'ath' ? lo + (m ? (lo < 10 ? 4 : 2) : 0) : (lo + hi) / 2; }
// A goal is reached by losing fat while keeping or adding muscle, never by losing muscle.
function suggest(p, days, level = p.gl || 'mid') {
  const L = latestOf(p, days), kg = L.Weight?.v, bf = L['Body fat']?.v, h2 = (p.cm / 100) ** 2, l = LEVELS[level] ? level : 'mid', m = p.sex === 'm';
  if (!adultOk(p)) return { kind: 'none', level: l, head: p.preg ? 'No body goals during pregnancy or breastfeeding' : 'No body goals under 18', text: p.preg ? 'Your care team can tell you what is right for you now.' : 'Growing bodies need food and movement, not weight targets.' };
  if (!kg || !p.cm) return { kind: 'need', level: l, head: 'Add your weight and height first', text: 'Then FitSphere can work out a goal that fits your height, age and sex.' };
  const top = p.asian ? 22.9 : 24.9, wt = [18.5 * h2, top * h2], [lo, hi] = fatRange(p), bmi = kg / h2, mW = middle(p, 'BMI') * h2, t = levelFat(p, l), who = m ? 'men' : 'women', lean = bf ? kg * (1 - bf / 100) : null, r = { level: l, wt, bf: [lo, hi], who, bmi, kg, now: bf || null };
  const out = (kind, head, text, gw, gf, goal) => { const fat = bf && gf ? gw * gf / 100 - kg * bf / 100 : null, mus = bf && gf ? gw * (1 - gf / 100) - lean : null, by = gw - kg, wk = Math.abs(by) > .5 ? Math.ceil(Math.abs(by) / (by < 0 ? kg * .005 : .2)) : 0, step = by < -.05 * kg - 1 ? kg * .95 : null; return { ...r, kind, head, text, gw, gf, goal, fat, mus: Math.abs(mus || 0) < .15 ? 0 : mus, by, weeks: Math.max(wk, mus > .15 ? Math.ceil(mus / .12) : 0), step }; };
  const care = !m && (l === 'low' || l === 'ath') ? ' If your periods become irregular or stop, ease off and see a doctor.' : '';
  if (bmi < 18.5) return out('gain', 'Gain a little, slowly', 'Your weight is below the healthy range for your height, so every goal starts here. Build up with enough food and strength training. If you didn’t mean to lose weight, see a doctor.', Math.min(mW, 19.5 * h2), null, 250);
  if (bf && bf < lo - (l === 'ath' ? 2 : 0)) return out('hold', 'No cutting: get back into the green', `Your body fat is below the healthy range for ${who} your age.` + (m ? '' : ' If your periods become irregular or stop, see a doctor. It can be a sign of eating too little for your training.'), Math.max(kg, lean / (1 - (lo + 1) / 100)), lo + 1, 250);
  if (!bf) { const w = { top: (top - .5) * h2, mid: mW, low: 19.5 * h2, ath: mW * .97 }[l]; if (kg > w * 1.03) return out('lose', LEVELS[l][0], 'This uses weight alone. Add your body fat to get a goal that protects your muscle.', w, null, -250); return out('keep', 'Your weight already fits', 'Add your body fat to get a goal for fat and muscle too.', kg, null, 0); }
  const leanT = l === 'ath' ? Math.max(lean + (lean / h2 < (m ? 23 : 19) ? (m ? 1.5 : 1) : 0), Math.min((m ? 20.5 : 17.2) * h2, lean + (m ? 5 : 3))) : lean;
  if (bf <= t + 1 && leanT - lean < .5) return out('keep', 'You’re already there', l === 'top' || l === 'mid' ? 'Your body fat is at or better than this goal. Hold it and put your effort into getting stronger, or pick a leaner goal.' : 'Lower isn’t healthier from here. Hold this and keep getting stronger.' + care, kg, bf, 0);
  // Keeping this much muscle at the goal's body fat gives the weight. If that is too light for the height, add muscle instead.
  const w = leanT / (1 - Math.min(t, bf) / 100), gf = Math.min(t, bf), floor = { top: 0, mid: mW * .97, low: 19.5 * h2, ath: 19.5 * h2 }[l], gw = l === 'ath' ? Math.max(w, floor) : Math.min(kg, Math.max(w, Math.min(kg, floor)));
  if (gw - kg > 1) return out('build', 'Build muscle first', 'You’re lean enough already. This goal is about adding muscle, with a little more food and steady strength training.' + care, gw, gf, 250);
  if (Math.abs(gw - kg) <= 1) return out('recomp', 'Same weight, more muscle', 'Your weight is right for this goal. Getting there means swapping some fat for muscle, not getting lighter.' + care, kg, gf, 0);
  return out('lose', { top: 'Into the healthy range', mid: 'To the middle of the green', low: 'To the lean end', ath: 'Leaner and stronger' }[l], (l === 'ath' ? 'Lose fat slowly while you add muscle. Both at once works best with regular strength training and enough protein.' : 'What you lose should be fat, not muscle. That is why it goes slowly.') + care, gw, gf, -250);
}
// Where each measurement is heading: the goal the person set, or the suggested one
// People without a body scan get the simple view, unless they choose otherwise. Nobody in it is given a weight goal they didn't ask for.
const hasScan = days => Object.values(days).some(x => x.fat || (x.body && Object.entries(x.body).some(([k, v]) => v && /fat|muscle/i.test(k))));
const liteOf = (p, days) => p.look ? p.look === 'simple' : !hasScan(days);
const wantsLess = (p, days) => { if (!adultOk(p)) return false; if (!liteOf(p, days)) return suggest(p, days).kind === 'lose'; const kg = latestOf(p, days).Weight?.v; return p.gw ? kg > p.gw + 1 : p.why === 'lose'; };
// The healthy weight range for someone's height, in kg
const healthyKg = p => adultOk(p) && p.cm ? [18.5, p.asian ? 22.9 : 24.9].map(b => b * (p.cm / 100) ** 2) : null;
// What the last three months of weigh-ins say, without judging day-to-day noise
function weightStory(p, days) {
  const K = Object.keys(days).filter(d => days[d].kg).sort(), l = K.at(-1); if (!l) return null; const now = K.filter(d => dayGap(d, l) <= 14).slice(-3), early = K.filter(d => dayGap(d, l) <= 92 && dayGap(d, l) >= 14), avg = a => a.reduce((t, d) => t + days[d].kg, 0) / a.length;
  const f = early[0], a = avg(now), o = { d: l, kg: days[l].kg, n: K.length, since: dayGap(l, iso(new Date())), range: healthyKg(p) }; if (!f) return o; const b = avg(early.filter(d => dayGap(f, d) <= 7)), by = a - b, calm = Math.max(.9, b * .012); return { ...o, from: f, by, way: Math.abs(by) < calm ? 0 : Math.sign(by), perWeek: by / dayGap(f, l) * 7 };
}
function targetsOf(p, days, L = latestOf(p, days)) {
  if (!p.gw && (liteOf(p, days) || !hasScan(days))) return {};
  const g = suggest(p, days), o = {}; if (!g.gw || !L.Weight) return o; const h2 = (p.cm / 100) ** 2, gw = p.gw || g.gw, gf = p.gf || g.gf, bf = L['Body fat']?.v, lean = bf ? L.Weight.v * (1 - bf / 100) : null, set = (k, v, e) => { if (v != null && L[k] && typeof L[k].v === 'number') o[k] = { v, e }; };
  set('Weight', gw, .5); set('BMI', gw / h2, .2); if (gf && bf) { set('Body fat', gf, .5); set('Fat mass', gw * gf / 100, .4); const l = Math.max(lean, gw * (1 - gf / 100)), up = l / lean; set('Fat-free mass', l, .3); set('Lean mass for height', l / h2, .12); if (L['Muscle mass']?.u === 'kg') set('Muscle mass', L['Muscle mass'].v * up, .3); }
  const mr = middle(p, 'Waist to height'); if (mr && L['Waist to height']) { const v = Math.min(L['Waist to height'].v, mr); set('Waist to height', v, .005); set('Waist', v * p.cm, .8); } return o;
}
// Compares a change with the goal: 1 toward it, -1 away from it, 0 steady, null when there is no goal for it
const UP = /^(Muscle mass|Skeletal muscle|Fat-free mass|Lean mass for height)$|muscle/i;
function heading(T, k, from, to) {
  // Muscle is judged by its own change, so losing it never looks like progress
  if (UP.test(k)) return Math.abs(to - from) < Math.abs(from) * .01 ? 0 : to > from ? 1 : -1;
  const t = T[k]; if (!t) return null; if (Math.abs(to - t.v) <= t.e) return 1;
  const a = Math.abs(from - t.v), b = Math.abs(to - t.v); return Math.abs(a - b) < t.e * .3 ? 0 : b < a ? 1 : -1;
}
// What to do, from published guidance, adjusted to the person. Grouped: [group, title, number, progress 0-1 or null, detail]
function weeklyPlan(p, days, list, kind, n) {
  const now = iso(new Date()), L = latestOf(p, days), kg = L.Weight?.v, t = target(p, kg, null), d = dietOf(p), veg = !/[cfm]/.test(DIETS[d][1]), m = p.sex === 'm', age = ageOf(p), W = list.filter(w => w.d >= monday(now)), st = W.filter(isStrength).length, mn = activeBetween(days, monday(now), now), mg = minuteGoal(p, days, now), av = stepsAvg(days, now), need = weekFor(p, kind, n || p.wk || 3).strength, o = [], studio = !/[gh]/.test(p.mode);
  o.push(['Train', 'Strength', `${Math.min(st, need)} of ${need} this week`, st / need, 'Hitting every big muscle twice a week matters more than the exact program. ' + (studio ? 'Strength and Sculpt classes count. ' : '') + (m ? '' : 'Women gain muscle from it at about the same relative rate as men, and it won’t make you bulky by accident.')]);
  o.push(['Train', 'How much', 'About 10 sets a muscle', null, `For growth, aim for roughly 10 hard sets for each muscle across the week. ${studio ? 'A Strength class gives most muscles 3 to 5.' : 'Three sets of three exercises gets you there.'} To get stronger, lift heavier for fewer reps.`]);
  o.push(['Train', 'How hard', '8 to 12 reps, 2 left in the tank', null, 'The last reps should slow down without your form breaking. You don’t need to go to failure. When 12 reps feel easy, go up one weight.']);
  o.push(['Train', 'Core', '2 short blocks a week', null, studio ? 'Pilates covers this. It supports heavier lifting rather than replacing it.' : 'Planks and dead bugs, 3 sets each, after lifting.']);
  if (t.k) { o.push(['Eat', 'Protein', `${t.p} g a day`, null, `About ${Math.round(t.p / 4)} g at each of 3 meals and a snack. More than 1.6 g per kg adds no further muscle for most people.`]);
    o.push(['Eat', 'Calories', `${t.k.toLocaleString()} a day`, null, kind === 'lose' ? `About ${Math.abs(t.cut)} under what you burn, so you lose fat slowly and keep muscle. Workouts add to it.` : kind === 'build' || kind === 'gain' || kind === 'hold' ? 'A little above what you burn, so there is material to build with.' : 'About what you burn. Muscle can grow here while fat comes down, if you train and eat enough protein.']); }
  o.push(['Eat', 'Plate', 'Half vegetables, quarter protein', null, 'The last quarter is rice, roti, pasta or potato. It works for home food and restaurants, without weighing anything.']);
  if (!m && age >= 19 && age <= 50) o.push(['Eat', 'Iron', veg ? 'Needs extra attention' : '18 mg a day', null, (veg ? 'Women your age need 18 mg a day, and up to 1.8 times that without meat. ' : 'Women your age need more than twice what men do. ') + 'Eat lentils, beans, tofu or greens with something high in vitamin C, such as lemon, tomato or orange. Take a supplement only if a blood test says so.']);
  if (d === 'v' || d === 'veg') o.push(['Eat', 'Vitamin B12', '2.4 mcg a day', null, d === 'v' ? 'Plants don’t reliably provide it. Use fortified foods or a supplement.' : 'Milk, curd and paneer provide some. Ask for it in your next blood test.']);
  o.push(['Move', 'Active minutes', `${mn} of ${mg} this week`, Math.min(1, mn / mg), `Classes, cardio and brisk walks count, and hard cardio counts double. That is about ${Math.round(mg / 5)} minutes on 5 days. 150 a week is the minimum for health, and up to 300 brings more.`]);
  { const g = stepGoal(p, av); o.push(['Move', 'Steps', `${g.toLocaleString()} a day`, av != null ? Math.min(1, av / g) : null, `${av != null ? `You average ${Math.round(av).toLocaleString()}. ` : ''}Around 7,000 a day brings most of the health benefit, and more is a bonus. A 10-minute walk after a meal adds about 1,000.`]); }
  o.push(['Recover', 'Sleep', '7 hours or more', null, 'Muscle repairs while you rest, and short nights make you hungrier.']);
  o.push(['Recover', 'Rest days', '1 or 2 a week', null, 'Leave a day before you train the same muscle hard again. Walking and yoga are fine.']);
  o.push(['Recover', 'Weigh-ins', 'Once a week is enough', null, 'Same time of day, before eating or exercise. Look at the 4-week change, not yesterday’s.']); return o;
}
// Weekly active minutes to aim for. 150 is the guideline minimum and 300 the top of its range. Losing fat takes about 250 (ACSM 2009).
// Someone who already does more than that gets a goal a little above their usual week.
function minuteGoal(p, days, now) {
  if (p.mng) return p.mng; const age = ageOf(p); if (age != null && age < 18) return 420; if (p.preg) return 150;
  const m = monday(now), W = [1, 2, 3, 4].map(i => activeBetween(days, addDay(m, -7 * i), addDay(m, 6 - 7 * i))).filter(x => x > 0), av = W.length > 1 ? W.reduce((a, b) => a + b, 0) / W.length : 0;
  return Math.min(300, Math.max(wantsLess(p, days) ? 250 : 200, Math.round(av * 1.1 / 10) * 10));
}
// The person's own goal, or about 1,000 above their usual day, from 5,000 up to 10,000
const stepGoal = (p, av) => p.stp || (av == null ? 7000 : Math.min(10000, Math.max(5000, Math.round((av + 1000) / 500) * 500)));
// Small things worth celebrating, newest first
function winsOf(list, S, goal, now, own) {
  const o = [], n = list.filter(countsAs), hit = [500, 250, 200, 150, 100, 75, 50, 25, 10, 5].find(x => n.length >= x); if (hit) o.push([n[hit - 1].d, `${hit} workouts`, 'logged in FitSphere']);
  const r = weekRun(list, goal, now); if (r.run > 1) o.push([now, `${r.run} weeks in a row`, 'on your weekly goal']);
  const ext = (k, low, label) => { const s = S[k]?.filter(x => typeof x.v === 'number'); if (!s || s.length < 5) return; const b = s.reduce((a, x) => (low ? x.v < a.v : x.v > a.v) ? x : a); if (b !== s[0] && dayGap(b.d, now) < 30) o.push([b.d, label, 'since you started logging', b]); }; ext('Body fat', true, 'Lowest body fat'); ext('Muscle mass', false, 'Most muscle');
  const best = {}; for (const w of list) for (const e of w.ex || []) { const v = Math.max(0, ...e.s.map(q => oneRep(q.w, q.r))); if (v > (best[e.n]?.v || 0)) best[e.n] = { v, d: w.d, w: Math.max(...e.s.map(q => q.w || 0)), had: !!best[e.n] }; } const pr = Object.entries(best).filter(([, b]) => b.had && dayGap(b.d, now) < 30).sort((a, b) => b[1].d < a[1].d ? -1 : 1)[0]; if (pr) o.push([pr[1].d, `New best: ${pr[0]}`, 'your strongest set so far', null, pr[1].w]);
  return o.sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 4);
}
// The goal for each arm, leg and the trunk. Muscle grows in proportion, and a weaker side catches up. Fat goals assume it comes off evenly.
function goalParts(S, T, t) {
  const P = partsOf(S, t), tot = t === 'muscle' ? 'Muscle mass' : 'Fat mass', now = S[tot]?.at(-1).v, r = T[tot] && now ? T[tot].v / now : null, o = {}; if (r == null) return o;
  for (const k in P) { const x = P[k]; if (x.u !== 'kg') continue; const v = x.a.at(-1).v; o[k] = { now: v, goal: v * (t === 'muscle' ? Math.max(1, r) : Math.min(1, r)), est: x.est }; }
  if (t === 'muscle') for (const q of ['arm', 'leg']) { const a = o['left' + q], b = o['right' + q]; if (!a || !b) continue; const [w, s] = a.now < b.now ? [a, b] : [b, a]; if (1 - w.now / s.now > .03) { w.goal = Math.max(w.goal, s.goal * .99); w.even = 1; } }
  return o;
}
const MOVES = { Legs: 'Goblet squats, split squats, step-ups', Glutes: 'Hip thrusts, Romanian deadlifts, side steps with a band', Back: 'Dumbbell rows, reverse flies, pulldowns', Chest: 'Push-ups, dumbbell presses', Shoulders: 'Overhead presses, lateral raises', Biceps: 'Curls, hammer curls', Triceps: 'Overhead extensions, kickbacks', Core: 'Planks, dead bugs, Pilates hundreds' };
// Which muscles deserve the most attention now: big ones first, then whatever training or the scale says is behind
function focusList(p, days, list, own) {
  const now = iso(new Date()), M = muscleLoad(list.filter(w => w.d > addDay(now, -14)), own), S = metricSeries(p, days), Q = partsOf(S, 'muscle'), gap = k => { const a = Q['left' + k]?.a.at(-1).v, b = Q['right' + k]?.a.at(-1).v; return a && b ? [Math.abs(a - b) / Math.max(a, b), a < b ? 'left' : 'right'] : [0]; }, [ga, sa] = gap('arm'), [gl, sl] = gap('leg');
  return MUSCLES.map(m => {
    const big = { Legs: 2, Glutes: 1.9, Back: 1.9, Chest: 1.2, Shoulders: 1.2, Core: 1.2, Biceps: .5, Triceps: .5 }[m], n = M[m].days.size, side = /ceps/.test(m) && ga > .05 ? sa + ' arm' : m === 'Legs' && gl > .04 ? sl + ' leg' : '', score = big + (4 - Math.min(4, n)) * .6 + (side ? 1.2 : 0);
    return { m, n, score, done: n >= 4 && !side, why: side ? `Your ${side} has less muscle than the other. Start with that side and match the reps.` : n === 0 ? 'Not trained in the last 2 weeks.' : n < 4 ? `Trained ${['', 'once', 'twice', '3 times'][n]} in 2 weeks. Aim for twice a week.` : 'Trained twice a week or more. Keep it up.' };
  }).sort((a, b) => b.score - a.score).map((x, i) => ({ ...x, pr: x.done ? 0 : i < 3 ? 2 : 1 }));
}
const HOW = { 'Strength class': 'Your main muscle builder. Pick weights where the last 2 reps are slow.', Sculpt: 'Go one dumbbell size up for legs and glutes.', Pilates: 'Core and control. Good the day after heavy work.', Yoga: 'Mobility and recovery.', Barre: 'Legs and glutes with small, high-rep moves.', Cardio: '30 to 45 minutes at a pace where you can still talk.', 'Full body': '6 moves, 3 sets each. Covers everything in one go.', Upper: 'Presses, rows and pulldowns, 3 sets each.', Lower: 'Squats, hinges and lunges, 3 sets each.', Push: 'Chest, shoulders and triceps.', Pull: 'Back and biceps.', Legs: 'Quads, hamstrings and glutes.', Rest: 'Walk, stretch, sleep.' };
// A week that fits how the person trains, how many days they have, and what the goal needs
function weekFor(p, kind, n) {
  const a = 'Strength class', b = 'Sculpt', c = 'Pilates', d = 'Cardio', f = 'Full body', u = 'Upper', w = 'Lower', lean = kind === 'lose', grow = ['recomp', 'build', 'gain', 'hold'].includes(kind);
  const S = lean ? { 2: [a, b], 3: [a, b, a], 4: [a, d, b, a], 5: [a, d, b, a, d], 6: [a, d, b, a, c, d] } : grow ? { 2: [a, a], 3: [a, b, a], 4: [a, b, a, c], 5: [a, b, d, a, b], 6: [a, b, c, a, b, d] } : { 2: [a, b], 3: [a, c, b], 4: [a, c, b, d], 5: [a, c, b, a, d], 6: [a, c, b, a, c, d] };
  const G = lean ? { 2: [f, f], 3: [f, f, f], 4: [u, w, d, f], 5: [u, w, d, u, w], 6: [u, w, d, u, w, d] } : { 2: [f, f], 3: [f, f, f], 4: [u, w, u, w], 5: [u, w, d, u, w], 6: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs'] };
  const B = { 2: [f, b], 3: [f, b, f], 4: lean ? [u, w, d, b] : [u, w, c, b], 5: lean ? [u, w, d, f, b] : [u, w, c, f, b], 6: [u, w, b, u, w, lean ? d : c] };
  n = Math.max(2, Math.min(6, n)); const T = (/[gh]/.test(p.mode) ? G : p.mode === 'b' ? B : S)[n], at = { 2: [1, 4], 3: [1, 3, 5], 4: [1, 2, 4, 6], 5: [1, 2, 4, 5, 6], 6: [1, 2, 3, 4, 5, 6] }[n], split = Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(i => [i, T[at.indexOf(i)] || 'Rest'])), hit = {}; T.forEach(z => (TYPES[z] || []).forEach(m => hit[m] = (hit[m] || 0) + 1));
  return { split, once: MUSCLES.filter(m => (hit[m] || 0) < 2), strength: T.filter(z => isStrength({ z })).length, cardio: T.filter(z => z === 'Cardio').length };
}
// ---------- What to do today ----------
// name | b no equipment, d dumbbells, g gym | reps | how
const IDEAS = `Goblet squat|d|10 to 12|Hold one dumbbell at your chest and sit between your hips.
Bulgarian split squat|d|8 to 10 a side|Back foot on a chair. Push through the front heel.
Reverse lunge|b|10 a side|Step back softly and keep your front knee over your foot.
Step-up|d|10 a side|Use a sturdy step and stand tall at the top.
Bodyweight squat|b|15 to 20|Three seconds down, one second up.
Wall sit|b|30 to 45 seconds|Thighs level with the floor, back flat on the wall.
Calf raise|b|15 to 20|Pause at the top. Do one leg at a time when it gets easy.
Leg press|g|10 to 12|Lower until your hips want to lift, then press.
Leg curl|g|10 to 12|Slow on the way back.
Squat|g|6 to 8|Brace first, then sit down and back.
Dumbbell Romanian deadlift|d|10 to 12|Push your hips back with a flat back until you feel your hamstrings.
Hip thrust|d|10 to 12|Shoulders on a sofa or bench. Squeeze for a second at the top.
Glute bridge|b|15 to 20|Ribs down, then lift with your glutes.
Single-leg glute bridge|b|8 to 12 a side|Keep your hips level.
Donkey kick|b|15 a side|Knee stays bent. Lift without arching your back.
Hip abduction|g|12 to 15|Lean forward slightly and pause when your legs are open.
Romanian deadlift|g|8 to 10|Bar close to your legs, hips back.
Dumbbell row|d|10 to 12 a side|Pull your elbow to your hip, not your shoulder.
Dumbbell pullover|d|10 to 12|Slight bend in the elbows, stretch over your head.
Superman|b|10 to 12|Lift chest and legs a little and hold for two seconds.
Reverse snow angel|b|10 to 12|Lie face down and sweep your arms from hips to overhead.
Lat pulldown|g|10 to 12|Chest up, elbows to your back pockets.
Seated cable row|g|10 to 12|Pause when your shoulder blades meet.
Dumbbell bench press|d|8 to 12|Lower until your elbows are just below the bench.
Dumbbell floor press|d|10 to 12|Elbows touch the floor softly, then press.
Push-up|b|6 to 12|Hands on a table or sofa if the floor is too hard.
Incline push-up|b|8 to 15|The higher your hands, the easier it gets.
Machine chest press|g|8 to 12|Keep your shoulders down and back.
Dumbbell shoulder press|d|8 to 12|Ribs down, press straight up.
Lateral raise|d|12 to 15|Lift to shoulder height, lower slowly.
Rear delt fly|d|12 to 15|Hinge forward and open your arms wide.
Pike push-up|b|6 to 10|Hips high, head towards the floor.
Face pull|g|12 to 15|Pull to your forehead, thumbs back.
Dumbbell curl|d|10 to 12|Elbows stay by your sides.
Hammer curl|d|10 to 12|Thumbs up the whole way.
Overhead triceps extension|d|10 to 12|Elbows close to your ears.
Triceps kickback|d|12 to 15|Upper arm still, straighten fully.
Bench dip|b|8 to 12|Hands on a chair, hips close to it. Skip it if your shoulders hurt.
Triceps pushdown|g|10 to 12|Only your forearms move.
Plank|b|30 to 45 seconds|Squeeze your glutes and breathe.
Side plank|b|20 to 30 seconds a side|Hips high, body in one line.
Dead bug|b|8 to 10 a side|Lower back stays on the floor.
Bird dog|b|8 to 10 a side|Reach long and keep your hips level.
Bicycle crunch|b|12 to 15 a side|Slow, with your elbow to the opposite knee.
Cable crunch|g|12 to 15|Curl your ribs towards your hips.`.split('\n').map(l => { const [n, e, r, how] = l.split('|'); return { n, e, r, how, m: EXERCISES.find(x => x.n === n).m }; });
const AREAS = { 'Legs and glutes': [['Legs', 'Glutes'], ['Legs', 'Glutes', 'Legs', 'Glutes', 'Core', 'Legs']], 'Back and arms': [['Back', 'Biceps'], ['Back', 'Biceps', 'Back', 'Shoulders', 'Core', 'Biceps']], 'Chest, shoulders and triceps': [['Chest', 'Shoulders', 'Triceps'], ['Chest', 'Shoulders', 'Triceps', 'Chest', 'Core', 'Shoulders']], 'Full body': [['Legs', 'Back', 'Chest', 'Glutes'], ['Legs', 'Back', 'Chest', 'Glutes', 'Shoulders', 'Core']], Core: [['Core'], ['Core', 'Glutes', 'Core', 'Back', 'Core', 'Glutes']] };
const SMALL = /^(Calf raise|Leg curl|Hip abduction|Donkey kick|Wall sit)$/, listOf = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l.at(-1);
const LENGTH = { 20: [4, 2], 30: [5, 3], 45: [6, 3] };
// Chooses an area that is behind and rested, then moves for it. turn steps through other ideas.
function ideaFor(p, days, list, own, { gear = 'd', mins = 30, turn = 0 } = {}) {
  const now = iso(new Date()), y = addDay(now, -1), D = days[now] || {}, pick = D.focus || null, z = pick && !AREAS[pick] ? pick : pick ? null : planOn(p, now), A = focusList(p, days, list, own), sc = Object.fromEntries(A.map(x => [x.m, x])), fresh = muscleLoad(list.filter(w => w.d >= y), own), tired = m => !!fresh[m].last, done = list.filter(w => w.d === now && countsAs(w)), isC = CLASSES.includes(z);
  const rank = Object.keys(AREAS).map(k => { const M = AREAS[k][0], ms = M.map(m => sc[m].score); return [k, ms.reduce((a, b) => a + b, 0) / ms.length - M.filter(tired).length / M.length * 5 + (k === 'Full body' && !list.some(w => w.d > addDay(now, -7) && isStrength(w)) ? 1.5 : 0) - (k === 'Core' ? .6 : 0)]; }).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const planned = ROUTINES[z] && { Push: 'Chest, shoulders and triceps', 'Chest and triceps': 'Chest, shoulders and triceps', 'Shoulders and core': 'Chest, shoulders and triceps', Pull: 'Back and arms', 'Back and biceps': 'Back and arms', Arms: 'Back and arms', Legs: 'Legs and glutes', Lower: 'Legs and glutes', Core: 'Core' }[z] || (ROUTINES[z] ? 'Full body' : null), order = AREAS[pick] ? [pick] : planned ? [planned, ...rank.filter(k => k !== planned)] : rank, area = order[turn % order.length];
  const [n, sets] = LENGTH[mins] || LENGTH[30], ok = { b: 'b', d: 'bd', g: 'dg' }[gear] || 'bd', day = Math.floor(Date.parse(now) / 864e5), used = new Set(), moves = AREAS[area][1].slice(0, n).map((m, i) => { const C = IDEAS.filter(x => x.m === m && ok.includes(x.e) && !used.has(x.n) && !(i < 3 && SMALL.test(x.n))), best = C.filter(x => x.e === gear), L = best.length > 1 ? best : C.length ? C : IDEAS.filter(x => (x.m === m || x.m === 'Core') && x.e === 'b' && !used.has(x.n)); if (!L.length) return null; const x = L[(day + Math.floor(turn / order.length) + i) % L.length]; used.add(x.n); return { ...x, sets }; }).filter(Boolean);
  const M = AREAS[area][0], low = M.map(m => sc[m]).sort((a, b) => a.n - b.n)[0], none = M.filter(m => sc[m].n === 0).map(m => m.toLowerCase()), up = t => t[0].toUpperCase() + t.slice(1), many = l => l.length > 1 || /s$/.test(l[0]), why = area === 'Full body' && none.length > 2 ? 'You have little strength work lately, so this covers the whole body in one go.' : low.why.startsWith('Your ') ? low.why : none.length ? `${up(listOf(none))} ${many(none) ? 'haven’t' : 'hasn’t'} been trained in the last 2 weeks.` : low.n < 4 ? `${low.m} ${/s$/.test(low.m) ? 'are' : 'is'} due: trained ${['', 'once', 'twice', '3 times'][low.n]} in the last 2 weeks.` : 'Everything is getting trained. This is the area with the most to gain next.';
  const sore = M.filter(tired).map(m => m.toLowerCase());
  const state = AREAS[pick] ? 'go' : z === 'Rest' && pick ? 'rest' : isC && pick ? 'class' : done.length ? 'done' : D.feel === 1 ? 'easy' : z === 'Rest' ? 'rest' : isC ? 'class' : 'go', C = isC ? A.filter(x => TYPES[z].includes(x.m))[0] : null;
  return { area, pick, sore: AREAS[pick] && sore.length ? `You trained your ${listOf(sore)} in the last day, so go lighter than usual or pick another area.` : '', best: planned || rank[0], muscles: M, moves, sets, mins, gear, why, state, z, rested: !M.some(tired), inClass: C && `In ${z}, put most effort into your ${C.m.toLowerCase()}. ${HOW[z] || ''}` };
}
// Straight-line trend of the last 6 weeks, and when it would reach the goal
function forecast(S, T, k) {
  const t = T[k], s = S[k]?.filter(x => x.d >= addDay(S[k].at(-1).d, -42)); if (!t || !s || s.length < 4 || dayGap(s[0].d, s.at(-1).d) < 14) return null;
  const x = s.map(q => dayGap(s[0].d, q.d)), mx = x.reduce((a, b) => a + b, 0) / x.length, my = s.reduce((a, q) => a + q.v, 0) / s.length, b = x.reduce((a, q, i) => a + (q - mx) * (s[i].v - my), 0) / x.reduce((a, q) => a + (q - mx) ** 2, 0), now = my + b * (x.at(-1) - mx), left = t.v - now, n = left / b;
  return { k, wk: b * 7, now, left, hit: Math.abs(left) <= t.e, date: b && n > 0 && n < 730 ? addDay(s.at(-1).d, Math.round(n)) : null, away: b * left < 0 };
}
// Why the calorie number is what it is, next to the "typical" adult that public advice assumes
function calorieStory(p, kg) {
  const t = target({ ...p, goal: 0 }, kg, null); if (!t.k) return null; const m = p.sex === 'm', ref = target({ ...p, goal: 0, cm: m ? 177.8 : 162.6 }, m ? 69.9 : 57.2, null), gap = Math.round((ref.k - t.k) / 10) * 10;
  return { t, gap, ref: m ? '5 ft 10, 154 lb man' : '5 ft 4, 126 lb woman' };
}
// What happened to muscle while training. Careful wording: a home scale can't prove cause.
function muscleStory(p, days, from, list, show) {
  const D = Object.fromEntries(Object.entries(days).filter(([d]) => d >= from)), s = metricSeries(p, D);
  // A percentage rises just because fat falls, so compare the weight of the muscle.
  if (s['Skeletal muscle']?.[0].u === '%') s['Skeletal muscle'] = s['Skeletal muscle'].filter(x => D[x.d].kg).map(x => ({ d: x.d, v: D[x.d].kg * x.v / 100, u: 'kg' }));
  const key = ['Skeletal muscle', 'Muscle mass', 'Fat-free mass'].find(k => s[k]?.length > 1), c = key && shift(s[key]), lifts = list.filter(w => w.d >= from && isStrength(w)).length, kinds = tally(list.filter(w => w.d >= from && (isClass(w) || isStrength(w)))), all = kinds.reduce((a, k) => a + k[1], 0), n = !all ? 'no classes or strength work logged' : (all === 1 ? '1 session' : all + ' sessions') + ' (' + kinds.slice(0, 4).map(([k, q]) => q + ' ' + k).join(', ') + ')';
  if (!c || c.days < 14) return { head: 'Not enough weigh-ins yet', text: `This needs two weigh-ins with body fat or muscle at least 14 days apart. You have ${n} in this period.` };
  const amt = s[key][0].u === '%' ? Math.abs(c.by).toFixed(1) + ' points' : show(Math.abs(c.by)), often = lifts >= c.days / 7, over = `over ${c.days} days with ${n}`, name = key === 'Fat-free mass' ? 'Fat-free mass' : key;
  const fat = s['Fat mass'] && shift(s['Fat mass']), fatTxt = fat && Math.abs(fat.pct) >= 3 ? ` Fat mass went ${fat.by < 0 ? 'down' : 'up'} ${show(Math.abs(fat.by))}.` : '';
  if (Math.abs(c.pct) < 1) return { head: name + ' held steady', text: `It changed by less than 1% ${over}.${fatTxt} ${fat && fat.by < 0 && Math.abs(fat.pct) >= 3 ? 'Keeping muscle while losing fat is a good result.' : often ? 'That is normal. Visible change usually takes months.' : 'Regular strength training is what moves it.'}` };
  if (c.by > 0) return { head: `${name} is up ${amt}`, text: `That is ${over}.${fatTxt} ${often ? 'It fits with your training, though part of it can be water.' : 'With little strength training logged, water is a more likely reason than new muscle.'}` };
  return { head: `${name} is down ${amt}`, text: `That is ${over}.${fatTxt} ${often ? 'It can be water. If it keeps going down, check that you eat enough protein and rest between sessions.' : 'Regular strength training and enough protein help keep muscle.'}` };
}
