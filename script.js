function showPage(pageId){          

    document.getElementById("my_portfolio").style.display = 'none'
    document.getElementById("about").style.display = "none"
    document.getElementById("service").style.display = "none"
    document.getElementById('home').style.display = "none"

    document.getElementById(pageId).style.display = "block"
}
function setActive(element){
    let links = document.querySelectorAll("nav a")
    links.forEach(link => {

        link.classList.remove("active");
    });

    element.classList.add("active");
}

function hello(){
    alert('Wellcome, to my Website')
}