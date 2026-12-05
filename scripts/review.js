const reviewCountKey = "review-counter";
const reviewCountElement = document.querySelector("#review-count");

if (window.location.search.length > 1) {
    let reviewCount = Number(localStorage.getItem(reviewCountKey)) || 0;
    reviewCount += 1;
    localStorage.setItem(reviewCountKey, reviewCount);
    reviewCountElement.textContent = reviewCount;
} else {
    reviewCountElement.textContent = Number(localStorage.getItem(reviewCountKey)) || 0;
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#last-modified").textContent = document.lastModified;
