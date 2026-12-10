console.log("به اپلیکیشن آب و هوا خوش آمدید!");
console.log("فایل جاوااسکریپت با موفقیت به HTMLمتصل شد.");

const weather = {
    temperature: "۱۴",
    description: "باران ملایم",
    min: "۱۷",
    max:"۲۱"

};


function renderCurrent(weather) {
    document.querySelector("#temperature").textContent = weather.temperature + "°";
    document.querySelector("#description").textContent = weather.description
    document.querySelector("#min").textContent = weather.min + "°"  ;
    document.querySelector("#max").textContent =   weather.max + "°";

}
renderCurrent(weather)
console.log("به اپلیکیشن آب و هوا خوش آمدید!");
console.log("فایل جاوااسکریپت با موفقیت به HTMLمتصل شد.");

const cities = [
    {
        name: "تهران",
        temperature: "۱۴",
        description: "باران ملایم",
        min: "۱۷",
        max: "۲۱",
        forecast: [
            { day: "چهارشنبه", icon: "./icon/Moon cloud fast wind.svg", max: "۱۸", min: "۱۱" },
            { day: "پنج‌شنبه", icon: "./icon/Cloud little rain.svg", max: "۱۵", min: "۱۰" },
            { day: "جمعه", icon: "./icon/Cloud 3 zap.svg", max: "۱۲", min: "۷" },
            { day: "شنبه", icon: "./icon/Sun cloud mid rain.svg", max: "۹", min: "۵" },
            { day: "یک‌شنبه", icon: "./icon/Moon slow wind.svg", max: "۱۴", min: "۱۱" },
            { day: "دوشنبه", icon: "./icon/Cloud little rain.svg", max: "۲۴", min: "۱۷" }
        ]
    },
    {
        name: "شیراز",
        temperature: "۲۶",
        description: "آفتابی",
        min: "۱۹",
        max: "۲۹",
        forecast: [
            { day: "چهارشنبه", icon: "./icon/Cloud little rain.svg", max: "۲۸", min: "۱۸" },
            { day: "پنج‌شنبه", icon: "./icon/Moon cloud fast wind.svg", max: "۳۰", min: "۲۰" },
            { day: "جمعه", icon: "./icon/Sun.svg", max: "۲۹", min: "۱۹" },
            { day: "شنبه", icon: "./icon/Cloud 3 zap.svg", max: "۲۷", min: "۱۷" },
            { day: "یک‌شنبه", icon: "./icon/Moon slow wind.svg", max: "۲۵", min: "۱۶" },
            { day: "دوشنبه", icon: "./icon/Sun cloud mid rain.svg", max: "۲۶", min: "۱۷" }
        ]
    }
];

function renderCurrent(weather) {
    document.querySelector("#temperature").textContent = weather.temperature + "°";
    document.querySelector("#description").textContent = weather.description;
    document.querySelector("#min").textContent = weather.min + "°";
    document.querySelector("#max").textContent = weather.max + "°";
}

function renderForecast(list) {
    const forecastList = document.querySelector("#forecast-list");
    forecastList.textContent = "";

    for (const item of list) {
        const row = document.createElement("div");
        row.className = "forecast-row";

        const day = document.createElement("p");
        day.className = "day-name";
        day.textContent = item.day;

        const img = document.createElement("img");
        img.src = item.icon;
        img.alt = item.day;

        const temps = document.createElement("div");
        temps.className = "forecast-temps";

        const max = document.createElement("p");
        max.textContent = item.max + "° حداکثر";

        const min = document.createElement("p");
        min.textContent = item.min + "° حداقل";

        temps.append(max, min);
        row.append(day, img, temps);
        forecastList.append(row);
    }
}

renderCurrent(cities[0]);
renderForecast(cities[0].forecast);

const searchBox = document.querySelector(".search-box");
const searchInput = document.querySelector(".search-box input");
const cityList = document.querySelector(".city-style");
const cityItems = document.querySelectorAll(".city-style li");

searchBox.addEventListener("click", function () {
    cityList.style.display = "block";
});

for (const item of cityItems) {
    item.addEventListener("click", function () {
        searchInput.value = item.textContent;
        cityList.style.display = "none";

        for (const city of cities) {
            if (item.textContent.includes(city.name)) {
                renderCurrent(city);
                renderForecast(city.forecast);
            }
        }
    });
}