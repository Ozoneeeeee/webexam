// Get all FAQ items
const faqItems = document.querySelectorAll(".faq-item")

// Add click event listener to each FAQ question
faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question")

  question.addEventListener("click", () => {
    // Toggle active class on clicked item
    item.classList.toggle("active")

    // Optional: Close other items when one is opened (accordion behavior)
    // Uncomment the lines below if you want only one item open at a time
    /*
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        */
  })
})
