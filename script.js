
fetch('assets/reviews.json')
.then(res=>res.json())
.then(data=>{
const div=document.getElementById('reviews');
data.forEach(r=>{
div.innerHTML+=`<p><strong>${r.name}</strong> ⭐${r.rating}<br>${r.text}</p>`;
});
});
