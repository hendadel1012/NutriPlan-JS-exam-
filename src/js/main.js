let navBtn=document.querySelectorAll(".nav-link")
let mainSection=document.getElementById("main")
let prodSection=document.getElementById("products-section")
let foodLogSection=document.getElementById("foodlog-section")
let mealDetails=document.getElementById("meal-details")
let openHeaderBtn=document.getElementById("header-menu-btn")
let closeHeaderBtn=document.getElementById("sidebar-close-btn")
let sideBarOverlay=document.getElementById("sidebar-overlay")
let sideBar=document.getElementById("sidebar")


/////////////sidebar///////////////////////////////
navBtn.forEach(btn => {
  btn.addEventListener('click', function () {
    navBtn.forEach(b => {
      b.classList.remove('bg-emerald-50', 'text-emerald-700');
      b.classList.add('text-gray-600', 'hover:bg-gray-50');
    });

    this.classList.remove('text-gray-600', 'hover:bg-gray-50');
    this.classList.add('bg-emerald-50', 'text-emerald-700');
    
    mainSection.classList.add('hidden');
    prodSection.classList.add('hidden');
    foodLogSection.classList.add('hidden');
    mealDetails.classList.add('hidden')


    let section = this.getAttribute("href");

    if (section === '#main') {
        mainSection.classList.remove('hidden');
        sideBarOverlay.classList.remove('active')
        sideBar.classList.remove('open')
    } 
    else if (section === '#products-section') {
        prodSection.classList.remove('hidden');
        sideBarOverlay.classList.remove('active')
        sideBar.classList.remove('open')
    } 
    else if (section === '#foodlog-section') {
        foodLogSection.classList.remove('hidden');
        sideBarOverlay.classList.remove('active')
        sideBar.classList.remove('open')
    }

  })
})


openHeaderBtn.addEventListener('click',function(){
    sideBarOverlay.classList.add('active')
    sideBar.classList.add('open')
})

closeHeaderBtn.addEventListener('click',function(){
    sideBarOverlay.classList.remove('active')
    sideBar.classList.remove('open')
})

////////////////////////category///////////////////////
  let categoryList=[]
async function getCategory() {
    let response= await fetch('https://nutriplan-api.vercel.app/api/meals/categories')
    let data= await response.json()
    categoryList=data.results
    displayCategory()
    // console.log(data)
}

function displayCategory(){
    var box=``;
    for(var i=0;i<12;i++){
        box+=`<div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categoryList[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categoryList[i].name}</h3>
                </div>
              </div>
            </div>`
    }
    document.getElementById('categories-grid').innerHTML=box;
}
getCategory()
///////////////////////////areas/////////////
let areaList=[]
async function getArea() {
    let response= await fetch('https://nutriplan-api.vercel.app/api/meals/areas')
    let data= await response.json()
    areaList=data.results
    displayArea()
    // console.log(data)
}

function displayArea(){
    var box=``;
    for(var i=0;i<10;i++){
        box+=`<button  data-area="${areaList[i].name}"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${areaList[i].name}
            </button>`
    }
    document.getElementById('areas').innerHTML+=box;
}
getArea()

////////////////meals/////////////
let mealList=[]

async function getMeal() {


    let response= await fetch('https://nutriplan-api.vercel.app/api/meals/search?=limit=25')
    let data= await response.json()
    mealList=data.results
    localStorage.setItem("meals", JSON.stringify(mealList));
    displayMeal(mealList)
    // console.log(data)
}

function displayMeal(mealList){
    var box=``;
    for(var i=0;i<mealList.length;i++){
        box+=` <div onclick="getMealDetails(${mealList[i].id})"
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${mealList[i].thumbnail}"
                  alt="${mealList[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${mealList[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${mealList[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${mealList[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                 ${mealList[i].instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${mealList[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${mealList[i].area}
                  </span>
                </div>
              </div>
            </div>`
    }
    document.getElementById('recipes-grid').innerHTML=box;
}
getMeal()

///////////////////areas btns//////////
document.getElementById("areas").addEventListener("click", async(e) => {
  if (e.target.tagName === "BUTTON") {
    
    document.querySelectorAll("#areas button").forEach(btn => {
      btn.classList.remove("bg-emerald-600", "text-white");
      btn.classList.add("bg-gray-100", "text-gray-700");
    });

    e.target.classList.remove("bg-gray-100", "text-gray-700");
    e.target.classList.add("bg-emerald-600", "text-white");
    
  let selectedArea = e.target.innerText.trim();

  
  let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${selectedArea}&page=1&limit=20`);
  let data = await response.json();
  if(selectedArea=='All Recipes'){
    displayMeal(mealList)
    return;
  }
  displayMeal(data.results);
  }
});
////////////category btns//////////////

document.getElementById("categories-grid").addEventListener("click", async(e) => {
   document.querySelectorAll(".category-card");

  let selectedCategory = e.target.innerText.trim();

  let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${selectedCategory}&page=1&limit=20`);
  let data = await response.json();
  displayMeal(data.results); 
})
/////////search////////////////
var search= document.getElementById("search-input");
search.onkeyup=searchMeal;

function searchMeal(){
   var box=``;
    for(var i=0;i<mealList.length;i++){
       if(mealList[i].name.toLowerCase().includes(search.value.toLowerCase()) || mealList[i].area.toLowerCase().includes(search.value.toLowerCase())){
        box+=` <div onclick="getMealDetails(${mealList[i].id})"
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${mealList[i].thumbnail}"
                  alt="${mealList[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${mealList[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${mealList[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${mealList[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                 ${mealList[i].instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${mealList[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${mealList[i].area}
                  </span>
                </div>
              </div>
            </div>`
    }
  }
    document.getElementById('recipes-grid').innerHTML=box;
}
////////////////meal details//////////
async function getMealDetails(mealId) {
  let response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${mealId}`);
  let data = await response.json(); 
  displayMealDetails(data.result)
  mealDetails.classList.remove('hidden')
  mainSection.classList.add('hidden')
}

////////////////progress bar//////////////////////
function calcPercent(value, max) {
  if (!max) return 0;
  return Math.min((value / max) * 100, 100);
}


//////////////////
let currentMeal = null;
let currentNutrition = null;

async function displayMealDetails(meal){
  mealDetails.innerHTML = `<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>`;
    let nutrition = await getNutrition(meal);

  currentMeal = meal;
  currentNutrition = nutrition;

  mealDetails.innerHTML= ` <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="Teriyaki Chicken Casserole"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                   >${meal.tags.join(" , ") || "No tags"}</span>
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">${nutrition.servings} servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${nutrition.perServing.calories} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${meal.id}"
              onclick="openLogModal()"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${meal.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${meal.ingredients.map(item => `
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <input type="checkbox" class="ingredient-checkbox w-5 h-5">
                      <span class="text-gray-700">
                        <span class="font-medium text-gray-900">${item.measure}</span>
                        ${item.ingredient}
                      </span>
                    </div>
                  `).join("")}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                   ${
                      meal.instructions.map((step, index) => `
                        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                          <div
                            class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                          >
                            ${index + 1}
                          </div>
                          <p class="text-gray-700 leading-relaxed pt-2">
                            ${step}
                          </p>
                        </div>
                      `).join('')
                    }
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${meal.youtube.replace('watch?v=', 'embed/')}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600"> ${nutrition.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutrition.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${calcPercent(nutrition.perServing.protein, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${calcPercent(nutrition.perServing.carbs, 300)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900"> ${nutrition.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${calcPercent(nutrition.perServing.fat, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${calcPercent(nutrition.perServing.fiber, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900"> ${nutrition.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${calcPercent(nutrition.perServing.sugar, 100)}%"
                      ></div>
                    </div>
                  </div>

                  <br>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <span class="text-gray-700">Saturated Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.saturatedFat}g</span>
                    </div>
                    <br>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-red-500 h-2 rounded-full"
                        style="width: ${calcPercent(nutrition.perServing.saturatedFat, 100)}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                <h3 class="text-sm font-semibold text-gray-900 mb-3">Other</h3>
                <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol </span>
                        <span class="font-medium">${nutrition.perServing.cholesterol}mg</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${nutrition.perServing.sodium}mg</span>
                    </div>
                </div>
            </div>

                </div>
              </div>
            </div>
          </div>
        </div>`

        
document.getElementById("back-to-meals-btn").addEventListener("click", () => {
  mealDetails.classList.add("hidden");
  mainSection.classList.remove("hidden");
});
}

////////////////nutrition////////////////////////
async function getNutrition(meal) {
  try {
    const ingredients = meal.ingredients
      .map(i => {
        if (!i.measure || i.measure.trim() === "") {
          return `1 ${i.ingredient}`;
        }
        return `${i.measure} ${i.ingredient}`;
      });

    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "HPczClBvpQEbhpWbVNz0QZxJdahebq6rsua8JPCK"
        },
        body: JSON.stringify({
          recipeName: meal.name,
          ingredients
        })
      }
    );

    if (!response.ok) {
      throw new Error("Nutrition API failed");
    }

    const data = await response.json();
    return fixNutrition(data.data);

  } catch (error) {
    console.error("Nutrition error:", error);
    return null; 
  }
}

///////////log modal///////////
let logModal=[]
function openLogModal(){
 logModal =document.getElementById('log-meal-modal')
 logModal.innerHTML=`            <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                <div class="flex items-center gap-4 mb-6">
                    <img src="${currentMeal.thumbnail}" alt="${currentMeal.name}" class="w-16 h-16 rounded-xl object-cover">
                    <div>
                        <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                        <p class="text-gray-500 text-sm">${currentMeal.name}</p>
                    </div>
                </div>
                
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
                    <div class="flex items-center gap-3">
                        <button id="decrease-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-minus" data-prefix="fas" data-icon="minus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"></path></svg></i>
                        </button>
                        <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5" class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2">
                        <button id="increase-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                        </button>
                    </div>
                </div>
                
                
                <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                    <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
                    <div class="grid grid-cols-4 gap-2 text-center">
                        <div>
                            <p class="text-lg font-bold text-emerald-600" id="modal-calories">${currentNutrition.perServing.calories}</p>
                            <p class="text-xs text-gray-500">Calories</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-blue-600" id="modal-protein">${currentNutrition.perServing.protein}g</p>
                            <p class="text-xs text-gray-500">Protein</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-amber-600" id="modal-carbs">${currentNutrition.perServing.carbs}g</p>
                            <p class="text-xs text-gray-500">Carbs</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-purple-600" id="modal-fat">${currentNutrition.perServing.fat}g</p>
                            <p class="text-xs text-gray-500">Fat</p>
                        </div>
                    </div>
                </div>
                
                
                <div class="flex gap-3">
                    <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                        Cancel
                    </button>
                    <button class="confirm-log-meal flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                        <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
                        Log Meal
                    </button>
                </div>
            </div>`
logModal.classList.remove('hidden');
let servingsInput = document.getElementById("meal-servings");
let incBtn = document.getElementById("increase-servings");
let decBtn = document.getElementById("decrease-servings");

incBtn.addEventListener("click", () => {
  servingsInput.value = (+servingsInput.value + 0.5);
  updateModalNutrition(servingsInput.value);
});

decBtn.addEventListener("click", () => {
  if (servingsInput.value > 0.5) {
    servingsInput.value = (+servingsInput.value - 0.5);
    updateModalNutrition(servingsInput.value);
  }
});

servingsInput.addEventListener("input", () => {
  updateModalNutrition(servingsInput.value);
});

 let cancelBtns = document.getElementById('cancel-log-meal');
cancelBtns.addEventListener('click', () => {
    logModal.classList.add('hidden');
  });

  document.querySelectorAll('.confirm-log-meal').forEach(btn => {
  btn.onclick = () => {
    const servings = Number(document.getElementById("meal-servings").value);

    const logItem = {
      id: currentMeal.id,
      name: currentMeal.name,
      image: currentMeal.thumbnail,
      servings,
      calories: Math.round(currentNutrition.perServing.calories * servings),
      protein: Math.round(currentNutrition.perServing.protein * servings),
      carbs: Math.round(currentNutrition.perServing.carbs * servings),
      fat: Math.round(currentNutrition.perServing.fat * servings),
      date: new Date().toISOString(),
      type: "recipe"
    };

    saveMealToFoodLog(logItem);

    renderWeeklyOverview();
    updateWeeklyStats();

    logModal.classList.add("hidden");

    foodLogSection.classList.remove("hidden");
    mealDetails.classList.add("hidden");
    mainSection.classList.add("hidden");

    const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
    displayFoodLog(foodLog);
    updateTotals(foodLog);
  };
});


}
const DAILY_LIMITS = {
  calories: 2000,
  protein: 50,
  carbs: 250,
  fat: 65
};

function updateDailyProgress(totals) {
  setBar("calories-bar", totals.calories, DAILY_LIMITS.calories);
  setBar("protein-bar", totals.protein, DAILY_LIMITS.protein);
  setBar("carbs-bar", totals.carbs, DAILY_LIMITS.carbs);
  setBar("fat-bar", totals.fat, DAILY_LIMITS.fat);
}


function setBar(barId, value, limit) {
  const bar = document.getElementById(barId);
  const percent = calcPercent(value, limit);

  bar.style.width = percent + "%";

  if (value > limit) {
    bar.classList.add("bg-red-500");
  } else {
    bar.classList.remove("bg-red-500");
  }
}

////////////food log local storage(save)////////
function saveMealToFoodLog(item) {
  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

  foodLog.push(item);

  localStorage.setItem("foodLog", JSON.stringify(foodLog));
}
//////////
const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
displayFoodLog(foodLog);
updateTotals(foodLog);
/////////////
function displayFoodLog(items) {
  let box = "";

  items.forEach((item, index) => {
    const time = new Date(item.date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });

    box += `
      <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
        <div class="flex items-center gap-4">
          <img src="${item.image}" class="w-14 h-14 rounded-xl object-cover" />

          <div>
            <p class="font-semibold text-gray-900">${item.name}</p>

            <p class="text-sm text-gray-500">
              ${item.servings} serving
              <span class="mx-1">•</span>
              <span class="text-emerald-600">${item.type}</span>
            </p>

            <p class="text-xs text-gray-400 mt-1">${time}</p>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-right">
            <p class="text-lg font-bold text-emerald-600">${item.calories}</p>
            <p class="text-xs text-gray-500">kcal</p>
          </div>

          <div class="hidden md:flex gap-2 text-xs text-gray-500">
            <span class="px-2 py-1 bg-blue-50 rounded">${item.protein}g P</span>
            <span class="px-2 py-1 bg-amber-50 rounded">${item.carbs}g C</span>
            <span class="px-2 py-1 bg-purple-50 rounded">${item.fat}g F</span>
          </div>

          <button class="remove-foodlog-item p-2" data-index="${index}">
            <i class="fa-solid fa-trash-can text-gray-400 hover:text-red-500"></i>
          </button>
        </div>
      </div>`;
  });

  const container = document.getElementById("logged-items-list");
  if (container) container.innerHTML = box;

   const countEl = document.getElementById("logged-count");
  if (countEl) countEl.innerText =` Logged Items (${items.length})` ;
}

/////////
function updateTotals(items) {
  let totals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  };

  items.forEach(i => {
    totals.calories += i.calories;
    totals.protein += i.protein;
    totals.carbs += i.carbs;
    totals.fat += i.fat;
  });

  // update numbers text
  document.getElementById("today-calories-text").innerText =
    `${totals.calories} / 2000 kcal`;

  document.getElementById("today-protein-text").innerText =
    `${totals.protein} / 50 g`;

  document.getElementById("today-carbs-text").innerText =
    `${totals.carbs} / 250 g`;

  document.getElementById("today-fat-text").innerText =
    `${totals.fat} / 65 g`;

  updateDailyProgress(totals);
}


document.addEventListener("click", e => {
  if (e.target.closest(".remove-foodlog-item")) {
    const index = e.target.closest(".remove-foodlog-item").dataset.index;

    let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
    foodLog.splice(index, 1);
    localStorage.setItem("foodLog", JSON.stringify(foodLog));

    displayFoodLog(foodLog);
    updateTotals(foodLog);
  }
});
////////////////////
function fixNutrition(apiData) {
  const servings = apiData.servings || 1;
  const totals = apiData.totals;

  return {
    servings,
    totals,
    perServing: {
      calories: Math.round(totals.calories / servings),
      protein: Math.round(totals.protein / servings),
      carbs: Math.round(totals.carbs / servings),
      fat: Math.round(totals.fat / servings),
      fiber: Math.round(totals.fiber / servings),
      sugar: Math.round(totals.sugar / servings),
      saturatedFat: Math.round(totals.saturatedFat / servings),
      cholesterol: Math.round(totals.cholesterol / servings),
      sodium: Math.round(totals.sodium / servings)
    }
  };
}


function normalizeDate(dateStr) {
  return dateStr.split("T")[0];
}

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  return days;
}

function renderWeeklyOverview() {
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const days = getLast7Days();

  const container = document.getElementById("weekly-chart");
  container.innerHTML = "";

  days.forEach(day => {
    const dayStr = normalizeDate(day.toISOString());

    const dayItems = foodLog.filter(
      i => normalizeDate(i.date) === dayStr
    );

    const calories = dayItems.reduce((s, i) => s + i.calories, 0);
    const isToday = dayStr === normalizeDate(new Date().toISOString());

    container.innerHTML += `
      <div class="text-center p-4 rounded-xl ${isToday ? "bg-indigo-100" : ""}">
        <p class="text-sm text-gray-500">
          ${day.toLocaleDateString("en", { weekday: "short" })}
        </p>
        <p class="font-bold">${day.getDate()}</p>

        <p class="text-xl font-bold ${calories ? "text-emerald-600" : "text-gray-300"}">
          ${calories || 0}
        </p>
        <p class="text-xs text-gray-400">kcal</p>

        <p class="text-xs text-gray-400">
          ${dayItems.length} items
        </p>
      </div>
    `;
  });
}

function updateWeeklyStats() {
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const days = getLast7Days();

  let totalCalories = 0;
  let totalItems = 0;
  let daysOnGoal = 0;

  days.forEach(day => {
    const dayStr = normalizeDate(day.toISOString());
    const items = foodLog.filter(i => normalizeDate(i.date) === dayStr);

    const calories = items.reduce((s, i) => s + i.calories, 0);

    if (calories > 0 && calories <= DAILY_LIMITS.calories) {
      daysOnGoal++;
    }

    totalCalories += calories;
    totalItems += items.length;
  });

  const avgCalories = Math.round(totalCalories / 7);

  document.getElementById("weekly-average").innerText =
    `${avgCalories} kcal`;

  document.getElementById("weekly-items").innerText =
    `${totalItems} items`;

  document.getElementById("weekly-goal").innerText =
    `${daysOnGoal} / 7`;
}


/////////////////////////////////////////////product scanner//////////////////////////////////////////////////
let productList = [];

async function searchByName(query) {
  
  let response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${query}&page=1&limit=20`);
  let data = await response.json();
  productList = data.results;
  displayProducts(productList);
  // console.log(data);
  
}
async function searchByBarcode(barcode) {
  
  let response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);
  let data = await response.json();
  productList = [data.result];
  displayProducts(productList);
  // console.log(data);
   
}

function displayProducts(list) {
    let box = '';
    for (let i=0;i<list.length;i++) {
        box += `<div onclick="showProductDetails(${list[i].barcode})"
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${list[i].image}"
                    alt="${list[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${list[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${list[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                   ${list[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                   ${list[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${list[i].nutrients.calories}kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${list[i].nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${list[i].nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${list[i].nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${list[i].nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
    }
    document.getElementById('products-grid').innerHTML = box;
}


document.getElementById('search-product-btn').addEventListener('click', () => {
    let query = document.getElementById('product-search-input').value.trim();
    searchByName(query);
});

document.getElementById('lookup-barcode-btn').addEventListener('click', () => {
    let barcode = document.getElementById('barcode-input').value.trim();
    searchByBarcode(barcode);
});


function filterByNutriScore(score) {
  if (score === 'all') {
    displayProducts(productList);
    return;
  }

  let filtered = productList.filter(product =>
    product.nutritionGrade.toLowerCase() === score
  );

  displayProducts(filtered);
}


document.querySelectorAll('.nutri-score-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    let score = btn.dataset.grade;
    filterByNutriScore(score);
  });
});
////////////////date/////////
function displayTodayDate() {
  const today = new Date();
  const options = { weekday: 'long', month: 'short', day: 'numeric' };
  document.getElementById("foodlog-date").innerText =
    today.toLocaleDateString("en-US", options);
}

displayTodayDate();

////////////////////////product details///////////////////////////
async function showProductDetails(barcode){
  
  let response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);
  let data = await response.json(); 
  let product=data.result
  let score
  if(product.nutritionGrade==='a'){
    score='Excellent'
  }else if(product.nutritionGrade==='b'){
    score='Good'
  }else if(product.nutritionGrade==='c'){
    score='Average'
  }else if(product.nutritionGrade==='d'){
    score='Poor'
  }else if(product.nutritionGrade==='e'){
    score='Bad'
  }

  let nova
  if(product.novaGroup===1){
    nova='Unprocessed'
  }else if(product.novaGroup===3){
    nova='Processed'
  }else if(product.novaGroup===4){
    nova='Ultra-processed'
  }
let productDetail =document.getElementById('product-detail-modal')
productDetail.classList.remove('hidden');

  productDetail.innerHTML=` <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                
        <div class="p-6">
            <!-- Header -->
            <div class="flex items-start gap-6 mb-6">
                <div class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                    
                        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain">
                    
                </div>
                <div class="flex-1">
                    <p class="text-sm text-emerald-600 font-semibold mb-1">${product.brand}</p>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">${product.name}</h2>
                    <p class="text-sm text-gray-500 mb-3">100 g</p>
                    
                    <div class="flex items-center gap-3">
                        
                            <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #99920">
                                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold" style="background-color: #999">
                                    ${product.nutritionGrade.toUpperCase()}
                                </span>
                                <div>
                                    <p class="text-xs font-bold" style="color: #999">Nutri-Score</p>
                                    <p class="text-[10px] text-gray-600">${score}</p>
                                </div>
                            </div>
                        
                        
                        
                            <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #ee810020">
                                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style="background-color: #ee8100">
                                    3
                                </span>
                                <div>
                                    <p class="text-xs font-bold" style="color: #ee8100">NOVA</p>
                                    <p class="text-[10px] text-gray-600">${nova}</p>
                                </div>
                            </div>
                        
                    </div>
                </div>
                <button class="close-product-modal text-gray-400 hover:text-gray-600">
                    <i class="text-2xl" data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></i>
                </button>
            </div>
            
            <!-- Nutrition Facts -->
            <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200">
                <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i class="text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-chart-pie" data-prefix="fas" data-icon="chart-pie" role="img" viewBox="0 0 576 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"></path></svg></i>
                    Nutrition Facts <span class="text-sm font-normal text-gray-500">(per 100g)</span>
                </h3>
                
                <div class="text-center mb-4 pb-4 border-b border-emerald-200">
                    <p class="text-4xl font-bold text-gray-900">${product.nutrients.calories}</p>
                    <p class="text-sm text-gray-500">Calories</p>
                </div>
                
                <div class="grid grid-cols-4 gap-4">
                    <!-- Protein -->
<div class="text-center">
  <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
    <div class="nutrition-bar h-2 rounded-full"
         data-type="protein"
         data-value="${product.nutrients.protein}">
    </div>
  </div>
  <p class="text-lg font-bold text-emerald-600">${product.nutrients.protein}g</p>
  <p class="text-xs text-gray-500">Protein</p>
</div>

<!-- Carbs -->
<div class="text-center">
  <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
    <div class="nutrition-bar h-2 rounded-full"
         data-type="carbs"
         data-value="${product.nutrients.carbs}">
    </div>
  </div>
  <p class="text-lg font-bold text-blue-600">${product.nutrients.carbs}g</p>
  <p class="text-xs text-gray-500">Carbs</p>
</div>

<!-- Fat -->
<div class="text-center">
  <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
    <div class="nutrition-bar h-2 rounded-full"
         data-type="fat"
         data-value="${product.nutrients.fat}">
    </div>
  </div>
  <p class="text-lg font-bold text-purple-600">${product.nutrients.fat}g</p>
  <p class="text-xs text-gray-500">Fat</p>
</div>

<!-- Sugar -->
<div class="text-center">
  <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
    <div class="nutrition-bar h-2 rounded-full"
         data-type="sugar"
         data-value="${product.nutrients.sugar}">
    </div>
  </div>
  <p class="text-lg font-bold text-orange-600">${product.nutrients.sugar}g</p>
  <p class="text-xs text-gray-500">Sugar</p>
</div>

                </div>
                
                <div class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200">
                    <div class="text-center">
                        <p class="text-sm font-semibold text-gray-900">0.0g</p>
                        <p class="text-xs text-gray-500">Saturated Fat</p>
                    </div>
                    <div class="text-center">
                        <p class="text-sm font-semibold text-gray-900">${product.nutrients.fiber}g</p>
                        <p class="text-xs text-gray-500">Fiber</p>
                    </div>
                    <div class="text-center">
                        <p class="text-sm font-semibold text-gray-900">0.00g</p>
                        <p class="text-xs text-gray-500">Salt</p>
                    </div>
                </div>
            </div>
            
            <!-- Additional Info -->
            
                <div class="bg-gray-50 rounded-xl p-5 mb-6">
                    <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-list" data-prefix="fas" data-icon="list" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"></path></svg></i>
                        Ingredients
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">milk cream, cream, sugar, banana, bacteria</p>
                </div>
            
            
            
                <div class="bg-red-50 rounded-xl p-5 mb-6 border border-red-200">
                    <h3 class="font-bold text-red-700 mb-2 flex items-center gap-2">
                        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-triangle-exclamation" data-prefix="fas" data-icon="triangle-exclamation" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z"></path></svg></i>
                        Allergens
                    </h3>
                    <p class="text-sm text-red-600">en:banana,en:milk</p>
                </div>
            
            
            <!-- Actions -->
            <div class="flex gap-3">
                <button class="confirm-log-meal  flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all" data-barcode="6111242100992">
                    <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>Log This Food
                </button>
                <button class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                    Close
                </button>
            </div>
        </div>
    
            </div>`


let closeBtns = productDetail.querySelectorAll('.close-product-modal');
closeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    productDetail.classList.add('hidden');
  });
});

initNutritionBars();

}

function initNutritionBars() {
  const maxValues = {
    protein: 100,
    carbs: 100,
    fat: 100,
    sugar: 100
  };

  document.querySelectorAll('.nutrition-bar').forEach(bar => {
    const type = bar.dataset.type;
    const value = Number(bar.dataset.value) || 0;
    const max = maxValues[type];

    let  percent = calcPercent(value, max);

    bar.style.width = percent + '%';
    bar.style.transition = 'width 0.6s ease';

    if (type === 'protein') bar.classList.add('bg-emerald-500');
    if (type === 'carbs') bar.classList.add('bg-blue-500');
    if (type === 'fat') bar.classList.add('bg-purple-500');
    if (type === 'sugar') bar.classList.add('bg-orange-500');
  });
}
///////////////product category////////////////
let productCategoryList=[]
async function getProductCategory() {
    let response= await fetch('https://nutriplan-api.vercel.app/api/products/categories')
    let data= await response.json()
    productCategoryList=data.results
    displayProductCategory()
    console.log(data)
}

function displayProductCategory(){
let box=``
for(let i=2;i<12;i++){
  box+=`<button
                class="product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all"
              >
                <i class="fa-solid fa-cookie mr-1.5"></i>${productCategoryList[i].name}
              </button>`
}
document.getElementById('product-categories').innerHTML=box
}
getProductCategory()

///////////////product category btns/////////////////////
document.getElementById("product-categories").addEventListener("click", async(e) => {
   document.querySelectorAll(".product-category-btn");

  let selectedCategory = e.target.innerText.trim();
 
  let response = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${selectedCategory}`);
  let data = await response.json();
  displayProducts(data.results); 
})


///////////loading////////////
const loading = document.getElementById("app-loading-overlay");
window.addEventListener("load", () => {
  setTimeout(() => {
    hideMainLoading();
  }, 500); 
});

function showMainLoading() {
  loading.style.display = "flex";
}

function hideMainLoading() {
  loading.style.display = "none";
}




renderWeeklyOverview();
updateWeeklyStats();
