document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('.faq-icon');

            // Toggle active class
            question.classList.toggle('active');

            // Toggle answer visibility
            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.textContent = '×'; // Change to close icon
            } else {
                answer.style.maxHeight = 0;
                icon.textContent = '+'; // Change back to plus
            }

            // Close other items (optional, for accordion behavior)
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.nextElementSibling.style.maxHeight = 0;
                    otherQuestion.querySelector('.faq-icon').textContent = '+';
                }
            });
        });
    });
});
