//Reference: https://youtu.be/9n98o44tgAc?si=-HEr7gtLjOwSsphl
// API docs: https://www.themealdb.com/documentation#authentication

// Last validated: 11/20

const apiBase = "themealdb.com/api/json/v2/1/";

const searchForm = document.getElementById("searchForm");
const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");

const recipesContainer = document.getElementById('recipesContainer');

const recipeTitle = document.getElementById('recipeTitle');
const recipeImage = document.getElementById('recipeImage');
const recipeIngredients = document.getElementById("recipeIngredients");
const recipeInstructions = document.getElementById('recipeInstructions');
const closeButton = document.getElementById('closeButton');

//jQuery document.ready function: code inside will run when the document and DOM are loaded 
$(document).ready(function (){
  //console.log("ready!")

  $(searchForm).on('submit', async function (e) {
     e.preventDefault();
    const searchTerm = searchInput.value.trim();
    if(searchTerm !== ''){
      await searchRecipes(searchTerm);
  }
});

//Search handler function for TheMealDB -- searching the recipes in TheMealDB
async function searchRecipes(searchTerm){
  //try/catch/finally structure handles errors by running the first block first, then the second to catch errors, then the third
  try{
    const response = await fetch(`https://themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`)
    const data = await response.json();
    //console.log(data, response);
    recipes = data.meals || []; //if the API query fails, recipes will become undefined. With the OR statement, if a query fails it defaults to empty array
    //console.log(recipes);
    //Pass recipe array to structuring and formatting function to read data
    renderRecipes(recipes);
  }catch (error){
    console.warn("Some error occurred", error);
  }finally{
    //once everything is done, resolve loading indicator
  }
}

//Match ingredient and amount keys by number
function ingredientListFormatter(recipe) {
  // Interpret and format the ingredients for each recipe in search results
      //For each recipe, iterate through 
      // get the ingredients: keys strIngredient# numbers 1-20 and strMeasure# numbers 1-20 with ingredient and measure associated by number in key
      const ingredientList = [];
      const recipeID = recipe[`idMeal`];
      const listObject = {
        id: recipeID,
        listArray: ingredientList
      };
      //console.log(listObject);

      //Instead of an array, create an object where the first property is the recipe name and recipe id
        for (let i = 1; i <= 20; i++){
        //iterate through the keys
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];
        //console.log(measure, ingredient);

        var fullIngredient = measure + " " + ingredient;
      
        ingredientList.push(fullIngredient);
      
        
        //console.log(ingredientList);
      };
    //console.log(ingredientList);
    return listObject;
    
};


//Function to read through and render recipes
function renderRecipes(recipes){
  recipesContainer.innerHTML = ""; //Clear the container of any previous search results
  if(recipes.length > 0){ //Check that the storage array contains results from API
    recipes.forEach(recipe => { //Iterate through the results
      
      //console.log(recipe);

      const ingredients = ingredientListFormatter(recipe);
      //console.log(ingredients);

  


      //Generate a recipe card for each recipe
      //data-recipe-id follows standard formatting of lowercase with -id at end
      const recipeCard = ` 
        <div class="recipe-card" data-recipe-id="${recipe.idMeal}">
          <div class="recipe-card-details"
            <h2 class="recipe-title card-top-line">${recipe.strMeal}</h2>
            <button class="add-to-button card-top-line" id="save-recipe">Save Recipe</button>
            <h3 class="country card-top-line">${recipe.strCountry}</h3>
            <img src=${recipe.strMealThumb} alt=${recipe.strMeal}>
            <p class="list-label">Ingredients:</p>
            <ul class="ingredientsUL">
              <li class="ingredientsLI">
  
              </li>
            </ul>
            <p class="recipe-instructions rec-details">${recipe.strInstructions}</p>
            </div>
        </div>
      `; //Closing semicolon of recipeCard

      //Add ingredients formatted as a list prior to adding the card to the document

      if (ingredients.id === recipe.idMeal) {
        //if the ingredient list id matches the recipe id

        const ingredArray = ingredients.listArray;
        //console.log(ingredArray);

      
        for (let i=0; i < ingredArray.length; i++){
          //console.log(ingredArray[i]);
          
          $('.ingredientsUL').append("<li>" + ingredArray[i] + "</li>");
          
        };
        //within the ingredientList array inside the object ingredients,
        //iterate through array 
        //all arrays are 20 items long because the maximum number of ingredients in API return recipes is 20
        //for (const item of ingredients.ingredientList){
          //console.log(item);
        //}

        //create a list item for each array item that is not null or empty

      };
      
      /*ingredients.forEach(function(item){
        $('.ingredientsUL').append('<li>' + item + '</li>');
      }); */

      
      recipesContainer.innerHTML += recipeCard; //Add each recipe card with content to the HTML of recipesContainer
      //for styling: the recipe cards are in the recipesContainer element

      //Image addresses are working
      //console.log(recipe.strMealThumb);


    });
    
  }
}


//Change content of onclick to render when the card loads instead of when the card is clicked

//View recipe details when card is clicked
//Event listener for recipe card click
$(recipesContainer).on("click", function(e){
  console.log(e.target);
  const recipeCard = e.target.closest(".recipe-card"); //look for the element with the class recipe-card closest to the click
  if(recipeCard){
    const recipeId = recipeCard.dataset.recipeId;
    //console.log(recipeId);
    //array.find 
    //arrow function to access the idMeal key in the array storing the API return if the idMeal value exactly matches the recipeID variable
    const recipe = recipes.find(recipe => recipe.idMeal === recipeId)
    //console.log(recipe);
    //openRecipeDetails(recipe);
    
  }
})

//Create storage for ingredients




/* Side Menu for Display Options */

/* Event Listener for Opening Sidebar */
const sidebarButton = document.getElementById("sidebutton");
const sideNavBlock = document.getElementById("sidenav");

$(sidebarButton).on("click", function(e){
    sideNavBlock.style.width = "25%";

});


// Event Listener for Closing Sidebar
const closeSideBtn = document.getElementsByClassName("closebtn");

$(closeSideBtn).on("click", function(e){
    sideNavBlock.style.width = "0px";
});





/*
//function to open recipe details
function openRecipeDetails(recipe) {
  // Access keys of relevant information and assign them to elements of the on-click view
  recipeTitle.textContent = recipe.strMeal;
  recipe.src = recipe.strMealThumb;
  recipeImage.alt = recipe.strMeal;

  //Clear ingredients and instructions so the information resets between recipes
  recipeIngredients.innerHTML = "";
  recipeInstructions.textContent = "";

  // render ingredients 
  // get the ingredients: keys strIngredient# numbers 1-20 and strMeasure# numbers 1-20 with ingredient and measure associated by number in key
  for (let i = 1; i <= 20; i++){
    //iterate through the keys

    // within the recipe passed to the function, the value of ingredient is each strIngredient#
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    console.log(ingredient, measure);
    //if ingredient and measure both contain a value
    if (ingredient && measure){
      //create a list item to contain the ingredient
      const ingredListItem = document.createElement("li");
      // add ingredient and measure to list item created for it as text content
      ingredListItem.textContent = `${measure} - ${ingredient}`;
      //Append the ingredient with measure as a child of the overall list of ingredients 
      recipeIngredients.appendChild(ingredListItem);
    }
  }
}
*/


//end of document.ready
});