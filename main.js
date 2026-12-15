import PromptSync from "prompt-sync";

const prompt = promptSync({ sigint: true });

const SteinSaksPapir = prompt('Velg stein(1), saks(2) eller papir(3): ')

const options = ["Stein", "Saks", "Papir"]

let botAnswer = options[Math.floor(Math.random() * 2)]
if (SteinSaksPapir == 1) {
    if (botAnswer == "Stein") {
        console.log("Uavgjort! Bot valgte Stein")
    }
    else if (botAnswer == "saks") {
        console.log ("du vant, bot valgte saks")     
    }
    else if (botAnswer == "papir")  {
        console.log ("bot vant bot valgte papir")
    }
}

