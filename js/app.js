

const weather = {
    temperature: "۱۴",
    description: "باران ملایم",
    code: 61,

    min: "۱۷",
    max: "۲۱"

};
const weatherIcon = document.querySelector(".current-card img");



function renderCurrent(weather) {
    document.querySelector("#temperature").textContent = weather.temperature + "°";
    document.querySelector("#description").textContent = weather.description
    document.querySelector("#min").textContent = weather.min + "°";
    document.querySelector("#max").textContent = weather.max + "°";

}
renderCurrent(weather)


const cities = [
    {
        name: "تهران",
        temperature: "۱۴",
        description: "باران ملایم",
        min: "۱۷",
        max: "۲۱",
        latitude: 35.6892,
        longitude: 51.3890,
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
        latitude: 29.5918,
        longitude: 52.5837,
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

function getWeatherDescription(code) {
    if (code === 2) {
        return "نیمه ابری";
    }
    else if (code === 1) {
        return "عمدتاً صاف";
    }
    else if (code === 3) {
        return "ابری";
    }
    else if (code === 61) {
        return "باران ملایم";
    }
    else {
        return "وضعیت نامشخص";
    }
}
function getWeatherIcon(code) {
    if (code === 0) {
        return "./icon/Sun.svg";
    }
    else if (code === 1) {
        return "./icon/Sun.svg";
    }
    else if (code === 2) {
        return "./icon/Sun.svg";
    }
    else if (code === 3) {
        return "./icon/Cloud 3 zap.svg";
    }
    else if (code === 61) {
        return "./icon/Cloud little rain.svg";
    }
    else {
        return "./icon/Sun cloud mid rain.svg";
    }
}
function renderCurrent(weather) {
    document.querySelector("#temperature").textContent = weather.temperature + "°";
    document.querySelector("#description").textContent = weather.description;
    document.querySelector("#min").textContent = weather.min + "°";
    document.querySelector("#max").textContent = weather.max + "°";
    weatherIcon.src = getWeatherIcon(weather.code);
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

renderForecast(cities[0].forecast);

const searchBox = document.querySelector(".search-box");
const searchInput = document.querySelector(".search-box input");
const cityList = document.querySelector(".city-style");
const cityItems = document.querySelectorAll(".city-style li");
searchBox.addEventListener("click", function () {
    cityList.style.display = "block";
});
const message = document.createElement("p");
message.className = "message-loading";
message.textContent = "در حال دریافت اطلاعات...";
const weatherPage = document.querySelector(".weather-page");
weatherPage.append(message);
const savedCity = localStorage.getItem("selectedCity");

if (savedCity) {
    searchInput.value = savedCity;
}
for (const item of cityItems) {
    item.addEventListener("click", async function () {
        searchInput.value = item.textContent;
        localStorage.setItem("selectedCity", item.textContent);

        cityList.style.display = "none";
        message.textContent = "در حال دریافت اطلاعات...";
        message.style.display = "block";


        for (const city of cities) {
            if (item.textContent.includes(city.name)) {
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`;
                try {
                    const response = await fetch(url);
                    if (!response.ok) {
                        throw new Error("خطا در دریافت اطلاعات از سرور");
                    }
                    const data = await response.json();
                    message.style.display = "none";
                    const realWeather = {
                        temperature: data.current.temperature_2m,
                        description: getWeatherDescription(data.current.weather_code),
                        code: data.current.weather_code,

                        min: data.daily.temperature_2m_min[0],
                        max: data.daily.temperature_2m_max[0]

                    };
                    const weekDays = [
                        "یکشنبه",
                        "دوشنبه",
                        "سه‌شنبه",
                        "چهارشنبه",
                        "پنجشنبه",
                        "جمعه",
                        "شنبه"
                    ];
                    const realForecast = [];
                    for (let i = 1; i <= 6; i++) {
                        const date = new Date(data.daily.time[i]);
                        const dayName = weekDays[date.getDay()];
                        realForecast.push({
                            day: dayName,
                            icon: getWeatherIcon(data.daily.weather_code[i]),
                            max: data.daily.temperature_2m_max[i],
                            min: data.daily.temperature_2m_min[i]
                        });

                    }
                    renderCurrent(realWeather);
                    renderForecast(realForecast);
                } catch (error) {
                    console.log(error);

                    message.style.display = "block";
                    message.textContent = "دریافت اطلاعات با مشکل مواجه شد. لطفاً دوباره تلاش کنید.";
                }
            }
        }
    });
}
if (savedCity) {
    for (const item of cityItems) {
        if (item.textContent.trim() === savedCity.trim()) {
            item.click();
            break;
        }
    }
}

function getTheme(hour) {
    if (hour >= 6 && hour < 18) {
        return "day";
    } else {
        return "night";
    }
}

const now = new Date();
const hour = now.getHours();
const theme = getTheme(hour);
weatherPage.classList.add(theme);

console.log(theme);
const dateElement = document.querySelector(".date");

function updateDate() {
    const now = new Date();

    const persianDate = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(now);

    dateElement.textContent = persianDate;
}

updateDate();

