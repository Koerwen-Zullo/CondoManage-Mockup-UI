const rooms = [
  {
    name: "Deluxe Room",
    description:
      "A comfortable and spacious room designed for guests looking for a relaxing stay with modern amenities.",
    price: "₱3,500",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
  },

  {
    name: "Standard Room",

    description:
      "A simple and comfortable room that provides everything you need for a convenient short stay.",
    price: "₱2,500",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
  },

  {
    name: "Family Suite",
    type: "Family",
    description:
      "A spacious suite designed for families and larger groups who want extra room and comfort.",
    price: "₱6,000",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
  },

  {
    name: "Executive Suite",
    description:
      "A premium suite offering a larger living space, upgraded amenities, and a more comfortable experience.",
    price: "₱5,500",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  },
];

let currentRoom = 0;

const roomImage = document.getElementById("roomImage");
const roomName = document.getElementById("roomName");
const roomDescription = document.getElementById("roomDescription");
const roomPrice = document.getElementById("roomPrice");
const roomCounter = document.getElementById("roomCounter");

function changeRoom() {
  roomImage.classList.add("fade-out");

  roomName.style.opacity = "0";
  roomDescription.style.opacity = "0";
  roomPrice.style.opacity = "0";

  setTimeout(() => {
    currentRoom = (currentRoom + 1) % rooms.length;

    const room = rooms[currentRoom];

    roomImage.src = room.image;
    roomName.textContent = room.name;
    roomDescription.textContent = room.description;
    roomPrice.textContent = room.price;

    roomCounter.textContent = `0${currentRoom + 1} / 04`;

    roomImage.classList.remove("fade-out");

    roomName.style.opacity = "1";
    roomDescription.style.opacity = "1";
    roomPrice.style.opacity = "1";
  }, 700);
}

setInterval(changeRoom, 5000);

const revealElements = document.querySelectorAll(".scroll-reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
