function showPage(page){

let pages=document.querySelectorAll(".page");


pages.forEach(item=>{

item.classList.add("hidden");

});


document.getElementById(page)
.classList.remove("hidden");

}





async function getPlaces(){


let box=document.getElementById("places");


try{


let response = await fetch(
"https://restcountries.com/v3.1/all"
);


let countries = await response.json();



let filtered = countries.filter(country=>{

return country.name.common;

});



box.innerHTML="";



filtered.slice(0,12).map(country=>{


box.innerHTML += `

<div class="card">

<h3>
${country.name.common}
</h3>

<p>
Capital:
${country.capital ? country.capital[0] : "Not Available"}
</p>


</div>

`;

});


}

catch(error){


box.innerHTML=
"<h3>Failed to load destinations</h3>";


}

}





document.getElementById("form")
.addEventListener("submit",function(e){


e.preventDefault();


let name=document.getElementById("username").value;


if(name===""){

document.getElementById("result").innerHTML=
"Please enter your name";

}

else{

document.getElementById("result").innerHTML=
"Form submitted successfully";

}


});