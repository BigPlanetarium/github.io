// navigation bar 

const toggle = document.querySelector(".menu-toggle"); // finds the navigation button
const menu = document.querySelector(".menu"); // finds the navigation menu

toggle.addEventListener("click", () => {  // when the button is clicked,
  menu.classList.toggle("active"); // if the menu is hidden, show it, and if the menu is hidden, hide it
});

  // learn more button

function openNasa() {
  window.open('https://www.nasa.gov/universe/galaxies/milky-way/'); // when the button is clicked, a new tab opens with the specified URL, i.e, the NASA website.
}

// background music 

document.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  music.muted = false;
  music.play();
}, { once: true });

  // slideshow buttons

function goToSlide(index) {
  const slider = document.querySelector(".slider"); // selects the slider from the HTML.
  const width = slider.clientWidth; // obtains the visible width of the slider. 
  slider.scrollTo({  
    left: width * index, // scrolls to the left, and decides how far to move my multiplying the width of the slider by the index of the image, for example, if the width of the slider is 400px, then at the first button, i.e index 0, the image stays the same, at the second button, i.e index 1, the image moves to position 400px, and at the third button, i.e index 3, the image moves to position 800px.
    behavior: "smooth"  // prevents instant jumps and provides smooth transition when image changes.
  })
}

function goToSlide2(index) {
  const slider = document.querySelector(".slider2");
  const width = slider.clientWidth;
  slider.scrollTo({
    left: width * index,
    behavior: "smooth"
  })
}

  // newsletter buttons

function openExo() {
  window.open('https://science.nasa.gov/exoplanets/discoveries-dashboard/'); // when the button is clicked, a new tab opens with the specified URL
}

function openTour() {
  window.open('https://bristol-planetarium.co.uk/');
}

function openMWV() {
  window.open('https://capturetheatlas.com/best-time-to-see-the-milky-way/');
}

function openWorkshops() {
  window.open('https://bristol-planetarium.co.uk/');
}

  // solar system

const planets = document.querySelectorAll(".planet, .small-planet, .sun"); // obtains all clickable objects, and returns them to a list of elements

const card = document.getElementById("planetCard");
const nameEl = document.getElementById("planetName");
const infoEl = document.getElementById("planetInfo");  // references to the popup card, title text, description text, and audio player
const audio = document.getElementById("planetAudio");

const planetData = {     // a database, where each planet has a title (name), description (info), and audio file (sound).
  sun: {
    name: "Sun: High energy and lots of flare!",
    info: "The star at the center of our solar system. It’s approximately 93 million miles away from Earth. That’s 400 times farther than the distance between Earth and the Moon! The Sun is also right in the middle of its lifecycle. Right now, our Sun is in a stage called yellow dwarf. It is about 4.5 billion years old.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653722/sun_wawatk.mp3"
  },
    mercury: {
    name: "Mercury: Take your vacation to the extreme!",
    info: "The closest planet to the Sun, and the smallest planet in our solar system. Mercury doesn't have any of its own moons. Mercury is one of the rocky planets. It has a solid surface that is covered with craters. Instead of an atmosphere, Mercury possesses a thin exosphere made up of atoms blasted off the surface by the solar wind and striking meteoroids",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653647/mercury_qyhuju.mp3"
  },
    venus: {
    name: "Venus: Heat that can't be beat!",
    info: "The hottest planet in the solar system. Venus has a thick atmosphere full of the greenhouse gas carbon dioxide and clouds made of sulfuric acid. The gas traps heat and keeps Venus toasty warm. In fact, it's so hot on Venus, metals like lead would be puddles of melted liquid. Venus looks like a very active planet. It has mountains and volcanoes.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653710/venus_agjmla.mp3"
  },
    earth: {
    name: "Earth: Home, sweet home!",
    info: "Our home planet. A rocky, terrestrial planet. It has a solid and active surface with mountains, valleys, canyons, plains and so much more. Earth is special because it is an ocean planet. Water covers 70% of Earth's surface. Our atmosphere is made mostly of nitrogen and has plenty of oxygen for us to breathe. The atmosphere also protects us from incoming meteoroids.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653244/earth_vwoput.mp3"
  },
    moon: {
    name: "Moon: No need for a trampoline!",
    info: "Earth's natural satellite. The Moon does not shine with its own light. It simply reflects light coming from the Sun. From Earth, it might look like the Moon is changing shape each night – from a tiny sliver to a half moon to a full moon and back again. What’s actually happening is that from our spot on Earth, we see different parts of the Moon lit up by the Sun as the Moon travels in its orbit.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653717/moon_vmbket.mp3"
  },
    mars: {
    name: "Mars: Come give it a whirl!",
    info: "The red planet. Mars is a cold desert world. The average temperature on Mars is minus 85 degrees Fahrenheit- way below freezing. It is half the size of Earth. Like Earth, Mars has seasons, polar ice caps, volcanoes, canyons, and weather. It has a very thin atmosphere made mostly of carbon dioxide, nitrogen, and argon. People would not be able to breathe the air on Mars.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653670/mars_qn66iu.mp3"
  },
    jupiter: {
    name: "Jupiter: Finest stormwatching in the solar system!",
    info: "The largest planet in the solar system. It's similar to a star, but it never got massive enough to start burning. It is covered in swirling cloud stripes. It has big storms like the Great Red Spot, which has been going for hundreds of years. Jupiter is a gas giant and doesn't have a solid surface. Jupiter also has rings, but they're too faint to see very well.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653771/jupiter_napw5o.mp3"
  },
    saturn: {
    name: "Saturn: Come for the rings, stay to chill out!",
    info: "Famous for it's rings.  The rings we see are made of groups of tiny ringlets that surround Saturn. They’re made of chunks of ice and rock. Like Jupiter, Saturn is mostly a ball of hydrogen and helium. As of March, 2025, Saturn has 274 moons. With an equatorial diameter of about 74,897 miles (120,500 kilometers), Saturn is 9 times wider than Earth.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653732/saturn_px5fcu.mp3"
  },
    uranus: {
    name: "Uranus: I'm sideways!",
    info: "The ice giant that rotates on its side. Uranus is made of water, methane, and ammonia fluids above a small rocky center. Its atmosphere is made of hydrogen and helium like Jupiter and Saturn, but it also has methane. The methane makes Uranus blue. Uranus also has faint rings. The inner rings are narrow and dark. The outer rings are brightly colored and easier to see.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653865/uranus_i8w8dw.mp3"
  },
    neptune: {
    name: "Neptune: It's pretty cold out here!",
    info: "The windy ice giant far from the sun. Neptune is dark, cold, and very windy. It's the last of the planets in our solar system. It's more than 30 times as far from the sun as Earth is. Neptune is very similar to Uranus. It's made of a thick fog of water, ammonia, and methane over an Earth-sized solid center. Its atmosphere is made of hydrogen, helium, and methane. Neptune has six rings, but they're very hard to see.",
    sound: "https://res.cloudinary.com/dgp83hwn2/video/upload/v1777653810/neptune_hvqxi5.mp3"
  },
}

planets.forEach(planet => {  // for every planet, wait for a click, then run the function
  planet.addEventListener("click", () => {
    
    const key = planet.dataset.planet;  // from the HTML, "data-planet="earth"" is a custom attribute, and javascript reads it as "earth", so the earth image is selected. 
    const data = planetData[key]; // if the const key = "earth", the const data becomes "planetData["earth"]", and the javascript fetches the earth's data from the database.

    if (!data) return; // if theres no data, or if something breaks, return nothing and stop the function.

    nameEl.textContent = data.name; // retrieve the planet's name from the database and put it into the card
    infoEl.textContent = data.info; // retrieve the planet's information and put it into the card

    card.style.display = "block"; // display the card

    audio.pause(); // stop previous audio from playing when a new planet is clicked, which prevents overlapping audios
    audio.currentTime = 0;

    audio.src = data.sound;  // load, switch, and play a new audio according to the selected planet
    audio.play();

  })
})

const closeBtn = document.getElementById("closeCard"); // obtains the "X" button

closeBtn.addEventListener("click", () => { // wait for a click on the X button, then run the function which:
  card.style.display = "none" // hides the card, 
  audio.pause();             //  pauses the audio,
  audio.currentTime = 0;     // and resets the audio.
});

document.addEventListener("keydown", (e) => { // escape key function for accessbility, waits for keyboard input
  if (e.key === "Escape") {   // if the user presses the "Esc" key, 
    card.style.display = "none";  // hide the card, and pause, and reset the audio.
    audio.pause();
    audio.currentTime = 0;
  }
});