let Apikey = "ueAiSVow5YHws95DxKpMEhOSqi9kps3lLki2qiom";
let input = document.querySelector("input");
let button = document.querySelector("button");

button.addEventListener("click", async () => {
    let country = input.value;
   try{ let res = await fetch(`https://restcountries.com/v3.1/name/${country}`);

    let data = await res.json();

    document.querySelector(".flag").src = data[0].flags.svg;
    document.querySelector(".flag").style.display = "block";
    document.querySelector(".capitalname").innerText = data[0].capital ? `Capital: ${data[0].capital[0]}` : "Capital: Not available";
    document.querySelector(".population").innerText = `Population: ${data[0].population}`;
}catch (error) {}
    console.log("Error fetching country data:", error);
});