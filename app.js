const frases = {

    basico: [
        { pt: "Olá", en: "Hello" },
        { pt: "Bom dia", en: "Good morning" },
        { pt: "Boa tarde", en: "Good afternoon" },
        { pt: "Boa noite", en: "Good evening" },
        { pt: "Por favor", en: "Please" },
        { pt: "Obrigado(a)", en: "Thank you" },
        { pt: "Desculpe", en: "Sorry" },
        { pt: "Com licença", en: "Excuse me" },
        { pt: "Eu não falo inglês", en: "I don't speak English" },
        { pt: "Eu não entendo", en: "I don't understand" },
        { pt: "Você fala português?", en: "Do you speak Portuguese?" },
        { pt: "Pode falar mais devagar, por favor?", en: "Could you speak more slowly, please?" }
    ],

    aeroporto: [
        { pt: "Onde fica o aeroporto?", en: "Where is the airport?" },
        { pt: "Onde fica o portão de embarque?", en: "Where is the boarding gate?" },
        { pt: "Onde fica a área de retirada de bagagem?", en: "Where is baggage claim?" },
        { pt: "Onde fica o banheiro?", en: "Where is the bathroom?" },
        { pt: "Onde está minha bagagem?", en: "Where is my luggage?" },
        { pt: "Este é o portão correto?", en: "Is this the correct gate?" },
        { pt: "Meu voo está atrasado?", en: "Is my flight delayed?" },
        { pt: "Onde faço o check-in?", en: "Where do I check in?" }
    ],

    hotel: [
        { pt: "Eu tenho uma reserva", en: "I have a reservation" },
        { pt: "Meu nome é...", en: "My name is..." },
        { pt: "Onde fica meu quarto?", en: "Where is my room?" },
        { pt: "Qual é o número do quarto?", en: "What is the room number?" },
        { pt: "A que horas é o café da manhã?", en: "What time is breakfast?" },
        { pt: "Preciso de uma toalha", en: "I need a towel" },
        { pt: "O Wi-Fi funciona?", en: "Does the Wi-Fi work?" },
        { pt: "Qual é a senha do Wi-Fi?", en: "What is the Wi-Fi password?" }
    ],

    restaurante: [
        { pt: "Uma mesa para duas pessoas, por favor", en: "A table for two, please" },
        { pt: "Posso ver o cardápio?", en: "Can I see the menu?" },
        { pt: "Eu gostaria de pedir isso", en: "I would like to order this" },
        { pt: "O que você recomenda?", en: "What do you recommend?" },
        { pt: "Eu gostaria de água, por favor", en: "I would like water, please" },
        { pt: "Sem gelo, por favor", en: "No ice, please" },
        { pt: "A conta, por favor", en: "The check, please" },
        { pt: "Posso pagar com cartão?", en: "Can I pay by card?" },
        { pt: "Isso é picante?", en: "Is this spicy?" }
    ],

    compras: [
        { pt: "Quanto custa?", en: "How much is it?" },
        { pt: "Quanto custa isso?", en: "How much does this cost?" },
        { pt: "Você tem outro tamanho?", en: "Do you have another size?" },
        { pt: "Você tem um tamanho maior?", en: "Do you have a bigger size?" },
        { pt: "Você tem um tamanho menor?", en: "Do you have a smaller size?" },
        { pt: "Posso experimentar?", en: "Can I try it on?" },
        { pt: "Onde fica o caixa?", en: "Where is the checkout?" },
        { pt: "Eu só estou olhando", en: "I'm just looking" }
    ],

    carro: [
        { pt: "Eu tenho uma reserva", en: "I have a reservation" },
        { pt: "Onde retiro o carro?", en: "Where do I pick up the car?" },
        { pt: "Onde devolvo o carro?", en: "Where do I return the car?" },
        { pt: "O seguro está incluído?", en: "Is insurance included?" },
        { pt: "Preciso abastecer o carro", en: "I need to get gas" },
        { pt: "Onde fica o posto de gasolina?", en: "Where is the gas station?" },
        { pt: "Pode me ajudar?", en: "Can you help me?" }
    ],

    direcoes: [
        { pt: "Onde fica...?", en: "Where is...?" },
        { pt: "Como eu chego lá?", en: "How do I get there?" },
        { pt: "É longe?", en: "Is it far?" },
        { pt: "É perto?", en: "Is it close?" },
        { pt: "Vire à esquerda", en: "Turn left" },
        { pt: "Vire à direita", en: "Turn right" },
        { pt: "Siga em frente", en: "Go straight" },
        { pt: "Onde fica o banheiro?", en: "Where is the bathroom?" }
    ],

    dinheiro: [
        { pt: "Quanto custa?", en: "How much is it?" },
        { pt: "Posso pagar com cartão?", en: "Can I pay by card?" },
        { pt: "Você aceita dinheiro?", en: "Do you accept cash?" },
        { pt: "Você aceita cartão?", en: "Do you accept cards?" },
        { pt: "Eu preciso de dinheiro", en: "I need cash" },
        { pt: "Onde fica um caixa eletrônico?", en: "Where is an ATM?" }
    ],

    emergencia: [
        { pt: "Preciso de ajuda", en: "I need help" },
        { pt: "Chame a polícia", en: "Call the police" },
        { pt: "Chame uma ambulância", en: "Call an ambulance" },
        { pt: "Onde fica o hospital?", en: "Where is the hospital?" },
        { pt: "Estou perdido", en: "I am lost" },
        { pt: "Preciso de um médico", en: "I need a doctor" },
        { pt: "É uma emergência", en: "It's an emergency" }
    ],

    palavras: [
        { pt: "Banheiro", en: "Bathroom" },
        { pt: "Água", en: "Water" },
        { pt: "Comida", en: "Food" },
        { pt: "Dinheiro", en: "Money" },
        { pt: "Cartão", en: "Card" },
        { pt: "Esquerda", en: "Left" },
        { pt: "Direita", en: "Right" },
        { pt: "Entrada", en: "Entrance" },
        { pt: "Saída", en: "Exit" },
        { pt: "Ajuda", en: "Help" },
        { pt: "Hoje", en: "Today" },
        { pt: "Amanhã", en: "Tomorrow" },
        { pt: "Agora", en: "Now" }
    ]

};


function abrirCategoria(categoria) {

    const main = document.querySelector("main");

    main.innerHTML = "";


    // BOTÃO VOLTAR

    const botaoVoltar = document.createElement("button");

    botaoVoltar.textContent = "← Voltar";

    botaoVoltar.type = "button";

    botaoVoltar.onclick = function() {

        location.reload();

    };

    main.appendChild(botaoVoltar);


    // TÍTULO

    const titulo = document.createElement("h2");

    titulo.textContent = "Frases Básicas";

    main.appendChild(titulo);


    // FRASES

    frases[categoria].forEach(function(frase) {

        const portugues = document.createElement("p");

        portugues.textContent = frase.pt;

        main.appendChild(portugues);


        const ingles = document.createElement("p");

        ingles.textContent = frase.en;

        main.appendChild(ingles);


        const botao = document.createElement("button");

        botao.textContent = "🔊";

        botao.type = "button";

        botao.onclick = function() {

            falarFrase(frase.en);

        };

        main.appendChild(botao);

    });

}


function falarFrase(texto) {

    speechSynthesis.cancel();

    const fala = new SpeechSynthesisUtterance(texto);

    fala.lang = "en-US";

    fala.rate = 0.99;

    const vozes = speechSynthesis.getVoices();

    const vozAmericana = vozes.find(function(voz) {

        return voz.lang === "en-US";

    });

    if (vozAmericana) {

        fala.voice = vozAmericana;

    }

    speechSynthesis.speak(fala);

}