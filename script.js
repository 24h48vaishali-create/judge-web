let participants = [];

function addParticipant(){
    let name = document.getElementById("participantName").value.trim();

    if(name===""){
        alert("Enter participant name");
        return;
    }

    participants.push({
        name:name,
        score:0
    });

    document.getElementById("participantName").value="";

    showParticipants();
    showLeaderboard();
}

function updateScore(index,value){
    participants[index].score = Number(value);
    showLeaderboard();
}

function showParticipants(){
    let data="";

    for(let i=0;i<participants.length;i++){
        data += `
        <div class="card">
            <span>${participants[i].name}</span>
            <input
                type="number"
                min="0"
                max="10"
                class="score-input"
                value="${participants[i].score}"
                onchange="updateScore(${i},this.value)">
        </div>`;
    }

    document.getElementById("participants").innerHTML=data;
}

function medal(i){
    if(i===0) return "🥇";
    if(i===1) return "🥈";
    if(i===2) return "🥉";
    return "🏅";
}

function showLeaderboard(){
    let sorted=[...participants].sort((a,b)=>b.score-a.score);

    let data="";

    for(let i=0;i<sorted.length;i++){
        data += `
        <div class="rank">
            <span class="medal">${medal(i)}</span>
            <span>${sorted[i].name}</span>
            <span>${sorted[i].score}/10</span>
        </div>`;
    }

    document.getElementById("leaderboard").innerHTML=data;
}