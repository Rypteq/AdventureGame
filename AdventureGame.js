const readline = require("readline-sync");
//get player name using readline-sync
let playerName = "";
/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/

let playerHealth = 100;
let playerGold = 20;
let playerLocation = "Village";
let gameRunning = true;
let inventory = [];
// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");

//ask for player name
playerName = readline.question("whats your Adventure name: ");
console.log("Welcome, " + playerName);

//display starting gold ammount
console.log("you currently have: " + playerGold + " gold coins.");