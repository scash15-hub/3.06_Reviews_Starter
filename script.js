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
function clean (text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

// 4 becomes "★★★★☆"
function stars (rating) {
  const count = Math.min(5, Math.max(0, Math.round(rating) || 0))
  return '★'.repeat(count) + '☆'.repeat(5 - count)
}

function showMessage (text, type) {
  message.textContent = text
  message.className = 'message ' + type // "success" or "error"
}

// ---------------------------------------------------------------
// STEP 1: GET the reviews
//   async function loadReviews()
// ---------------------------------------------------------------
async function loadReviews () {
  const response = await fetch(API)
  if (!response.ok) {
    throw new Error('HTTP' + response.status)
  }
  return await response.json()
}

// ---------------------------------------------------------------
// STEP 2: show the reviews on the page
//   function showReviews(reviews)
//   async function startReviews()
// ---------------------------------------------------------------
function showReviews (reviews) {
  if (reviews.length === 0) {
    summary.textContent = ''
    reviewsBox.innerHTML = '<p>Be the first to leave a review!</p>'
    return
  }

  //avg rating
  let total = 0
  reviews.forEach(function (review) {
    total = review + review.rating
  })
  const avg = (total / reviews.length).toFixed(1)
  summary.textContent =
    average + 'out of 5 ||' + 'Out of' + reviews.length + ' reviews'
}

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
      <p class="date">${date(review.date)}</p>
    </article>
`
})
reviewsBox.innerHTML = html

// ---------------------------------------------------------------
// STEP 3: POST one new review
//   async function sendReview(review)
// ---------------------------------------------------------------

// ---------------------------------------------------------------
// STEP 3: POST one new review
//   async function sendReview(review)
// ---------------------------------------------------------------

// ---------------------------------------------------------------
// STEP 4: the form: check it, send it, then GET the list again
//   async function postReview(event)
// ---------------------------------------------------------------

// ---------------------------------------------------------------
// Start it up (uncomment as we finish each step)
// ---------------------------------------------------------------
startReviews()
form.addEventListener('submit', postReview)
