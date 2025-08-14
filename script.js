// progressive reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('show');
  });
}, {threshold:.12});
reveals.forEach(r=>obs.observe(r));

// 3D tilt for a card and service items
function tiltElement(el, event, strength=14){
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width/2;
  const cy = rect.top + rect.height/2;
  const dx = (event.clientX - cx) / rect.width;
  const dy = (event.clientY - cy) / rect.height;
  const rx = -dy * strength;
  const ry = dx * strength;
  el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px)`;
  el.style.boxShadow = `0 ${18 - Math.abs(dx*10)}px ${40 - Math.abs(dy*10)}px rgba(2,6,23,0.65)`;
}

function resetTilt(el){
  el.style.transform = '';
  el.style.boxShadow = '';
}

// main hero card tilt
(function(){
  const card = document.getElementById('tiltCard');
  if(!card) return;
  card.addEventListener('mousemove', (e)=> tiltElement(card, e, 10));
  card.addEventListener('mouseleave', ()=> resetTilt(card));

  // small subtle parallax on mousemove for blobs
  const blobA = document.querySelector('.blob.a');
  const blobB = document.querySelector('.blob.b');
  window.addEventListener('mousemove', (e)=>{
    const w = window.innerWidth; const h = window.innerHeight;
    const nx = (e.clientX/w - .5) * 20;
    const ny = (e.clientY/h - .5) * 12;
    if(blobA) blobA.style.transform = `translate3d(${nx}px, ${-ny}px, 0)`;
    if(blobB) blobB.style.transform = `translate3d(${-nx}px, ${ny}px, 0)`;
  });
})();

// tilt for service cards
(function(){
  document.querySelectorAll('[data-tilt]').forEach(el=>{
    el.addEventListener('mousemove', (e)=> tiltElement(el, e, 8));
    el.addEventListener('mouseleave', ()=> resetTilt(el));
    el.addEventListener('mouseenter', ()=> el.style.transition = 'transform .08s');
  });
})();

// small performance tidy
window.addEventListener('resize', ()=>{ /* could refresh layout-based logic here */ });

// ==========================
// Contact Form Submission
// ==========================
const contactForm = document.getElementById("contactForm");
if(contactForm){
  contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let status = document.getElementById("formStatus");

    // ✅ Replace with your real Formspree endpoint (already linked to starcattechnologies@gmail.com)
    let endpoint = "https://formspree.io/f/mnnjggzq";  

    try {
      let response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          phone: "7708840969"   // also include your phone in submission
        })
      });

      if (response.ok) {
        status.innerText = "✅ Message sent successfully!";
        contactForm.reset();
      } else {
        status.innerText = "❌ Failed to send. Try again!";
      }
    } catch (error) {
      status.innerText = "⚠️ Error sending message.";
    }
  });
}
