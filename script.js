// =====================================
// TOURIST AI V2
// SCRIPT PART 1
// =====================================

// Splash Screen

const splash = document.getElementById("splashScreen");
const loginPage = document.getElementById("loginPage");

setTimeout(() => {

    splash.style.display = "none";

    loginPage.style.display = "flex";

}, 3000);

// =====================================
// LOGIN
// =====================================

const loginBtn = document.getElementById("loginBtn");
const username = document.getElementById("username");
const appContainer = document.getElementById("appContainer");
const welcomeText = document.getElementById("welcomeText");
const profileName = document.getElementById("profileName");

loginBtn.onclick = () => {

    let name = username.value.trim();

    if(name === ""){

        showToast("Please enter your name");

        return;

    }

    loginPage.style.display = "none";

    appContainer.classList.remove("hidden");

    welcomeText.innerHTML = "Hello, " + name + " 👋";

    profileName.innerHTML = name;

    showToast("Welcome " + name);

};

// =====================================
// SEARCH
// =====================================

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

searchBtn.onclick = () => {

    let value = searchInput.value.trim();

    if(value===""){

        showToast("Enter a destination");

    }else{

        showToast("Searching for " + value);

    }

};

// Press Enter

searchInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});

// =====================================
// TOAST
// =====================================

const toast = document.getElementById("toast");

function showToast(message){

    toast.innerHTML = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

// =====================================
// NAVIGATION
// =====================================

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item=>{

    item.addEventListener("click",()=>{

        navItems.forEach(i=>{

            i.classList.remove("active");

        });

        item.classList.add("active");

        showToast(item.innerText);

    });

});

// =====================================
// VIEW ALL
// =====================================

const viewAllBtn = document.getElementById("viewAllBtn");

viewAllBtn.onclick=()=>{

showToast("Showing all recommendations");

};

// =====================================
// NOTIFICATION
// =====================================

const notificationBtn=document.getElementById("notificationBtn");

notificationBtn.onclick=()=>{

showToast("No new notifications");

};

// =====================================
// SETTINGS BUTTON
// (Modal next part)
// =====================================

const settingsBtn=document.getElementById("settingsBtn");

settingsBtn.onclick=()=>{

showToast("Opening Settings");

};

// =====================================
// TOURIST AI V2
// SCRIPT PART 2
// =====================================

// ===========================
// AI PLANNER
// ===========================

const plannerModal=document.getElementById("plannerModal");

const startPlanningBtn=document.getElementById("startPlanningBtn");

const plannerNav=document.getElementById("plannerNav");

const goaPlanBtn=document.getElementById("goaPlanBtn");

const generatePlanBtn=document.getElementById("generatePlanBtn");

const closePlannerBtn=document.getElementById("closePlannerBtn");

function openPlanner(){

plannerModal.style.display="flex";

}

startPlanningBtn.onclick=openPlanner;

plannerNav.onclick=openPlanner;

goaPlanBtn.onclick=openPlanner;

generatePlanBtn.onclick=()=>{

const trip=document.getElementById("tripType").value;

showToast(trip+" itinerary generated");

plannerModal.style.display="none";

};

closePlannerBtn.onclick=()=>{

plannerModal.style.display="none";

};

// ===========================
// DETAILS
// ===========================

const detailsModal=document.getElementById("detailsModal");

const closeDetailsBtn=document.getElementById("closeDetailsBtn");

const detailsText=document.getElementById("detailsText");

document.querySelectorAll(".detailsBtn").forEach(btn=>{

btn.onclick=()=>{

detailsModal.style.display="flex";

detailsText.innerHTML=

`<b>AI Recommendation</b><br><br>

✔ Nearby Hotels<br>

✔ Restaurants<br>

✔ Local Attractions<br>

✔ Best Visiting Time<br>

✔ Estimated Budget<br>

✔ AI Generated Travel Tips`;

};

});

closeDetailsBtn.onclick=()=>{

detailsModal.style.display="none";

};

// ===========================
// HOTEL
// ===========================

const hotelModal=document.getElementById("hotelModal");

const hotelBtn=document.getElementById("hotelBtn");

const closeHotelBtn=document.getElementById("closeHotelBtn");

hotelBtn.onclick=()=>{

hotelModal.style.display="flex";

};

closeHotelBtn.onclick=()=>{

hotelModal.style.display="none";

};

// ===========================
// RESTAURANT
// ===========================

const restaurantModal=document.getElementById("restaurantModal");

const restaurantBtn=document.getElementById("restaurantBtn");

const closeRestaurantBtn=document.getElementById("closeRestaurantBtn");

restaurantBtn.onclick=()=>{

restaurantModal.style.display="flex";

};

closeRestaurantBtn.onclick=()=>{

restaurantModal.style.display="none";

};

// ===========================
// WEATHER
// ===========================

const weatherModal=document.getElementById("weatherModal");

const weatherBtn=document.getElementById("weatherBtn");

const closeWeatherBtn=document.getElementById("closeWeatherBtn");

weatherBtn.onclick=()=>{

weatherModal.style.display="flex";

};

closeWeatherBtn.onclick=()=>{

weatherModal.style.display="none";

};

// ===========================
// SOS
// ===========================

const sosModal=document.getElementById("sosModal");

const sosBtn=document.getElementById("sosBtn");

const closeSOSBtn=document.getElementById("closeSOSBtn");

sosBtn.onclick=()=>{

sosModal.style.display="flex";

};

closeSOSBtn.onclick=()=>{

sosModal.style.display="none";

};

// ===========================
// MAPS
// ===========================

const mapBtn=document.getElementById("mapBtn");

mapBtn.onclick=()=>{

window.open("https://maps.google.com","_blank");

};

// ===========================
// TOUR GUIDE
// ===========================

const guideBtn=document.getElementById("guideBtn");

guideBtn.onclick=()=>{

showToast("AI Tour Guide Coming Soon");

};

// ===========================
// CATEGORY BUTTONS
// ===========================

historicBtn.onclick=()=>{

showToast("Showing Historic Places");

};

beachBtn.onclick=()=>{

showToast("Showing Beaches");

};

mountainBtn.onclick=()=>{

showToast("Showing Mountains");

};

templeBtn.onclick=()=>{

showToast("Showing Temples");

};

// ===========================
// CLOSE MODALS
// ===========================

window.onclick=function(e){

if(e.target==plannerModal)
plannerModal.style.display="none";

if(e.target==detailsModal)
detailsModal.style.display="none";

if(e.target==hotelModal)
hotelModal.style.display="none";

if(e.target==restaurantModal)
restaurantModal.style.display="none";

if(e.target==weatherModal)
weatherModal.style.display="none";

if(e.target==sosModal)
sosModal.style.display="none";

};

// =====================================
// TOURIST AI V2
// SCRIPT PART 3 (FINAL)
// =====================================

// ===========================
// PROFILE
// ===========================

const profileModal = document.getElementById("profileModal");
const profileNav = document.getElementById("profileNav");
const closeProfileBtn = document.getElementById("closeProfileBtn");
const editProfileBtn = document.getElementById("editProfileBtn");

profileNav.onclick = () => {

    profileModal.style.display = "flex";

};

closeProfileBtn.onclick = () => {

    profileModal.style.display = "none";

};

editProfileBtn.onclick = () => {

    let newName = prompt("Enter New Name");

    if(newName && newName.trim() !== ""){

        document.getElementById("profileName").innerHTML = newName;

        document.getElementById("welcomeText").innerHTML =
        "Hello, " + newName + " 👋";

        showToast("Profile Updated");

    }

};

// ===========================
// SETTINGS
// ===========================

const settingsModal = document.getElementById("settingsModal");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");

settingsBtn.onclick = () => {

    settingsModal.style.display = "flex";

};

closeSettingsBtn.onclick = () => {

    settingsModal.style.display = "none";

};

// ===========================
// DARK MODE
// ===========================

const darkModeBtn = document.getElementById("darkModeBtn");

let dark = false;

darkModeBtn.onclick = () => {

    dark = !dark;

    document.body.classList.toggle("dark");

    if(dark){

        showToast("Dark Mode Enabled");

    }else{

        showToast("Light Mode Enabled");

    }

};

// ===========================
// NOTIFICATION SWITCH
// ===========================

const notificationToggleBtn =
document.getElementById("notificationToggleBtn");

let notificationStatus = true;

notificationToggleBtn.onclick = () => {

    notificationStatus = !notificationStatus;

    if(notificationStatus){

        showToast("Notifications ON");

    }else{

        showToast("Notifications OFF");

    }

};

// ===========================
// FAVORITES
// ===========================

const favoriteNav = document.getElementById("favoriteNav");

favoriteNav.onclick = () => {

    navItems.forEach(i=>i.classList.remove("active"));

    favoriteNav.classList.add("active");

    showToast("Favorite Places");

};

// ===========================
// HOME
// ===========================

const homeNav = document.getElementById("homeNav");

homeNav.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ===========================
// EXPLORE
// ===========================

const exploreNav = document.getElementById("exploreNav");

exploreNav.onclick = () => {

    document.querySelector(".popular").scrollIntoView({

        behavior:"smooth"

    });

};

// ===========================
// ESC CLOSE
// ===========================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        document.querySelectorAll(".modal").forEach(modal=>{

            modal.style.display="none";

        });

    }

});

// ===========================
// AUTO WELCOME
// ===========================

setTimeout(()=>{

    showToast("Enjoy Your Journey ❤️");

},4500);

// ===========================
// DEMO LOADING
// ===========================

console.log("Tourist AI V2 Loaded Successfully");

// ===========================
// END
// ===========================