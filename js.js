let movesArray = [
    document.getElementById("move1"),
    document.getElementById("move2"),
    document.getElementById("move3"),
    document.getElementById("move4")
];


function pokemon() {
    let input = document.getElementById("input").value;

    fetch("https://pokeapi.co/api/v2/pokemon/" + input )
        .then(response => response.json())
        .then(data => updatedPokemon(data));
}

function pokemonSprites(data) {
    const newImg = document.getElementById("img");
    newImg.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + data.id + ".png";
}

function pokemonCry(data) {
    const cry = document.getElementById("pokemonCry");
    cry.src = "https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/" + data.id + ".ogg";
}

function moveSet(data) {
    for (let i = 0; i < 4; i++) {
        movesArray[i].innerHTML = "";
        for (let j = 0; j < data.moves.length; j++) {
            let option = document.createElement("option");
            let moveName = data.moves[j].move.name;

            option.value = moveName;
            option.textContent = moveName;

            movesArray[i].appendChild(option);
        }
    }
}

function updatedPokemon(data) {
    currentPokemon = data;

    pokemonSprites(data);
    pokemonCry(data);
    moveSet(data);
}

function newPokemonTeam() {
    let team = document.getElementById("team");
    let img = document.createElement("img");
    let pokemonTeamAdd = document.createElement("div");
    let name = document.createElement("h3");
    let selectedMoves = [
        movesArray[0].value,
        movesArray[1].value,
        movesArray[2].value,
        movesArray[3].value
    ];

    name.textContent = currentPokemon.name.toUpperCase();
    img.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + currentPokemon.id + ".png";    
   
    pokemonTeamAdd.appendChild(name);
    pokemonTeamAdd.appendChild(img);    

    for (let i = 0; i < selectedMoves.length; i++) {
        let moveText = document.createElement("p");
        moveText.textContent = selectedMoves[i];
        pokemonTeamAdd.appendChild(moveText);
    }

    team.appendChild(pokemonTeamAdd);
}