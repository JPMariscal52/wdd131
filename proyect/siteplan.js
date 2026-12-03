// Last modified date
const currentYearElement = document.querySelector("#currentyear");
const lastModifiedElement = document.querySelector("#lastModified");

const today = new Date();
currentYearElement.textContent = today.getFullYear();
lastModifiedElement.textContent = `Last Modification: ${document.lastModified}`;