function Navbar() {
  return (
    <nav style={{ backgroundColor: "#2c3e50", padding: "10px" }}>
      <a href="#" style={{ color: "white", marginRight: "10px" }}>Home</a>
      <a href="#" style={{ color: "white" }}>About</a>
    </nav>
  );
}
const timelineItems = document.querySelectorAll('.timeline-item');
const tooltip = document.getElementById('tooltip');
 
const items = document.querySelectorAll('.timeline-item');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDetails = document.getElementById('modal-details');
const closeBtn = document.getElementById('close');

items.forEach(item => {
  item.addEventListener('click', () => {
    modalTitle.innerText = item.getAttribute('data-title');
    modalDetails.innerText = item.getAttribute('data-details');
    modal.style.display = 'block';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if(e.target == modal){
    modal.style.display = 'none';
  }
});
 