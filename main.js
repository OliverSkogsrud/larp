import PromptSync from "prompt-sync";

const prompt = promptSync({ sigint: true });

const SteinSaksPapir = prompt('Velg stein(1), saks(2) eller papir(3): ')

const options = ["Stein", "Saks", "Papir"]

let botAnswer = options[Math.floor(Math.random() * 2)]

