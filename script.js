const catalog = {
  meds: [
    ["Allopathic Medicines","Conventional medicines for a range of healthcare needs."],
    ["Ayurvedic Medicines","Traditional Ayurvedic healthcare products."],
    ["Branded Medicines","Medicines from recognised pharmaceutical brands."],
    ["Generic Medicines","Generic medicine options, subject to availability."],
    ["OTC Medicines","Over-the-counter products where legally permitted."],
    ["Paediatric Medicines","Healthcare products for children."],
    ["Geriatric Medicines","Healthcare products for older adults."],
    ["Nutraceuticals","Nutrition and wellness-related products."],
    ["Prescription Medicines","Dispensed in accordance with applicable prescription requirements."]
  ],
  equipment: [
    ["BP Monitor","Blood pressure monitoring devices."],
    ["Glucometer","Blood glucose testing devices and supplies."],
    ["Nebulizer","Respiratory care nebulizer machines."],
    ["Pulse Oximeter","Oxygen saturation monitoring devices."],
    ["Thermometer","Digital temperature measurement devices."]
  ],
  firstaid: [
    ["Band-Aids","Everyday wound protection strips."],
    ["Disposable Gloves","Medical examination and hygiene gloves."],
    ["Emergency Medicines","Essential medicines for urgent needs."],
    ["Bandages","Roller and crepe bandages."],
    ["Safety Kits","Ready-to-use first aid kits."],
    ["Micropore Tapes","Skin-friendly medical adhesive tapes."]
  ],
  therapy: [
    ["Diabetes","Diabetes care category."],["Blood Pressure","Blood pressure care category."],
    ["Cardiac Care","Heart and cardiovascular care category."],["Dermatology","Skin care category."],
    ["Gastrointestinal","Digestive health category."],["Respiratory","Respiratory care category."],
    ["Neurology","Neurological care category."],["Thyroid","Thyroid care category."],
    ["Orthopaedic and Arthritis","Bone, joint and mobility care category."],["Dental","Dental care category."],
    ["ENT","Ear, nose and throat care category."],["Ophthalmic","Eye care category."],
    ["Gynaecological","Women's health category."],["Antiallergic","Allergy care category."],
    ["Antibiotics","Antibiotic medicine category."],["Antifungal","Antifungal medicine category."],
    ["Antiviral","Antiviral medicine category."],["Antiparasitic","Antiparasitic medicine category."]
  ]
};
const services = [
 ["01","Home Delivery","Medicine delivery to customers' homes; confirm availability with the pharmacy."],
 ["02","24×7 Emergency Services","Only available if confirmed by the pharmacy."],
 ["03","Senior Citizen Assistance","Assistance and customer guidance."],
 ["04","Customer Seating","Comfortable seating for visitors."],
 ["05","Air Conditioning","Air-conditioned customer area."],
 ["06","Drinking Water","Drinking water for visitors."],
 ["07","Accessibility Facilities","Convenient access for customers with mobility needs."],
 ["08","Ground-Floor Access","Easy ground-floor entry."],
 ["09","Two-Wheeler Parking","Parking information for two-wheelers."],
 ["10","Four-Wheeler Parking","Parking information for four-wheelers."],
 ["11","Printed Bills","Printed billing for purchases."],
 ["12","Cash Payments","Cash payment option."],
 ["13","UPI and QR Payments","Digital payments through UPI and QR."],
 ["14","Online Payments","Online payment options, subject to availability."],
 ["15","Medicine Return/Refund Policy","Returns and refunds according to applicable policy."]
];
const grid = document.getElementById("product-grid");
function showProducts(key){
  grid.innerHTML = catalog[key].map((item,i)=>`<article class="product-card"><span class="num">${String(i+1).padStart(2,"0")} / ${String(catalog[key].length).padStart(2,"0")}</span><h3>${item[0]}</h3><p>${item[1]}</p></article>`).join("");
}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>{t.classList.remove("active");t.setAttribute("aria-selected","false")});
  tab.classList.add("active");tab.setAttribute("aria-selected","true");showProducts(tab.dataset.tab);
}));
document.getElementById("service-grid").innerHTML = services.map(s=>`<article class="service-card"><span class="service-no">${s[0]} / 15</span><h3>${s[1]}</h3><p>${s[2]}</p></article>`).join("");
showProducts("meds");
document.getElementById("year").textContent = new Date().getFullYear();
const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
