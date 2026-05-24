document.getElementById("showBtn").addEventListener("click", () => {
    document.getElementById("collection").scrollIntoView({
        behavior: "smooth"
    });
});

function generatePrice() {
    let price =
        Math.floor(Math.random() * 400000) + 50000;

    document.getElementById("randomPrice").innerText =
        "$" + price.toLocaleString();
}

const watches = [

{
name:"SB Royal Gold",
price:"$85,000",
image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800"
},

{
name:"SB Diamond Elite",
price:"$120,000",
image:"https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800"
},

{
name:"SB Black Phantom",
price:"$95,000",
image:"https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800"
},

{
name:"SB Astronomia",
price:"$250,000",
image:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800"
}

];

function generateWatch(){

const random =
Math.floor(Math.random() * watches.length);

document.getElementById("watchImage").src =
watches[random].image;

document.getElementById("watchName").innerText =
watches[random].name;

document.getElementById("watchPrice").innerText =
watches[random].price;

}

