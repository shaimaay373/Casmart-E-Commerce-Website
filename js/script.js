

'use strict';

function updateOrderCount(orderItem) {
  const counterElement = orderItem.querySelector('.counter span');
  if (!counterElement) {
    console.error("Counter element not found!");
  
    return;// 
  } 
  let currentCount = parseInt(counterElement.textContent, 10) || 0;
  currentCount++;
  counterElement.textContent = currentCount;
}

const orderNowButtons = document.querySelectorAll('.card-action-btn');
orderNowButtons.forEach(button => {
  button.addEventListener('click', function() {
    const orderItem = this.closest('.product-card');
    if (!orderItem) {
        console.error("product menu card not found!");
        return;
    }
    updateOrderCount(orderItem);
  });
});

window.addEventListener('load', function() {
    const counterElements = document.querySelectorAll('.counter span');
    counterElements.forEach(counter => {
        counter.textContent = 0;
    });
});


