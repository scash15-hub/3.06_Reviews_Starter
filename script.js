// =============================================================
// 3.06 Reviews: Maple Street Bakery (STARTER)
// We build this together. Type each step as we go.
// =============================================================

const API =
  'https://script.google.com/macros/s/AKfycbw4ez98Qi2VqVqs2fafXMGi7kvRci2QIDX097uH8gl02T-1JR4mkNUyn8YZxFCCHnGg-g/exec'

const form = document.getElementById('review-form')
const submitButton = document.getElementById('submit-button')
const message = document.getElementById('message')
const reviewsBox = document.getElementById('reviews')
const summary = document.getElementById('summary')

// ---------------------------------------------------------------
// Helpers (already done for you)
// ---------------------------------------------------------------

// Anyone can type anything into the form, even HTML tags.
// clean() turns < and > into plain text so tags can't run on our page.
function clean(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

// 4 becomes "★★★★☆"
function stars(rating) {
  const count = Math.min(5, Math.max(0, Math.round(rating) || 0))
  return '★'.repeat(count) + '☆'.repeat(5 - count)
}

function showMessage(text, type) {
  message.textContent = text
  message.className = 'message ' + type // "success" or "error"
}

// ---------------------------------------------------------------
// STEP 1: GET the reviews
//   async function loadReviews()
// ---------------------------------------------------------------

async function loadReviews() {
  const response = await fetch(API);
  if (!response.ok) {
    throw new Error("HTTP" + response.status);
  }
  return await response.json();

}

// ---------------------------------------------------------------
// STEP 2: show the reviews on the page
//   function showReviews(reviews)
//   async function startReviews()
// ---------------------------------------------------------------



function showReviews(reviews) {
  if (!reviews.length === 0) {
    summary.textContent = "";
    reviewsBox.innerHTML = "<p>No reviews yet, please leave us one!</p>";
    return;
  }

  let total = 0
  reviews.forEach(function (review) {
    total += Number(review.rating);
  })
  const avg = (total / reviews.length).toFixed(1);
  summary.textContent =
  `${avg} out of 5 | Out of ${reviews.length} reviews`;


  //review cards
  let html = ''
  reviews.forEach(function (review) {
    html += `
    <article class="review">
      <h3> ${clean(review.name)}</h3>
      <span class="stars" aria-label="${review.rating} out of 5 stars">
        ${stars(review.rating)}
      </span>
      <p>${clean(review.comment)}</p>
      <p class="date">${new Date(review.date).toLocaleDateString()}</p>
    </article>
`
  })
  reviewsBox.innerHTML = html
};


async function startReviews() {
  reviewsBox.innerHTML = "<p>Loading reviews...</p>";
  try {
    const reviews = await loadReviews();
    showReviews(reviews);
  } catch (error) {
    console.error(error);
    reviewsBox.innerHTML = "<p>Error loading reviews.</p>";
  };
}


// ---------------------------------------------------------------
// STEP 3: POST one new review
//   async function sendReview(review)
// ---------------------------------------------------

async function sendReview(review) {
  const response = await fetch(API, {
    method: "POST",
    body: JSON.stringify(review)
  });
  if (!response.ok) {
    throw new Error("HTTP" + response.status);
  }
  const reply = await response.json();
  
  if (reply.result !== "success") {
    throw new Error(reply.message || "Sheet did not accept the review");
  }
}

// ---------------------------------------------------------------
// STEP 4: the form: check it, send it, then GET the list again
//   async function postReview(event)
// ---------------------------------------------------------------
 async function postReview(event) {
  event.preventDefault();  //stops the form from reloading the poage
  
  //the package we are sending
  const review = {
    name: document.getElementById("name").value.trim(),
    rating: document.getElementById("rating").value,
    comment: document.getElementById("comment").value.trim(),
    date: new Date().toISOString()
  };

  //if the review from is blank 
  if(review.name === "" || review.comment === "") {
    showMessage("Add your name and review first!", "error");
    return;
  }
  if (review.rating === 0) {
    showMessage("Please select a rating.", "error");
    return;
  }
  submitButton.disabled = true;
  showMessage("Sending your review...", "success");

  try {
    await sendReview(review);
    showMessage("Thanks " + review.name + " for your review!", "success");
    form.reset();
    await startReviews();
  } catch (error) {
    console.error(error);
    showMessage("Error sending review: " + error.message, "error");
  }
  submitButton.disabled = false;
}


// ---------------------------------------------------------------
// Start it up (uncomment as we finish each step)
// ---------------------------------------------------------------
startReviews();
form.addEventListener("submit", postReview);




