function playSound(piano){

    const audio = document.getElementById(piano);

    if(audio){
        audio.currentTime = 0;
        audio.play();
    }
}
document.addEventListener("keydown", (e) => {
    if(e.key === "a"){
        playSound("C");
    }
    else if(e.key === "s"){
        playSound("D");
    }
    else if(e.key === "d"){
        playSound("E");
    }
    else if(e.key === "f"){
        playSound("F");
    }
    else if(e.key === "g"){
        playSound("G");
    }
    else if(e.key === "h"){
        playSound("A");
    }
    else if(e.key === "j"){
        playSound("B");
    }
    else if(e.key === "w"){
        playSound("C#");
    }
    else if(e.key === "e"){
        playSound("D#");
    }
    else if(e.key === "t"){
        playSound("F#");
    }
    else if(e.key === "y"){
        playSound("G#");
    }
    else if(e.key === "u"){
        playSound("A#");
    }
});
    
document.querySelectorAll(".white, .black")
.forEach(key => {
    key.addEventListener("click", () => {
        playSound(key.innerText);
    });
});