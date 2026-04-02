function scrollToSection(id){
document.getElementById(id).scrollIntoView({
behavior:"smooth"
});
}

// loader
window.addEventListener("load", ()=>{
document.getElementById("loader").style.display = "none";
});

// parallax
document.addEventListener("mousemove", e=>{
document.querySelectorAll(".parallax").forEach(el=>{
let x = (window.innerWidth/2 - e.pageX)/40;
let y = (window.innerHeight/2 - e.pageY)/40;
el.style.transform = `translate(${x}px, ${y}px)`;
});
});

// reveal + cinematic
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", ()=>{
sections.forEach(section=>{
const top = section.getBoundingClientRect().top;
if(top < window.innerHeight - 120){
section.classList.add("active");
}
});
});

// ===== THREE 3D =====

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z = 20;

const renderer = new THREE.WebGLRenderer({
canvas: document.querySelector('#bg'),
alpha:true
});

renderer.setSize(window.innerWidth, window.innerHeight);

// estrelas
function addStar(){
const geo = new THREE.SphereGeometry(0.1, 16, 16);
const mat = new THREE.MeshBasicMaterial({color: 0xffffff});
const star = new THREE.Mesh(geo, mat);

const [x,y,z] = Array(3).fill().map(()=>THREE.MathUtils.randFloatSpread(200));
star.position.set(x,y,z);
scene.add(star);
}

Array(400).fill().forEach(addStar);

// planeta
const planetGeo = new THREE.SphereGeometry(5, 32, 32);
const planetMat = new THREE.MeshStandardMaterial({
color: 0x1e90ff,
wireframe:true,
opacity:0.2,
transparent:true
});

const planet = new THREE.Mesh(planetGeo, planetMat);
planet.position.z = -40;
scene.add(planet);

// luz
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(10,10,10);
scene.add(light);

// interação mouse
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", e=>{
mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// animação
function animate(){
requestAnimationFrame(animate);

planet.rotation.y += 0.002;

camera.position.x += (mouseX * 5 - camera.position.x) * 0.02;
camera.position.y += (-mouseY * 5 - camera.position.y) * 0.02;

const scrollY = window.scrollY;
camera.position.z = 20 + scrollY * 0.015;

renderer.render(scene, camera);
}

animate();

// resize
window.addEventListener("resize", ()=>{
renderer.setSize(window.innerWidth, window.innerHeight);
camera.aspect = window.innerWidth/window.innerHeight;
camera.updateProjectionMatrix();
});