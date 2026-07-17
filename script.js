const countdownDate = new Date().getTime() + (60 * 24 * 60 * 60 * 1000);

const updateCountdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(updateCountdown);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
    }
}, 1000);


function beliTiketCepat() {
    alert("Tiket anda berjaya dimasukkan ke dalam rekod tempahan! Sila daftar butiran pembayaran.");
}


let cart = [];

function adjustQty(productId, change) {
    const qtyElement = document.getElementById(`qty-${productId}`);
    let currentQty = parseInt(qtyElement.innerText);
    currentQty += change;
    
    if (currentQty < 1) currentQty = 1; 
    qtyElement.innerText = currentQty;
}

function addToCart(productId) {
    const productCard = document.querySelector(`.product-card[data-id="${productId}"]`);
    const name = productCard.getAttribute('data-name');
    const price = parseFloat(productCard.getAttribute('data-price'));
    const qty = parseInt(document.getElementById(`qty-${productId}`).innerText);

    const existingItemIndex = cart.findIndex(item => item.id === productId);

    if (existingItemIndex > -1) {
        
        cart[existingItemIndex].qty += qty;
    } else {
       
        cart.push({
            id: productId,
            name: name,
            price: price,
            qty: qty
        });
    }


    document.getElementById(`qty-${productId}`).innerText = "1";

    
    renderCart();
}


function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}


function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = ''; 

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="empty-cart-msg">Troli anda kosong.</p>';
        document.getElementById('subtotal').innerText = 'RM0.00';
        document.getElementById('shipping').innerText = 'RM0.00';
        document.getElementById('total-price').innerText = 'RM0.00';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        const itemHTML = `
            <div class="cart-item">
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name} (x${item.qty})</span>
                    <span class="cart-item-price">RM${itemTotal.toFixed(2)}</span>
                </div>
                <button class="btn-remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartContainer.innerHTML += itemHTML;
    });

    
    const shipping = 4.90; 
    const total = subtotal + shipping;

    
    document.getElementById('subtotal').innerText = `RM${subtotal.toFixed(2)}`;
    document.getElementById('shipping').innerText = `RM${shipping.toFixed(2)}`;
    document.getElementById('total-price').innerText = `RM${total.toFixed(2)}`;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Troli belanja anda kosong. Sila tambah barang di SHOP terlebih dahulu!");
        return;
    }

  
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    
   
    alert(`Your payment is done via ${selectedPayment}. Terima kasih kerana membeli-belah dengan Gema Kota!`);
    
  
    cart = [];
    renderCart();
}



function submitFeedback() {
    const email = document.getElementById('email-input').value;
    const feedback = document.getElementById('feedback-input').value;

    if (!email || !feedback) {
        alert("Sila isi e-mel dan ruangan maklum balas sebelum menghantar.");
        return;
    }

    alert("Maklum balas anda telah berjaya dihantar. Terima kasih atas sokongan!");
    

    document.getElementById('email-input').value = '';
    document.getElementById('feedback-input').value = '';
}