const brandSelect = document.getElementById('brand');
const modelSelect = document.getElementById('model');
const variantSelect = document.getElementById('variant');
const steps = document.querySelectorAll('.step');
const finalResult = document.getElementById('final-result');
const finalPriceEl = document.getElementById('final-price');
const selectedModelEl = document.getElementById('selected-model');
const sellNowBtn = document.getElementById('sell-now-btn');
const sellModal = document.getElementById('sell-modal');
const loginModal = document.getElementById('login-modal');
const loginBtn = document.getElementById('login-btn');

let currentStep = 1;
let selected = {};

// Realistic Phone Database
const phones = {
  apple: {
    "iPhone 15 Pro Max": ["128GB", "256GB", "512GB", "1TB"],
    "iPhone 14 Pro": ["128GB", "256GB", "512GB"],
    "iPhone 13": ["128GB", "256GB"],
    "iPhone 12": ["64GB", "128GB", "256GB"]
  },
  samsung: {
    "Galaxy S24 Ultra": ["256GB", "512GB"],
    "Galaxy S23": ["128GB", "256GB"],
    "Galaxy A54": ["128GB", "256GB"]
  },
  oneplus: {
    "OnePlus 12": ["256GB", "512GB"],
    "OnePlus 11": ["128GB", "256GB"]
  }
};

// Step Navigation
document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      goToStep(currentStep + 1);
    }
  });
});

document.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => goToStep(currentStep - 1));
});

function goToStep(n) {
  steps.forEach(s => s.classList.remove('active'));
  document.querySelector(`.step[data-step="${n}"]`).classList.add('active');
  currentStep = n;
}

function validateStep(step) {
  if (step === 1 && !brandSelect.value) { alert("Select a brand"); return false; }
  if (step === 2 && !modelSelect.value) { alert("Select a model"); return false; }
  if (step === 3 && !variantSelect.value) { alert("Select storage"); return false; }
  return true;
}

// Brand → Model
brandSelect.addEventListener('change', () => {
  const brand = brandSelect.value;
  modelSelect.innerHTML = '<option>Select Model</option>';
  variantSelect.innerHTML = '<option>Select Variant</option>';

  if (phones[brand]) {
    Object.keys(phones[brand]).forEach(model => {
      const opt = document.createElement('option');
      opt.value = model;
      opt.textContent = model;
      modelSelect.appendChild(opt);
    });
  }
});

// Model → Variant
modelSelect.addEventListener('change', () => {
  const brand = brandSelect.value;
  const model = modelSelect.value;
  variantSelect.innerHTML = '<option>Select Storage</option>';

  if (phones[brand][model]) {
    phones[brand][model].forEach(v => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      variantSelect.appendChild(opt);
    });
  }
});

// Final Price Calculation
document.getElementById('final-check').addEventListener('click', () => {
  const display = document.querySelector('input[name="display"]:checked')?.value;
  const power = document.querySelector('input[name="power"]:checked')?.value;
  const functionOk = document.querySelector('input[name="function"]:checked')?.value;

  if (!display || !power || !functionOk) {
    alert("Please answer all questions");
    return;
  }

  let basePrice = 30000;
  const model = modelSelect.value;

  if (model.includes("15 Pro") || model.includes("S24 Ultra")) basePrice = 85000;
  else if (model.includes("14 Pro") || model.includes("S23")) basePrice = 60000;
  else if (model.includes("13") || model.includes("12")) basePrice = 40000;

  // Deductions
  if (display === "no") basePrice *= 0.5;
  if (power === "no") basePrice = 5000;
  if (functionOk === "no") basePrice *= 0.7;

  const finalPrice = Math.round(basePrice * (0.9 + Math.random() * 0.1));

  selectedModelEl.textContent = `${modelSelect.value} ${variantSelect.value}`;
  finalPriceEl.textContent = finalPrice.toLocaleString('en-IN');
  finalResult.classList.remove('result-hidden');
  finalResult.scrollIntoView({ behavior: 'smooth' });
});

// Sell Now Modal
sellNowBtn.addEventListener('click', () => {
  sellModal.style.display = 'flex';
});

document.querySelectorAll('.close').forEach(c => {
  c.onclick = () => {
    c.parentElement.parentElement.style.display = 'none';
  };
});

// Submit Form
document.getElementById('sell-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('success-msg').style.display = 'block';
  setTimeout(() => {
    sellModal.style.display = 'none';
    alert("Thank you! Your pickup is confirmed. We'll call you soon!");
  }, 2000);
});

// Login Modal
loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  loginModal.style.display = 'flex';
});

// Mobile Menu
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// FAQ Accordion
document.querySelectorAll('.accordion-header').forEach(h => {
  h.addEventListener('click', () => {
    h.parentElement.classList.toggle('active');
  });
});