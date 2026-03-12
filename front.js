let webs = []
let time = 0
function TimeInSecs(){
    let time = Number(document.getElementById("time").value)
    console.log(time)
    
}
function WebsitesToBlock(){
    let z = document.getElementById("blocked").value
    webs.push(z)
    console.log(webs)
    addBlock(z)
}