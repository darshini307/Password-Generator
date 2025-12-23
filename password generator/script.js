
function generate(){
    let str=""
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    for (let index = 0; index < 12; index++) {
        str+=letters[Math.floor(Math.random()*letters.length)]
        
    }
    let res1 = document.getElementById("res");
    res1.innerText =str;
}