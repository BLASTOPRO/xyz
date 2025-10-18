// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Section elements
    const homeSection = document.querySelector('.payment-methods');
    const aboutSection = document.querySelector('.about-me');
    const upiSection = document.querySelector('.upi-payment');
    const cryptoSection = document.querySelector('.crypto-payment');
    const usdtSection = document.querySelector('.usdt-payment');
    const btcSection = document.querySelector('.btc-payment');
    
    // Navigation buttons
    const homeBtn = document.getElementById('home-btn');
    const aboutMeBtn = document.getElementById('about-me-btn');
    const backToHomeFromAbout = document.getElementById('back-to-home-from-about');
    
    // Payment method buttons
    const upiPaymentBtn = document.getElementById('upi-payment-btn');
    const cryptoPaymentBtn = document.getElementById('crypto-payment-btn');
    
    // Crypto buttons
    const usdtPaymentBtn = document.getElementById('usdt-payment-btn');
    const btcPaymentBtn = document.getElementById('btc-payment-btn');
    
    // Back buttons
    const backToMethodsFromUpi = document.getElementById('back-to-methods-from-upi');
    const backToMethodsFromCrypto = document.getElementById('back-to-methods-from-crypto');
    const backToCryptoFromUsdt = document.getElementById('back-to-crypto-from-usdt');
    const backToCryptoFromBtc = document.getElementById('back-to-crypto-from-btc');
    
    // Copy buttons
    const copyUpiBtn = document.getElementById('copy-upi-btn');
    const copyUsdtBtn = document.getElementById('copy-usdt-btn');
    const copyBtcBtn = document.getElementById('copy-btc-btn');
    
    // Show home section and hide others
    function showHome() {
        homeSection.style.display = 'block';
        aboutSection.style.display = 'none';
        upiSection.style.display = 'none';
        cryptoSection.style.display = 'none';
        usdtSection.style.display = 'none';
        btcSection.style.display = 'none';
    }
    
    // Show about section
    function showAbout() {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'block';
        upiSection.style.display = 'none';
        cryptoSection.style.display = 'none';
        usdtSection.style.display = 'none';
        btcSection.style.display = 'none';
    }
    
    // Show UPI payment section
    function showUpiPayment() {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'none';
        upiSection.style.display = 'block';
        cryptoSection.style.display = 'none';
        usdtSection.style.display = 'none';
        btcSection.style.display = 'none';
    }
    
    // Show crypto payment section
    function showCryptoPayment() {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'none';
        upiSection.style.display = 'none';
        cryptoSection.style.display = 'block';
        usdtSection.style.display = 'none';
        btcSection.style.display = 'none';
    }
    
    // Show USDT payment section
    function showUsdtPayment() {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'none';
        upiSection.style.display = 'none';
        cryptoSection.style.display = 'none';
        usdtSection.style.display = 'block';
        btcSection.style.display = 'none';
    }
    
    // Show BTC payment section
    function showBtcPayment() {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'none';
        upiSection.style.display = 'none';
        cryptoSection.style.display = 'none';
        usdtSection.style.display = 'none';
        btcSection.style.display = 'block';
    }
    
    // Copy text to clipboard
    function copyToClipboard(text, button) {
        navigator.clipboard.writeText(text).then(() => {
            // Change button text temporarily
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Copied!';
            button.classList.add('copied');
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy text. Please copy manually.');
        });
    }
    
    // Event listeners for navigation
    homeBtn.addEventListener('click', showHome);
    aboutMeBtn.addEventListener('click', showAbout);
    backToHomeFromAbout.addEventListener('click', showHome);
    
    // Event listeners for payment methods
    upiPaymentBtn.addEventListener('click', showUpiPayment);
    cryptoPaymentBtn.addEventListener('click', showCryptoPayment);
    
    // Event listeners for crypto options
    usdtPaymentBtn.addEventListener('click', showUsdtPayment);
    btcPaymentBtn.addEventListener('click', showBtcPayment);
    
    // Event listeners for back buttons
    backToMethodsFromUpi.addEventListener('click', showHome);
    backToMethodsFromCrypto.addEventListener('click', showHome);
    backToCryptoFromUsdt.addEventListener('click', showCryptoPayment);
    backToCryptoFromBtc.addEventListener('click', showCryptoPayment);
    
    // Event listeners for copy buttons
    copyUpiBtn.addEventListener('click', () => {
        copyToClipboard('sarayu2000@fam', copyUpiBtn);
    });
    
    copyUsdtBtn.addEventListener('click', () => {
        copyToClipboard('0x8edb77912b9c76b63251188395930519c430fe58', copyUsdtBtn);
    });
    
    copyBtcBtn.addEventListener('click', () => {
        copyToClipboard('12Yk3LPPFCVmJBbtQrgK2PfRgcH1nhDNft', copyBtcBtn);
    });
    
    // Initialize particles
    createParticles();
    
    // Show home section by default
    showHome();
});

// Create animated particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(108, 99, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.animation = `floatParticle ${Math.random() * 20 + 10}s infinite linear`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
    
    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(0) translateX(0);
            }
            25% {
                transform: translateY(-20vh) translateX(10vw);
            }
            50% {
                transform: translateY(0) translateX(20vw);
            }
            75% {
                transform: translateY(20vh) translateX(10vw);
            }
            100% {
                transform: translateY(0) translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}