
   
        // Image Gallery functionality
        function changeImage(src) {
            document.getElementById('mainImage').src = src;
            
            // Update active thumbnail
            const thumbnails = document.querySelectorAll('.thumbnail');
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            event.currentTarget.classList.add('active');
        }

        // Variant selection
        function selectVariant(element, variant) {
            const options = element.parentElement.querySelectorAll('.variant-option');
            options.forEach(opt => opt.classList.remove('selected'));
            element.classList.add('selected');
            console.log('Selected variant:', variant);
        }

        function selectColor(element, color) {
            const options = element.parentElement.querySelectorAll('.color-option');
            options.forEach(opt => opt.classList.remove('selected'));
            element.classList.add('selected');
            console.log('Selected color:', color);
            
            // Update main image to show selected color
            const mainImage = document.getElementById('mainImage');
            const currentSrc = mainImage.src;
            const newSrc = currentSrc.replace(/(color=)[^&]+/, '$1' + color.toLowerCase());
            mainImage.src = newSrc;
        }

        // Quantity control
        function changeQuantity(delta) {
            const input = document.getElementById('quantity');
            let value = parseInt(input.value);
            value = Math.max(1, Math.min(10, value + delta));
            input.value = value;
        }

        // Cart and purchase functionality
        function addToCart() {
            const quantity = document.getElementById('quantity').value;
            const selectedColor = document.querySelector('.color-option.selected').title;
            const selectedSize = document.querySelector('.variant-option.selected').textContent;
            
            alert(`Added to cart: ${quantity} x Premium Wireless Headphones Pro X\nColor: ${selectedColor}\nSize: ${selectedSize}`);
            
            // Update cart count
            const cartIcon = document.querySelector('.cart-icon');
            const currentCount = parseInt(cartIcon.textContent.match(/\d+/)[0]);
            cartIcon.textContent = `🛒 Cart (${currentCount + parseInt(quantity)})`;
        }

        function buyNow() {
            const quantity = document.getElementById('quantity').value;
            const selectedColor = document.querySelector('.color-option.selected').title;
            const selectedSize = document.querySelector('.variant-option.selected').textContent;
            
            alert(`Proceeding to checkout: ${quantity} x Premium Wireless Headphones Pro X\nColor: ${selectedColor}\nSize: ${selectedSize}`);
        }

        // Input validation
        document.getElementById('quantity').addEventListener('change', function() {
            let value = parseInt(this.value);
            if (isNaN(value) || value < 1) {
                this.value = 1;
            } else if (value > 10) {
                this.value = 10;
            }
        });

        // Smooth scrolling for navigation
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            console.log('E-commerce product page loaded');
        });
