
    var Ingredients=[
    {
        one:"can chickpeas (drained & rinsed)",
        two:"cup cherry tomatoes (halved)",
        three:"1/2 cup cucumber (diced)",
        four:"1/4 cup red onion (finely sliced)",
        five:"1/4 cup feta cheese (crumbled)",
        six:"2 tbsp olive oil",
        seven:"1 tbsp lemon juice",
        eight:"Salt & black pepper"
    },
    {
        one:"200g pasta (penne or fusilli)",
        two:"1 cup cooked chicken breast (cubed)",
        three:"1/3 cup pesto sauce",
        four:"1/2 cup cherry tomatoes (halved)",
        five:"1/4 cup feta cheese (crumbled)",
        six:"1/4 cup parmesan cheese (grated)",
        seven:"Salt & pepper",
        eight:"1 tbsp lime juice"
    },
    {
        one:"2 eggs",
        two:"1/4 cup milk",
        three:"1/2 cup spinach (fresh)",
        four:"1/4 cup shredded cheese",
        five:"1 tbsp butter",
        six:"Salt",
        seven:"Black pepper",
        eight:"Garlic powder"
    },
    {
        one:"1 salmon fillet",
        two:"1 cup broccoli florets",
        three:"1/2 cup carrot slices",
        four:"1/2 cup zucchini slices",
        five:"1 tbsp olive oil",
        six:"1 tbsp lemon juice",
        seven:"Salt",
        eight:"Black pepper"
    },
    {
        one:"1 cup cooked couscous",
        two:"1/4 cup feta cheese",
        three:"1/2 cup cucumber (diced)",
        four:"1/2 cup cherry tomatoes (halved)",
        five:"2 tbsp olives (sliced)",
        six:"1 tbsp olive oil",
        seven:"1 tbsp lemon juice",
        eight:"Salt & pepper"
    },
    ]
    var Instructions=[
    {
        one:"Mix paprika, garlic powder, brown sugar.",
        two:"Place pork in slow cooker with apple .",
        three:"Cook on low for 8 hours or high .",
        four:"Remove pork and shred with two forks.",
        five:"Return shredded pork to slow cooker.",
        six:"Serve on toasted buns with coleslaw."
    },
    {
        one:"Slice eggplants, salt them, and let .",
        two:"Brush eggplant slices with olive oil.",
        three:" Cook ground lamb with onion and garlic.",
        four:"Preheat oven to 180°C (350°F).",
        five:"Layer in baking dish: eggplant, meat sauce.",
        six:"Bake for 45 minutes until golden."
    },
    {
        one:"Bring a large pot of salted water to boil.",
        two:"While pasta cooks, heat a large skillet over medium heat. ",
        three:"In a bowl, whisk together eggs, grated Pecorino Romano.",
        four:" Reserve 1 cup of pasta cooking water before draining. ",
        five:"Remove skillet from heat. Quickly pour in egg mixture . ",
        six:"Serve immediately with extra cheese and black pepper on top. "
    },
    {
        one:"Heat a large pot or wok over medium heat.",
        two:"Add half the coconut milk and stir to ",
        three:"Add sliced chicken and cook until ",
        four:"Add remaining coconut milk, vegetables,",
        five:"Simmer for 15-20 minutes until vegetables ",
        six:"Stir in fresh Thai basil leaves. Serve hot"
    },
    {
        one:"Pat salmon fillets dry with paper towels.",
        two:"In a small bowl, whisk together honey.",
        three:"Heat olive oil in a large skillet over.",
        four:"Place salmon fillets skin-side up in the pan.",
        five:"Flip salmon and pour honey garlic sauce over the top. ",
        six:"Garnish with sesame seeds and sliced green onions."
    }
    ]
    var images=[
        '<img src="images/photo-(1).avif" class="w-100 h-100 img-fluid d-block" alt="">',
    '<img src="images/photo-(2).avif" class="w-100 h-100 img-fluid d-block" alt="">',
    '<img src="images/photo-(3).avif" class="w-100 h-100 img-fluid d-block" alt="">',
    '<img src="images/photo-(4).avif" class="w-100 h-100 img-fluid d-block" alt="">',
    '<img src="images/photo-(5).avif" class="w-100 h-100 img-fluid d-block" alt="">'
]
    var ChefsTips=[
        {
            one:"Patience is key - don't rush the onion caramelization",
            two:"Use good quality beef broth for best flavor",
            three:"Gruyère can be substituted with Swiss cheese",
            four:"Watch carefully when broiling to avoid burning"
        },
        {
            one:"Use pork shoulder for best results - it stays moist",
            two:"Let pork rest before shredding for juicier meat",
            three:"Make your own BBQ sauce for better flavor",
            four:"Leftovers freeze well for up to 3 months"
        },
        {
            one:"Drain excess fat from beef for healthier tacos",
            two:"Warm shells in oven for better texture",
            three:"Prepare all toppings before cooking beef",
            four:"Use ground turkey for a lighter option"
        },
        {
            one:"Don't press down on burgers while cooking - keeps them juicy",
            two:"Make indent in center to prevent burger from puffing up",
            three:"Let patties rest for 2-3 minutes before serving",
            four:"Toast buns for better texture and flavor"
        },
        {
            one:"Use ripe, in-season tomatoes for best flavor",
            two:"Buffalo mozzarella is traditional but harder to slice",
            three:"Toast bread lightly - not too crispy",
            four:"Add prosciutto or salami for a heartier sandwich"
        }
    ]

    var Nutrition=[
        {
            one:"380 kcal",
            two:"18g",
            three:"36g",
            four:"18g",
            five:"4g",
            six:"980mg"
        },
        {
            one:"480 kcal",
            two:"18g",
            three:"58g",
            four:"20g ",
            five:"10g",
            six:"540mg"
        },
        {
            one:"520 kcal",
            two:"28g",
            three:"62g",
            four:"18g",
            five:"3g",
            six:"680mg"
        },
        {
            one:"540 kcal",
            two:"32g",
            three:"62g",
            four:"16g",
            five:"4g",
            six:"1120mg"
        },
        {
            one:"240 kcal",
            two:"12g",
            three:"42g",
            four:"6g",
            five:"2g",
            six:"1020mg"
        }
    ]

    var box=[
        {
            one:"20 min",
            two:"60 min",
            three:"2 people"
        },
        {
            one:"15 min",
            two:"50 min",
            three:"3 people"
        },
        {
            one:"10 min",
            two:"60 min",
            three:"2 people"
        },
        {
            one:"30 min",
            two:"50 min",
            three:"3 people"
        },
        {
            one:"25 min",
            two:"70 min",
            three:"5 people"
        },
    ]

    var title=[
        {
            one:"Teriyaki Chicken Bowl",
            two:"Sweet and savory chicken over rice with vegetables"
        },
        {
            one:"Margherita Pizza",
            two:"Classic Italian pizza with fresh mozzarella and basil"
        },
        {
            one:"Shrimp Scampi",
            two:"Garlicky shrimp in white wine butter sauce"
        },
        {
            one:"Thai Green Curry",
            two:"Healthy bowl with quinoa, vegetables, and tahini dressing"
        },
        {
            one:"Chicken Stir-Fry",
            two:"Quick and healthy stir-fry with colorful vegetables"
        }
    ]

function change(){
    var randomNum=Math.floor(Math.random()*Ingredients.length);
    
    document.getElementById("img").innerHTML=images[randomNum]
    
    document.getElementById("ChefsTips").innerHTML= `                                            <div class="tips rounded-2  d-flex align-items-center mx-3 p-3 my-2">
    <span><i class="fa-solid fa-check-circle  mx-2"></i></span>
    <div class="caption">
        <p class="mt-2">${ChefsTips[randomNum].one}</p>
    </div>
</div>
<div class="tips rounded-2 d-flex align-items-center mx-3 p-3 my-2">
    <span><i class="fa-solid fa-check-circle  mx-2"></i></span>
    <div class="caption">
        <p class="mt-2">${ChefsTips[randomNum].two}</p>
    </div>
</div>
<div class="tips rounded-2  d-flex align-items-center mx-3 p-3 my-2">
    <span><i class="fa-solid fa-check-circle  mx-2"></i></span>
    <div class="caption">
        <p class="mt-2">${ChefsTips[randomNum].three}</p>
    </div>
</div>
<div class="tips rounded-2 d-flex align-items-center mx-3 p-3 my-2">
    <span><i class="fa-solid fa-check-circle  mx-2"></i></span>
    <div class="caption">
        <p class="mt-2">${ChefsTips[randomNum].four}</p>
    </div>
    </div>`

    document.getElementById("box").innerHTML=`  <div class="box1 text-center lh-base mx-2 ">
    <div class="icon time"> <i class="fa-solid fa-clock fs-5 "></i></div>
   <p class="text-secondary">Prep Time</p>
   <span class="fw-bold " id="time">${box[randomNum].one}</span>
   </div>
<div class="box1 text-center lh-base mx-2 ">
    <div class="icon"> <i class="fa-solid fa-fire-burner fs-5 text-danger"></i></div>
   <p class="text-secondary">Cook Time</p>
   <span class="fw-bold" id="cock">${box[randomNum].two}</span>
   </div>
<div class="box1 text-center lh-base mx-2 ">
    <div class="icon"> <i class="fa-solid fa-users fs-5 text-primary"></i></div>
   <p class="text-secondary">Servings</p>
   <span class="fw-bold " id="service">${box[randomNum].three}</span>
   </div>`

    document.getElementById("Instructions").innerHTML=`<div class="d-flex align-items-center my-3"><div class="num rounded-3 mx-2 d-flex justify-content-center align-items-center text-white">1</div> <span>${Instructions[randomNum].one}</span></div>
    <div class="d-flex align-items-center  my-3"><div class="num rounded-3 mx-2 d-flex justify-content-center align-items-center text-white">2</div> <span>${Instructions[randomNum].two}</span></div>
    <div class="d-flex align-items-center  my-3"><div class="num rounded-3 mx-2 d-flex justify-content-center align-items-center text-white">3</div> <span>${Instructions[randomNum].three}</span></div>
    <div class="d-flex align-items-center  my-3"><div class="num rounded-3 mx-2 d-flex justify-content-center align-items-center text-white">4</div> <span>${Instructions[randomNum].four}</span></div>
    <div class="d-flex align-items-center  my-3"><div class="num rounded-3 mx-2 d-flex justify-content-center align-items-center text-white">5</div> <span>${Instructions[randomNum].five}</span></div>
    <div class="d-flex align-items-center  my-3"><div class="num rounded-3 mx-2 d-flex justify-content-center align-items-center text-white">6</div> <span>${Instructions[randomNum].six}</span></div>`

    document.getElementById("Ingredients").innerHTML=`  <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">1</div> <span>${Ingredients[randomNum].one}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">3</div> <span>${Ingredients[randomNum].two}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">4</div> <span>${Ingredients[randomNum].three}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">2</div> <span>${Ingredients[randomNum].four}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">5</div> <span>${Ingredients[randomNum].five}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">6</div> <span>${Ingredients[randomNum].six}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">7</div> <span>${Ingredients[randomNum].seven}</span></div>
    <div class="d-flex align-items-center"><div class="num rounded-circle mx-2 d-flex justify-content-center align-items-center text-white">8</div> <span>${Ingredients[randomNum].eight}</span></div>`

    document.getElementById("Nutrition").innerHTML=`                        
    <div class="row1 my-2 d-flex justify-content-evenly">
    <div class="content rounded-3  d-flex justify-content-between align-items-center">
    <div class="left d-flex align-items-center">
        <div class="icon  rounded-3 d-flex justify-content-center align-items-center fire"><i class="fa-solid fa-fire  "></i></div>
        <span class="text-secondary mx-2">Calories</span>
    </div>
    <div class="right"><span class="fw-bold">${Nutrition[randomNum].one}</span></div>
</div>
<div class="content rounded-3  d-flex justify-content-between align-items-center">
    <div class="left d-flex align-items-center">
        <div class="icon  rounded-3 d-flex justify-content-center align-items-center bg-info-subtle"><i class="fa-solid fa-dumbbell text-primary"></i></div>
        <span class="text-secondary mx-2">Protein</span>
    </div>
    <div class="right"><span class="fw-bold">${Nutrition[randomNum].two}</span></div>
</div>
</div>
<div class="row2 my-2 d-flex justify-content-evenly">
    <div class="content rounded-3  d-flex justify-content-between align-items-center">
    <div class="left d-flex align-items-center">
        <div class="icon  rounded-3 d-flex justify-content-center align-items-center carb"><i class="fa-solid fa-wheat-awn "></i></div>
        <span class="text-secondary mx-2">Carbohydrates</span>
    </div>
    <div class="right"><span class="fw-bold">${Nutrition[randomNum].three}</span></div>
</div>
<div class="content rounded-3  d-flex justify-content-between align-items-center">
    <div class="left d-flex align-items-center">
        <div class="icon  rounded-3 d-flex justify-content-center align-items-center bg-danger-subtle"><i class="fa-solid fa-droplet text-danger"></i></div>
        <span class="text-secondary mx-2">Fat</span>
    </div>
    <div class="right"><span class="fw-bold">${Nutrition[randomNum].four}</span></div>
</div>
</div>
<div class="row3 my-2 d-flex justify-content-evenly">
    <div class="content rounded-3  d-flex justify-content-between align-items-center">
    <div class="left d-flex align-items-center">
        <div class="icon  rounded-3 d-flex justify-content-center align-items-center bg-success-subtle"><i class="fa-solid fa-seedling text-success"></i></div>
        <span class="text-secondary mx-2">Fiber</span>
    </div>
    <div class="right"><span class="fw-bold">${Nutrition[randomNum].five}</span></div>
</div>
<div class="content rounded-3  d-flex justify-content-between align-items-center">
    <div class="left d-flex align-items-center">
        <div class="icon  rounded-3 d-flex justify-content-center align-items-center cube"><i class="fa-solid fa-cube "></i></div>
        <span class="text-secondary mx-2">Sodium</span>
    </div>
    <div class="right"><span class="fw-bold">${Nutrition[randomNum].six}</span></div>
</div>
</div>`

    document.getElementById("title").innerHTML=` <h2 class="fw-bold">${title[randomNum].one}</h2>
    <p class="text-secondary">${title[randomNum].two}</p>`

}
