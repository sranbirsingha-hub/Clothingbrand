let isRegisterMode = false;

function getUrbanDB() {
    return JSON.parse(localStorage.getItem('urbanEcomDB')) || {};
}

function saveUrbanDB(db) {
    localStorage.setItem('urbanEcomDB', JSON.stringify(db));
}

function toggleLogin() {
    document.getElementById('login-panel').classList.toggle('active');
    checkLoginState();
}

function showAuthError(message) {
    const errorEl = document.getElementById('auth-error');
    errorEl.innerText = message;
    errorEl.style.display = "block";
}

function switchAuthMode() {
    isRegisterMode = !isRegisterMode;
    document.getElementById('auth-error').style.display = "none"; 
    
    document.getElementById('auth-title').innerText = isRegisterMode ? "REGISTER ACCOUNT" : "LOG IN";
    document.getElementById('auth-switch-text').innerHTML = isRegisterMode ? "Already have an account? <u style='color: black; font-weight: bold;'>LOG IN</u>" : "Need an account? <u style='color: black; font-weight: bold;'>REGISTER</u>";
    
    document.getElementById('register-fields').style.display = isRegisterMode ? "flex" : "none";
    document.getElementById('forgot-pass-link').style.display = isRegisterMode ? "none" : "block";
}

function processAuth() {
    document.getElementById('auth-error').style.display = "none"; 
    
    let email = document.getElementById('auth-email').value.toLowerCase().trim();
    let pass = document.getElementById('auth-pass').value;

    if (!email || !pass) {
        return showAuthError("INVALID: Email and Password are required.");
    }

    let db = getUrbanDB();

    if (isRegisterMode) {
        let name = document.getElementById('auth-name').value.trim();
        let phone = document.getElementById('auth-phone').value.trim();
        let address = document.getElementById('auth-address').value.trim();
        let age = document.getElementById('auth-age').value.trim();
        let gender = document.getElementById('auth-gender').value;

        if (!name || !phone || !address || !age || !gender) {
            return showAuthError("INVALID: Please fill out all registration fields.");
        }

        if (db[email]) {
            return showAuthError("INVALID: An account with this email already exists.");
        }

        db[email] = {
            fullName: name.toUpperCase(),
            password: pass,
            phone: phone,
            address: address.toUpperCase(),
            age: age,
            gender: gender.toUpperCase()
        };
        
        saveUrbanDB(db);
        localStorage.setItem("urbanActiveSession", email);

    } else {
        if (!db[email]) {
            return showAuthError("INVALID: No account found with this email.");
        }
        if (db[email].password !== pass) {
            return showAuthError("INVALID: Incorrect password.");
        }

        localStorage.setItem("urbanActiveSession", email);
    }

    document.getElementById('auth-email').value = '';
    document.getElementById('auth-pass').value = '';
    document.getElementById('auth-name').value = '';
    document.getElementById('auth-phone').value = '';
    document.getElementById('auth-address').value = '';
    document.getElementById('auth-age').value = '';
    document.getElementById('auth-gender').value = '';

    checkLoginState();
    toggleLogin(); 
}

function resetPassword() {
    let email = prompt("Enter your registered email address to reset your password:");
    if (!email) return;
    
    email = email.toLowerCase().trim();
    let db = getUrbanDB();
    
    if (db[email]) {
        let newPass = prompt("Email verified! Enter your new password:");
        if (newPass) {
            db[email].password = newPass;
            saveUrbanDB(db);
            alert("Password successfully updated. You may now log in.");
        }
    } else {
        alert("Error: We could not find an account matching that email.");
    }
}

function logout() {
    localStorage.removeItem("urbanActiveSession");
    checkLoginState();
    toggleLogin();
}

function checkLoginState() {
    let greetingEl = document.getElementById('user-greeting');
    if (!greetingEl) return; 

    let activeEmail = localStorage.getItem("urbanActiveSession");
    let db = getUrbanDB();

    if (activeEmail && db[activeEmail]) {
        let user = db[activeEmail];
        let firstName = user.fullName.split(' ')[0];
        greetingEl.innerText = `HI, ${firstName}`;
        
        let profileHTML = `
            <strong>NAME:</strong> ${user.fullName}<br>
            <strong>EMAIL:</strong> ${activeEmail}<br>
            <strong>PHONE:</strong> ${user.phone}<br>
            <strong>AGE/GENDER:</strong> ${user.age} / ${user.gender}<br>
            <br>
            <strong>DELIVERY ADDRESS:</strong><br>
            ${user.address}
        `;
        
        let displayEl = document.getElementById('user-details-display');
        if(displayEl) displayEl.innerHTML = profileHTML;

        let authForm = document.querySelector('.auth-form');
        if(authForm) authForm.style.display = "none";
        
        let loggedInView = document.getElementById('logged-in-view');
        if(loggedInView) loggedInView.style.display = "block";
        
        let authTitle = document.getElementById('auth-title');
        if(authTitle) authTitle.innerText = "MY ACCOUNT";
    } else {
        greetingEl.innerText = "LOG IN";
        
        let authForm = document.querySelector('.auth-form');
        if(authForm) authForm.style.display = "flex";
        
        let loggedInView = document.getElementById('logged-in-view');
        if(loggedInView) loggedInView.style.display = "none";
        
        isRegisterMode = false;
        
        let regFields = document.getElementById('register-fields');
        if(regFields) regFields.style.display = "none";
        
        let forgotLink = document.getElementById('forgot-pass-link');
        if(forgotLink) forgotLink.style.display = "block";
        
        let authError = document.getElementById('auth-error');
        if(authError) authError.style.display = "none";
        
        let authTitle = document.getElementById('auth-title');
        if(authTitle) authTitle.innerText = "LOG IN";
        
        let authSwitch = document.getElementById('auth-switch-text');
        if(authSwitch) authSwitch.innerHTML = "Need an account? <u style='color: black; font-weight: bold;'>REGISTER</u>";
    }
}

window.onload = () => {
    checkLoginState(); 
    
    if (typeof initPage === "function") {
        let currentUrl = window.location.href.toLowerCase();
        
        if (currentUrl.includes("womens.html")) {
            initPage('Women');
        } 
        else if (currentUrl.includes("mens.html") || currentUrl.includes("men.html")) {
            initPage('Men');
        } 
        else {
            initPage('All'); 
        }
    }
};

let cart = [];
let total = 0;

const productDatabase = [
    // WOMEN'S
    { name: "BASIC OVERSIZE SHIRT", category: "Tops", gender: "Women", price: 790, img: "images/wnshirt.jpg" },
    { name: "OVERSIZE PRINTED T-SHIRT", category: "Tops", gender: "Women", price: 590, img: "images/wnoversizeshirt.jpg" },
    { name: "Asymmetric Knit Top", category: "Tops", gender: "Women", price: 1290, img: "images/wnassy.jpg" },
    { name: "TEXTURED WRAP TOP", category: "Tops", gender: "Women", price: 1490, img: "images/wntextwrap.jpg" },
    { name: "TEXTURED JERSEY SHIRT", category: "Tops", gender: "Women", price: 1990, img: "images/wntextjersey.jpg" },
    { name: "ASYMMETRIC TUBE TOP", category: "Tops", gender: "Women", price: 2490, img: "images/wntubetop.jpg" },
    { name: "CRINKLED WRAP TOP", category: "Tops", gender: "Women", price: 2290, img: "images/wncrinwraptop.jpg" },
    { name: "SCARF-LOOK ONE-SHOULDER TOP", category: "Tops", gender: "Women", price: 1790, img: "images/wnscarf.jpg" },
    { name: "LONG T-SHIRT DRESS", category: "Dresses", gender: "Women", price: 2990, img: "images/wnlong.jpg" },
    { name: "RUCHED LINEN-BLEND DRESS", category: "Dresses", gender: "Women", price: 3490, img: "images/wmlinen.jpg" },
    { name: "A-LINE STRAPPY DRESS", category: "Dresses", gender: "Women", price: 2490, img: "images/wna.jpg" },
    { name: "RUFFLED MAXI DRESS", category: "Dresses", gender: "Women", price: 3990, img: "images/wnruffle.jpg" },
    { name: "FLARED HIGH WAIST JEANS", category: "Bottoms", gender: "Women", price: 2490, img: "images/wnflaredjean,jpg" },
    { name: "STRAIGHT HIGH JEANS", category: "Bottoms", gender: "Women", price: 2990, img: "images/wnhigh.jpg" },
    { name: "WIDE HIGH-WAIST JEANS", category: "Bottoms", gender: "Women", price: 3490, img: "images/wnwidejean.jpg" },
    { name: "BAGGY REGULAR WAIST JEANS", category: "Bottoms", gender: "Women", price: 2990, img: "images/wnbggy.jpg" },
    { name: "TEXTURED DRAWSTRING TROUSERS", category: "Bottoms", gender: "Women", price: 2290, img: "images/wntext.jpg" },
    { name: "SCARF-DETAIL TROUSERS", category: "Bottoms", gender: "Women", price: 2990, img: "images/wnscarfde.jpg" },
    { name: "WIDE CREASE-FRONT TROUSERS", category: "Bottoms", gender: "Women", price: 2490, img: "images/wnwidecre.jpg" },
    { name: "CARGO STYLE TROUSERS", category: "Bottoms", gender: "Women", price: 3490, img: "images/wncargo.jpg" },
    { name: "DENIM SKIRT", category: "Bottoms", gender: "Women", price: 2490, img: "images/wndenimskr.jpg" },
    { name: "MINI SKIRT", category: "Bottoms", gender: "Women", price: 1990, img: "images/wnmini.jpg" },
    { name: "WRAP SKIRT", category: "Bottoms", gender: "Women", price: 2990, img: "images/wnwrap.jpg" },
    { name: "SATIN SLIP SKIRT", category: "Bottoms", gender: "Women", price: 2290, img: "images/wnsatinskr.jpg" },
    { name: "CLASSIC DENIM SHORTS", category: "Bottoms", gender: "Women", price: 1490, img: "images/wncldenim.jpg" },
    { name: "PATTERNED SHORTS", category: "Bottoms", gender: "Women", price: 1990, img: "images/wnpat.jpg" },
    { name: "TENNIS SKIRT", category: "Bottoms", gender: "Women", price: 2290, img: "images/wntennis.jpg" },
    { name: "REGULAR FIT SPORT SWEATSHORTS", category: "Bottoms", gender: "Women", price: 1290, img: "images/wnregfit.jpg" },
    { name: "DENIM JACKET", category: "Outerwear", gender: "Women", price: 4990, img: "images/wndenimjack.jpg" },
    { name: "LEATHER JACKET", category: "Outerwear", gender: "Women", price: 3990, img: "images/wnleather.jpg" },
    { name: "CROPPED MOTO JACKET", category: "Outerwear", gender: "Women", price: 4490, img: "images/wnmoto.jpg" },
    { name: "PUFFER JACKET", category: "Outerwear", gender: "Women", price: 5490, img: "images/wnpuffer.jpg" },
    { name: "CLASSIC TRENCH COAT", category: "Outerwear", gender: "Women", price: 7990, img: "images/wntrench.jpg" },
    { name: "WAXED COAT", category: "Outerwear", gender: "Women", price: 8990, img: "images/wnwaxed.jpg" },
    { name: "BELTED MAXI COAT", category: "Outerwear", gender: "Women", price: 6990, img: "images/wnmaxi.jpg" },
    { name: "HANDMADE WOOL-BLEND COAT", category: "Outerwear", gender: "Women", price: 9990, img: "images/wnwool.jpg" },
    { name: "SHACKET", category: "Outerwear", gender: "Women", price: 4990, img: "images/wnshacket.jpg" },
    { name: "DENIM SHACKET", category: "Outerwear", gender: "Women", price: 4490, img: "images/wndenimshacket.jpg" },
    { name: "PILE JACKET", category: "Outerwear", gender: "Women", price: 2490, img: "images/wnpile.jpg" },
    { name: "V-NECK PULLOVER", category: "Knitwear", gender: "Women", price: 2990, img: "images/wnvneck.jpg" },
    { name: "RIBBED MOCK NECK", category: "Knitwear", gender: "Women", price: 2490, img: "images/wnmock.jpg" },
    { name: "FINE-KNIT CARDIGEN", category: "Knitwear", gender: "Women", price: 3990, img: "images/wnfineknit.jpg" },
    { name: "OVERSIZED BOAT-NECK JUMPER", category: "Knitwear", gender: "Women", price: 2490, img: "images/wnboat.jpg" },
    { name: "RIB-KNIT CARDIGEN", category: "Knitwear", gender: "Women", price: 4490, img: "images/wnrib.jpg" },
    { name: "OVERSIZED JUMPER", category: "Knitwear", gender: "Women", price: 2990, img: "images/wnoverjump.jpg" },
    { name: "OVERSIZED SWEATSHIRT", category: "Knitwear", gender: "Women", price: 1990, img: "images/wnovrsweat.jpg" },
    { name: "PRINT-MOTIF SWEATSHIRT", category: "Knitwear", gender: "Women", price: 2290, img: "images/wnmotif.jpg" },
    { name: "COLLARED SWEATSHIRT", category: "Knitwear", gender: "Women", price: 2490, img: "images/wncollared.jpg" },
    { name: "ZIP-THROUGH HOODIE", category: "Knitwear", gender: "Women", price: 2990, img: "images/wnzip.jpg" },
    { name: "OVERSIZED HOODIE", category: "Knitwear", gender: "Women", price: 2490, img: "images/wnoverhoodie.jpg" },
    { name: "HOODIE", category: "Knitwear", gender: "Women", price: 2290, img: "images/wnhoodie.jpg" },
    { name: "SHORT-ZIP HOODIE", category: "Knitwear", gender: "Women", price: 2790, img: "images/wnshort.jpg" },

    // MEN'S
    { name: "LOOSE FIT PRINTED T-SHIRT", category: "Tops", gender: "Men", price: 790, img: "images/loosefit.jpg" },
    { name: "OVERSIZED FIT T-SHIRT", category: "Tops", gender: "Men", price: 1290, img: "images/oversize.jpg" },
    { name: "SLIM FIT POLO SHIRT", category: "Tops", gender: "Men", price: 1490, img: "images/polo.jpg" },
    { name: "OVERSIZED FIT LONG-SLEEVE JERSEY TOP", category: "Tops", gender: "Men", price: 1990, img: "images/jersey.jpg" },
    { name: "3-PACK REGULAR FIT T-SHIRTS", category: "Tops", gender: "Men", price: 2490, img: "images/3.jpg" },
    { name: "RELAXED RESORT SHIRT", category: "Tops", gender: "Men", price: 2290, img: "images/resort.jpg" },
    { name: "BRUSHED FLANNEL SHIRT", category: "Tops", gender: "Men", price: 2990, img: "images/flannel.jpg" },
    { name: "DENIM WORK SHIRT", category: "Tops", gender: "Men", price: 3490, img: "images/denim.jpg" },
    { name: "REGULAR JEANS", category: "Bottoms", gender: "Men", price: 4490, img: "images/regular.jpg" },
    { name: "LOOSE STRAIGHT JEANS", category: "Bottoms", gender: "Men", price: 3490, img: "images/loosejeans.jpg" },
    { name: "BAGGY JEANS", category: "Bottoms", gender: "Men", price: 3990, img: "images/baggyjeans.jpg" },
    { name: "RELAXED JEANS", category: "Bottoms", gender: "Men", price: 3490, img: "images/relaxedjeans.jpg" },
    { name: "REGULAR FIT LINEN-BLEND TROUSERS", category: "Bottoms", gender: "Men", price: 2490, img: "images/regulartrouser.jpg" },
    { name: "LOOSE FIT LINEN-BLEND TROUSERS", category: "Bottoms", gender: "Men", price: 4990, img: "images/loosetrouser.jpg" },
    { name: "CARGO PARACHUTE PANTS", category: "Bottoms", gender: "Men", price: 3490, img: "images/cargo.jpg" },
    { name: "REGULAR FIT SHORTS", category: "Bottoms", gender: "Men", price: 1490, img: "images/regularshorts.jpg" },
    { name: "LINEN-BLEND RESORT SHORTS", category: "Bottoms", gender: "Men", price: 1990, img: "images/resortshorts.jpg" },
    { name: "RELAXED FIT LINEN-BLEND SHORTS", category: "Bottoms", gender: "Men", price: 1290, img: "images/linenshorts.jpg" },
    { name: "DENIM SHORTS", category: "Bottoms", gender: "Men", price: 1790, img: "images/denimshorts.jpg" },
    { name: "LEATHER JACKET", category: "Outerwear", gender: "Men", price: 5990, img: "images/leatherjacket.jpg" },
    { name: "BOMBER JACKET", category: "Outerwear", gender: "Men", price: 4490, img: "images/bomber.jpg" },
    { name: "VINTAGE DENIM JACKET", category: "Outerwear", gender: "Men", price: 3990, img: "images/vintage.jpg" },
    { name: "WORKWEAR JACKET", category: "Outerwear", gender: "Men", price: 5490, img: "images/workwear.jpg" },
    { name: "DENIM JACKET", category: "Outerwear", gender: "Men", price: 8990, img: "images/denimjacket.jpg" },
    { name: "CLASSIC TRENCH COAT", category: "Outerwear", gender: "Men", price: 7990, img: "images/trenchcoat.jpg" },
    { name: "DOUBLE-BREASTED COAT", category: "Outerwear", gender: "Men", price: 6990, img: "images/doublecoat.jpg" },
    { name: "MAC-STYLE COAT", category: "Outerwear", gender: "Men", price: 9990, img: "images/maccoat.jpg" },
    { name: "SLIM FIT SUIT BLAZER", category: "Outerwear", gender: "Men", price: 6990, img: "images/slimblazzer.jpg" },
    { name: "REGULAR FIT DOUBLE-BREASTED JACKET", category: "Outerwear", gender: "Men", price: 5490, img: "images/doublejacket.jpg" },
    { name: "CHUNKY CABLE KNIT", category: "Knitwear", gender: "Men", price: 4490, img: "images/chunkyknit.jpg" },
    { name: "MOCK-NECK PULLOVER", category: "Knitwear", gender: "Men", price: 2990, img: "images/mockneck.jpg" },
    { name: "FINE-KNIT SWEATER", category: "Knitwear", gender: "Men", price: 2490, img: "images/fineknit.jpg" },
    { name: "CLASSIC CARDIGEN", category: "Knitwear", gender: "Men", price: 3490, img: "images/classiccardi.jpg" },
    { name: "ZIP-THROUGH KNIT CARDIGEN", category: "Knitwear", gender: "Men", price: 3990, img: "images/zipcardigen.jpg" },
    { name: "RIBBED WOOL CARDIGEN", category: "Knitwear", gender: "Men", price: 5490, img: "images/wool.jpg" },
    { name: "FRENCH TERRY SWEATSHIRT", category: "Knitwear", gender: "Men", price: 1990, img: "images/french.jpg" },
    { name: "GRAPHIC PRINT SWEATSHIRT", category: "Knitwear", gender: "Men", price: 2290, img: "images/grapsweat.jpg" },
    { name: "QUARTER-ZIP SWEATSHIRT", category: "Knitwear", gender: "Men", price: 2990, img: "images/zipsweat.jpg" },
    { name: "HEAVYWEIGHT ZIP HOODIE", category: "Knitwear", gender: "Men", price: 2990, img: "images/heavyweight.jpg" },
    { name: "WASHED LOUNGE HOODIE", category: "Knitwear", gender: "Men", price: 2790, img: "images/lounge.jpg" },
    { name: "GRAPHIC PRINT HOODIE", category: "Knitwear", gender: "Men", price: 3490, img: "images/graphoodie.jpg" }
];

// LOGIC
let currentPageMode = 'All'; 
let currentCategory = 'All';

function toggleCart() {
    document.getElementById('cart-panel').classList.toggle('active');
}

function addToCart(itemName, itemPrice) {
    cart.push({ name: itemName, price: itemPrice });
    total += itemPrice;
    updateCartUI();
    document.getElementById('cart-panel').classList.add('active');
}

function updateCartUI() {
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = ''; 
    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${item.name}</span> <span>₹${item.price.toLocaleString('en-IN')}</span>`;
        cartList.appendChild(li);
    });
    document.getElementById('cart-total').textContent = total.toLocaleString('en-IN');
    document.getElementById('cart-count').textContent = cart.length;
}

function checkout() {
    if(cart.length === 0) { 
        return alert("Your bag is empty."); 
    } 

    let activeEmail = localStorage.getItem("urbanActiveSession");
    if (!activeEmail) {
        alert("SECURITY: You must be logged in to proceed to checkout.");
        toggleCart();  
        toggleLogin(); 
        return;
    }

    localStorage.setItem("urbanCart", JSON.stringify(cart));
    localStorage.setItem("urbanTotal", total);

    window.location.href = "checkout.html";
}

function initPage(mode) {
    currentPageMode = mode;
    renderGrid();
}

function filterByCategory() {
    currentCategory = document.getElementById('category-dropdown').value;
    renderGrid();
}

function renderGrid() {
    const grid = document.getElementById('product-grid');
    if(!grid) return; 
    grid.innerHTML = ''; 

    let filteredData = productDatabase.filter(product => {
        let pageMatch = false;
        if (currentPageMode === 'Men') {
            pageMatch = product.gender === 'Men'; 
        } else if (currentPageMode === 'Women') {
            pageMatch = product.gender === 'Women'; 
        }
        else if (currentPageMode === 'All') {
            pageMatch = true; 
        }
        let categoryMatch = (currentCategory === 'All') || (product.category === currentCategory);
        return pageMatch && categoryMatch;
    });

    filteredData.forEach((product) => {
        let cardHTML = `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <div class="product-info">
                    <div class="info-top-row">
                        <h3 class="product-name">${product.name}</h3>
                        <button class="add-icon-btn" onclick="addToCart('${product.name}', ${product.price})">+</button>
                    </div>
                    <p class="product-price">₹ ${product.price.toLocaleString('en-IN')}.00</p>
                </div>
            </div>
        `;
        grid.innerHTML += cardHTML;
    });
}