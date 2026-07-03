const randomWordNeg = document.getElementById("random-word")
const alphabetNeg = document.getElementById("alphabet")
const failedNeg = document.getElementById('fail')
const img = document.getElementById('imgD')
const gameD = document.getElementById('game')

const randomWords = ["APPLE", "RIVER", "MOUNTAIN", "COMPUTER", "SCHOOL", "OCEAN", "GUITAR", "WINDOW", "PLANET", "BUTTERFLY"]

let pressed = []
let failed = 0

function restartGame() {
    pressed = []
    failed = 0
    failedNeg.textContent = 0
    gameD.textContent = ""
    img.src = "0.jpg"
    alphabetNeg.innerHTML = ""

    const randomNum = Math.floor(Math.random() * randomWords.length)
    const word = randomWords[randomNum]

    let hiddenWord = ""
    for (let i = 0; i < word.length; i++) {
        hiddenWord += " _ "
    }
    randomWordNeg.textContent = hiddenWord

    const alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]

    for (let i = 0; i < alphabet.length; i++) {
        const button = document.createElement("button")
        button.classList.add('btn')
        button.textContent = alphabet[i]

        button.addEventListener("click", function () {
            this.disabled = true
            pressed.push(alphabet[i])

            if (!word.includes(alphabet[i])) {
                failed++
                failedNeg.textContent = failed
                img.src = failed + ".jpg"
            }

            let newDisplay = ""
            let blanks = 0
            for (let j = 0; j < word.length; j++) {
                if (pressed.includes(word[j])) {
                    newDisplay += " " + word[j] + " "
                } else {
                    newDisplay += " _ "
                    blanks++
                }
            }
            randomWordNeg.textContent = newDisplay

            if (blanks === 0) {
                gameD.textContent = "You won!"
                setTimeout(restartGame, 2000)
            }
            if (failed === 8) {
                gameD.textContent = "You lost!"
                setTimeout(restartGame, 2000)
            }
        })

        alphabetNeg.appendChild(button)
    }
}

restartGame()