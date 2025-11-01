/**
 * Create a CRD application (with/without the update)
 * use fetch and async/wait to interact with the API
 * use a form to create/post new entities
 * build a way for users to delete entities
 * include a way to get entities from the API and display then
 * use Bootstrap and/or CSS to style your project
 */

   // Base URL 
const API_URL = "http://localhost:3000/catalog";

  // get elements from html
const pursesList = document.getElementById("purses-list");
const catalogForm = document.getElementById("catalog-form");
const newPurseInput = document.getElementById("new-purse");
const newDesignerInput = document.getElementById("new-designer");

 
  // Get purses from the json file and load them to the page
async function loadCatalog() {
    try {
      // GET request to get catalog
      const res = await fetch(API_URL);
      const catalog = await res.json();

      // Load each purse
      catalog.forEach(purse => addCatalog(purse));
    } 
    catch (error) {
      console.error("Error loading catalog:", error);
    }
  }
  /**
   * Create a new <li> element for a purse and add it to the catalog.
   */
  function addCatalog(purse) {
    const li = document.createElement("li");

    // inner HTML with purse name and a delete button
    li.innerHTML = `
      <span>${purse.name}</span>
      <span>${purse.designer}</span>
      <button class="delete-btn" data-id="${purse.id}">Delete</button>
    `;

    // Add the new list item to the list
    pursesList.appendChild(li);
  }

    // Send a POST request to create a new purse
    // and add new purse to the page
   
  catalogForm.addEventListener("submit", async (e) => {
    e.preventDefault(); 

    const name = newPurseInput.value.trim(); // user input and trim whitespace
    const designer = newDesignerInput.value.trim(); // user input and trim whitespace
    if (!name) return; // If input is empty, do nothing

    try {
      // Send POST request to create a new purse on the server
      const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ name, designer}),
        headers: { "Content-type": "application/json; charset=UTF-8" }
      });

      const newPurse = await res.json(); 

      addCatalog(newPurse); // Add the new purse 
      newPurseInput.value = ""; 
      newDesignerInput.value = ""; 
    } catch (error) {
      console.error("Error adding purse:", error);
    }
  });

  

 //Delete button clicked
  pursesList.addEventListener("click", async (e) => {
    // Check if the clicked element is a delete button
    if (e.target.classList.contains("delete-btn")) {
      const id = e.target.getAttribute("data-id"); // Get the id of the purse to delete

      try {
        // Send DELETE request to remove the purse 
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });

        // Remove the corresponding <li> element from the page
        e.target.parentElement.remove();
      } catch (error) {
        console.error("Error deleting purse:", error);
      }
    }
  });

  // When the program starts, it loads purse catalog

loadCatalog();

