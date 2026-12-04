console.log("به اپلیکیشن آب و هوا خوش آمدید!");
console.log("فایل جاوااسکریپت با موفقیت به HTMLمتصل شد.");
const title = document.querySelector("#title");
const message = document.querySelector("#message");
const weather = {
    temperature: 14,
    description: "باران ملایم",
    min: 17,
    max: 21

};
title.textContent = "Weather App";

function renderCurrent(weather) {
    document.querySelector("#temperature").textContent = weather.temperature + "°";
    document.querySelector("#description").textContent = weather.description
    document.querySelector("#min").textContent = weather.min + "°";
    document.querySelector("#max").textContent = weather.max + "°";

}
renderCurrent(weather)
