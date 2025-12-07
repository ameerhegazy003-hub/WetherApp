document.addEventListener('DOMContentLoaded',()=>{

const apiKey = '6210952d3e9d6d7b6055b61e1d8a6d83';

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const citySelected = document.getElementById("city-selected");
const wetherResult = document.getElementById("wether-result");

const getWeatherDataFromApi = async(city)=>{

if(!city){
    displayError("الرجاء إدخال اسم المدينة.");
    return;
}

const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ar`;

wetherResult.innerHTML=`<p class="text-center text-gray-400">جاري البحث عن الطقس...</p>`;

try{
const response = await fetch(apiUrl);

if(!response.ok){
    throw new Error("لم يتم العثور على المدينة.تاكد من الاسم.");
}

const data = await response.json();

localStorage.setItem('lastWeatherData',JSON.stringify(data));

displayWeatherData(data);



}catch(error){
    displayError(error.message);
};
}; 

const displayWeatherData = (data)=>{
    const {name,main,weather,wind,sys} = data;

    const temperature = Math.round(main.temp);
    const feelsLike = Math.round(main.feels_like);
    const description = weather[0].description;
    const humidity = main.humidity;
    const windSpeed = wind.speed;
    const pressure = main.pressure;
    const iconCode = weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',hour12: true});
    const sunset = new Date(sys.sunset * 1000).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',hour12: true});
    

    const weatherHTML = `
    <div class="flex flex-col items-center gap-[5px] mb-6">
       <h2 class="text-3xl font-bold text-cyan-500 ">${name}</h2>
       <img src="${iconUrl}" alt="${description}" class"mx-auto w-30 h-30 -my-2"></img>
       <p class = "text-5xl text-white font-bold">${temperature}°c</p>
       <p class = "text-xl text-cyan-500 font-bold">${description}</p>
       <p class = "text-lg text-gray-400 font-semibold">الاحساس الفعلي: ${feelsLike}</p>
    </div>
    
       <div class="border-t border-gray-700 pt-4">
            <ul class="space-y-1">
                
                <li class="flex justify-between items-center text-lg">
                    <span class="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>
                        الرطوبة
                    </span>
                    <span class="font-bold text-white">${humidity}%</span>
                </li>

                <li class="flex justify-between items-center text-lg">
                    <span class="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                        سرعة الرياح
                    </span>
                    <span class="font-bold text-white">${windSpeed} م/ث</span>
                </li>

                <li class="flex justify-between items-center text-lg">
                    <span class="flex items-center gap-2 text-gray-300">
                       <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                        الضغط الجوي
                    </span>
                    <span class="font-bold text-white">${pressure} hPa</span>
                </li>

                <li class="flex justify-between items-center text-lg">
                    <span class="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4V2m0 20v-2m8.364-8.364l1.414-1.414M2.222 9.636l1.414 1.414M22 12h-2M4 12H2m18 0a10 10 0 01-20 0z" /></svg>
                        الشروق
                    </span>
                    <span class="font-bold text-white">${sunrise}</span>
                </li>

                <li class="flex justify-between items-center text-lg">
                    <span class="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18V6a6 6 0 016 6h-6zm0 0H6a6 6 0 116-6v6z" /></svg>
                        الغروب
                    </span>
                    <span class="font-bold text-white">${sunset}</span>
                </li>
            </ul>
        </div>
    `;
    wetherResult.innerHTML = weatherHTML;
};

const displayError = (message)=>{
    wetherResult.innerHTML = `<p class="text-center text-red-500 font-semibold p-6">${message}</p>`;
};

searchBtn.addEventListener('click',()=>{
    getWeatherDataFromApi(cityInput.value.trim());
});
cityInput.addEventListener('keypress',(event)=>{
    if(event.key === 'Enter'){
         getWeatherDataFromApi(cityInput.value.trim());
    };
});
citySelected.addEventListener('change',()=>{
    const citySelect = citySelected.value;
    cityInput.value = citySelect;
    getWeatherDataFromApi(citySelect); 
});

const saveData = localStorage.getItem('lastWeatherData');

if(saveData){
    const parseData = JSON.parse(saveData);

    displayWeatherData(parseData);
};
});