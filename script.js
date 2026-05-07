const products = [
  "Animal Coloring Book",
  "Dinosaur Coloring Book",
  "Princess Coloring Book",
  "Unicorn Coloring Book",
  "Vehicle Coloring Book",
  "Farm Animals Coloring Book",
  "Ocean Life Coloring Book",
  "Space Adventure Coloring Book",
  "Cute Monster Coloring Book",
  "Alphabet Coloring Book",
  "Number Coloring Book",
  "Mandala Coloring Book",
  "Flower Coloring Book",
  "Fairy Tale Coloring Book",
  "Jungle Coloring Book",
  "Halloween Coloring Book",
  "Christmas Coloring Book",
  "Ramadan Coloring Book",
  "Islamic Kids Coloring Book",
  "Kawaii Food Coloring Book",
  "Robot Coloring Book",
  "Mermaid Coloring Book",
  "Superhero Coloring Book",
  "Nature Coloring Book",
  "Fruits Coloring Book",
  "Safari Coloring Book",
  "Fantasy Castle Coloring Book",
  "Butterfly Coloring Book",
  "Baby Animals Coloring Book",
  "Cute Pets Coloring Book"
];

const productGrid = document.getElementById("productGrid");

products.forEach((product, index) => {
  productGrid.innerHTML += `
    <div class="product-card">
      <img src="https://picsum.photos/400/400?random=${index}" alt="${product}">
      
      <div class="product-info">
        <h3>${product}</h3>
        <p>Format: PDF Printable</p>

        <a 
          href="https://wa.me/6281515521739" 
          target="_blank"
          class="btn"
        >
          Beli Sekarang
        </a>
      </div>
    </div>
  `;
});

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;

    if(answer.style.display === "block"){
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});
