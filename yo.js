function getAcceptableDiff(n, okDiff=0.00001) {
    return Math.round(n)-n <= okDiff ? Math.round(n) : n
}

function pad0(num) {return num< 10?"0"+num:num}

function formatMinutes(minutes) {
    if (!minutes) return ""
    else if (minutes >= 60) {
        const hours = minutes/60
        return (hours|0)+"h"+pad0(getAcceptableDiff((hours%1)*60)||"")
    }
    else return minutes+"min"
}

function parseMinutes(text) {
    if (text && typeof text==="string") {
        text = text.match(/[0-9]+(:|h)?[0-9]*/gi)?.[0]
        if (text && text.match(/(:|h)/gi)) {
            const [hours, minutes] = text.split(/:|h/g)
            return (+hours*60)+(+minutes)
        } else return (+text)||null
    } else return text||null
}


function calcTime(time) {
    const d = new Date()
    display.textContent = time >= 0 ? formatMinutes(time - (d.getHours()*60+d.getMinutes())) : "..."
}

let time = null
timeInput.oninput=()=>{
    time = parseMinutes(timeInput.value)
    calcTime(time)
}


theButton.onclick=()=>{
    calcTime(time)
}