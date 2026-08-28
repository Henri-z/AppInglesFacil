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
        { pt: "Pode falar mais devagar, por favor?", en: "Could you speak more slowly, please?" },
        { pt: "Você pode me ajudar?", en: "Can you help me?" },
        { pt: "Eu estou aprendendo inglês", en: "I am learning English" },
        { pt: "Você pode repetir?", en: "Can you repeat that?" },
        { pt: "O que isso significa?", en: "What does this mean?" },
        { pt: "Eu preciso de ajuda", en: "I need help" },
        { pt: "Tudo bem", en: "It's okay" },
        { pt: "Sim", en: "Yes" },
        { pt: "Não", en: "No" }
    ],

    aeroporto: [
        { pt: "Onde fica o aeroporto?", en: "Where is the airport?" },
        { pt: "Onde fica o portão de embarque?", en: "Where is the boarding gate?" },
        { pt: "Onde fica a área de retirada de bagagem?", en: "Where is baggage claim?" },
        { pt: "Onde fica o banheiro?", en: "Where is the bathroom?" },
        { pt: "Onde está minha bagagem?", en: "Where is my luggage?" },
        { pt: "Este é o portão correto?", en: "Is this the correct gate?" },
        { pt: "Meu voo está atrasado?", en: "Is my flight delayed?" },
        { pt: "Onde faço o check-in?", en: "Where do I check in?" },
        { pt: "Onde fica a imigração?", en: "Where is immigration?" },
        { pt: "Onde fica a alfândega?", en: "Where is customs?" },
        { pt: "Onde pego minha bagagem?", en: "Where do I get my luggage?" },
        { pt: "Meu voo foi cancelado?", en: "Has my flight been canceled?" },
        { pt: "Qual é o número do meu portão?", en: "What is my gate number?" },
        { pt: "A que horas começa o embarque?", en: "What time does boarding start?" },
        { pt: "Preciso mostrar meu passaporte?", en: "Do I need to show my passport?" },
        { pt: "Onde posso trocar dinheiro?", en: "Where can I exchange money?" }
    ],

    hotel: [
        { pt: "Eu tenho uma reserva", en: "I have a reservation" },
        { pt: "Meu nome é...", en: "My name is..." },
        { pt: "Onde fica meu quarto?", en: "Where is my room?" },
        { pt: "Qual é o número do quarto?", en: "What is the room number?" },
        { pt: "A que horas é o café da manhã?", en: "What time is breakfast?" },
        { pt: "Preciso de uma toalha", en: "I need a towel" },
        { pt: "O Wi-Fi funciona?", en: "Does the Wi-Fi work?" },
        { pt: "Qual é a senha do Wi-Fi?", en: "What is the Wi-Fi password?" },
        { pt: "Onde fica o elevador?", en: "Where is the elevator?" },
        { pt: "Onde fica a recepção?", en: "Where is the reception?" },
        { pt: "Posso fazer o check-in?", en: "Can I check in?" },
        { pt: "Posso fazer o check-out?", en: "Can I check out?" },
        { pt: "Preciso de outra chave", en: "I need another key" },
        { pt: "O ar-condicionado não está funcionando", en: "The air conditioning is not working" },
        { pt: "O quarto está muito frio", en: "The room is too cold" },
        { pt: "O quarto está muito quente", en: "The room is too hot" },
        { pt: "Preciso de ajuda com minha bagagem", en: "I need help with my luggage" }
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
        { pt: "Isso é picante?", en: "Is this spicy?" },
        { pt: "Eu gostaria de um café", en: "I would like a coffee" },
        { pt: "Sem cebola, por favor", en: "No onions, please" },
        { pt: "Sem molho, por favor", en: "No sauce, please" },
        { pt: "Eu tenho alergia a...", en: "I am allergic to..." },
        { pt: "Isso contém amendoim?", en: "Does this contain peanuts?" },
        { pt: "Está delicioso", en: "It's delicious" },
        { pt: "Posso levar para viagem?", en: "Can I get this to go?" }
    ],

    compras: [
        { pt: "Quanto custa?", en: "How much is it?" },
        { pt: "Quanto custa isso?", en: "How much does this cost?" },
        { pt: "Você tem outro tamanho?", en: "Do you have another size?" },
        { pt: "Você tem um tamanho maior?", en: "Do you have a bigger size?" },
        { pt: "Você tem um tamanho menor?", en: "Do you have a smaller size?" },
        { pt: "Posso experimentar?", en: "Can I try it on?" },
        { pt: "Onde fica o caixa?", en: "Where is the checkout?" },
        { pt: "Eu só estou olhando", en: "I'm just looking" },
        { pt: "Você tem outra cor?", en: "Do you have another color?" },
        { pt: "Eu gostei disso", en: "I like this" },
        { pt: "Eu não gostei", en: "I don't like it" },
        { pt: "É muito caro", en: "It's too expensive" },
        { pt: "Você tem algo mais barato?", en: "Do you have something cheaper?" },
        { pt: "Posso pagar em dinheiro?", en: "Can I pay in cash?" },
        { pt: "Posso pagar com cartão?", en: "Can I pay by card?" }
    ],

    carro: [
        { pt: "Eu tenho uma reserva", en: "I have a reservation" },
        { pt: "Onde retiro o carro?", en: "Where do I pick up the car?" },
        { pt: "Onde devolvo o carro?", en: "Where do I return the car?" },
        { pt: "O seguro está incluído?", en: "Is insurance included?" },
        { pt: "Preciso abastecer o carro", en: "I need to get gas" },
        { pt: "Onde fica o posto de gasolina?", en: "Where is the gas station?" },
        { pt: "Pode me ajudar?", en: "Can you help me?" },
        { pt: "Onde está o carro?", en: "Where is the car?" },
        { pt: "Onde estão as chaves?", en: "Where are the keys?" },
        { pt: "O carro não está funcionando", en: "The car is not working" },
        { pt: "O pneu está furado", en: "The tire is flat" },
        { pt: "Preciso de assistência", en: "I need assistance" },
        { pt: "Onde fica o estacionamento?", en: "Where is the parking lot?" }
    ],

    direcoes: [
        { pt: "Onde fica...?", en: "Where is...?" },
        { pt: "Como eu chego lá?", en: "How do I get there?" },
        { pt: "É longe?", en: "Is it far?" },
        { pt: "É perto?", en: "Is it close?" },
        { pt: "Vire à esquerda", en: "Turn left" },
        { pt: "Vire à direita", en: "Turn right" },
        { pt: "Siga em frente", en: "Go straight" },
        { pt: "Você pode me mostrar no mapa?", en: "Can you show me on the map?" },
        { pt: "Estou procurando este endereço", en: "I am looking for this address" },
        { pt: "Qual caminho devo seguir?", en: "Which way should I go?" },
        { pt: "É nessa direção?", en: "Is it this way?" },
        { pt: "Onde fica o centro?", en: "Where is downtown?" },
        { pt: "Onde fica a estação?", en: "Where is the station?" }
    ],

    dinheiro: [
        { pt: "Quanto custa?", en: "How much is it?" },
        { pt: "Posso pagar com cartão?", en: "Can I pay by card?" },
        { pt: "Você aceita dinheiro?", en: "Do you accept cash?" },
        { pt: "Você aceita cartão?", en: "Do you accept cards?" },
        { pt: "Eu preciso de dinheiro", en: "I need cash" },
        { pt: "Onde fica um caixa eletrônico?", en: "Where is an ATM?" },
        { pt: "Onde posso sacar dinheiro?", en: "Where can I withdraw money?" },
        { pt: "Qual é o preço?", en: "What is the price?" },
        { pt: "Onde posso trocar dinheiro?", en: "Where can I exchange money?" }
    ],

    emergencia: [
        { pt: "Preciso de ajuda", en: "I need help" },
        { pt: "Chame a polícia", en: "Call the police" },
        { pt: "Chame uma ambulância", en: "Call an ambulance" },
        { pt: "Onde fica o hospital?", en: "Where is the hospital?" },
        { pt: "Estou perdido", en: "I am lost" },
        { pt: "Preciso de um médico", en: "I need a doctor" },
        { pt: "É uma emergência", en: "It's an emergency" },
        { pt: "Estou machucado", en: "I am injured" },
        { pt: "Preciso de um hospital", en: "I need a hospital" },
        { pt: "Onde fica a farmácia?", en: "Where is the pharmacy?" }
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
        { pt: "Agora", en: "Now" },
        { pt: "Aberto", en: "Open" },
        { pt: "Fechado", en: "Closed" },
        { pt: "Frente", en: "Front" },
        { pt: "Atrás", en: "Back" }
    ],

    numeros: [
        { pt: "Zero", en: "Zero" },
        { pt: "Um", en: "One" },
        { pt: "Dois", en: "Two" },
        { pt: "Três", en: "Three" },
        { pt: "Quatro", en: "Four" },
        { pt: "Cinco", en: "Five" },
        { pt: "Seis", en: "Six" },
        { pt: "Sete", en: "Seven" },
        { pt: "Oito", en: "Eight" },
        { pt: "Nove", en: "Nine" },
        { pt: "Dez", en: "Ten" },
        { pt: "Onze", en: "Eleven" },
        { pt: "Doze", en: "Twelve" },
        { pt: "Treze", en: "Thirteen" },
        { pt: "Quatorze", en: "Fourteen" },
        { pt: "Quinze", en: "Fifteen" },
        { pt: "Dezesseis", en: "Sixteen" },
        { pt: "Dezessete", en: "Seventeen" },
        { pt: "Dezoito", en: "Eighteen" },
        { pt: "Dezenove", en: "Nineteen" },
        { pt: "Vinte", en: "Twenty" },
        { pt: "Trinta", en: "Thirty" },
        { pt: "Quarenta", en: "Forty" },
        { pt: "Cinquenta", en: "Fifty" },
        { pt: "Cem", en: "One hundred" },
        { pt: "Mil", en: "One thousand" }
    ],

    horarios: [
        { pt: "Que horas são?", en: "What time is it?" },
        { pt: "Que horas são agora?", en: "What time is it now?" },
        { pt: "A que horas abre?", en: "What time does it open?" },
        { pt: "A que horas fecha?", en: "What time does it close?" },
        { pt: "A que horas começa?", en: "What time does it start?" },
        { pt: "A que horas termina?", en: "What time does it end?" },
        { pt: "Que horas devemos sair?", en: "What time should we leave?" },
        { pt: "É muito cedo?", en: "Is it too early?" },
        { pt: "É muito tarde?", en: "Is it too late?" },
        { pt: "Quanto tempo falta?", en: "How much time is left?" },
        { pt: "Hoje de manhã", en: "This morning" },
        { pt: "Hoje à tarde", en: "This afternoon" },
        { pt: "Hoje à noite", en: "Tonight" }
    ],

    tempo: [
        { pt: "Hoje", en: "Today" },
        { pt: "Amanhã", en: "Tomorrow" },
        { pt: "Ontem", en: "Yesterday" },
        { pt: "Agora", en: "Now" },
        { pt: "Depois", en: "Later" },
        { pt: "Antes", en: "Before" },
        { pt: "Depois do almoço", en: "After lunch" },
        { pt: "De manhã", en: "In the morning" },
        { pt: "À tarde", en: "In the afternoon" },
        { pt: "À noite", en: "At night" },
        { pt: "Esta semana", en: "This week" },
        { pt: "Na próxima semana", en: "Next week" },
        { pt: "Semana passada", en: "Last week" },
        { pt: "Este mês", en: "This month" },
        { pt: "No próximo mês", en: "Next month" },
        { pt: "Quanto tempo?", en: "How long?" }
    ],

    transito: [
        { pt: "Onde fica um posto de gasolina?", en: "Where is a gas station?" },
        { pt: "Onde posso abastecer?", en: "Where can I get gas?" },
        { pt: "Onde fica o estacionamento?", en: "Where is the parking lot?" },
        { pt: "Onde posso estacionar?", en: "Where can I park?" },
        { pt: "Tem estacionamento por aqui?", en: "Is there parking around here?" },
        { pt: "Onde fica a estrada principal?", en: "Where is the main road?" },
        { pt: "Onde fica a rodovia?", en: "Where is the highway?" },
        { pt: "Tem trânsito?", en: "Is there traffic?" },
        { pt: "O trânsito está pesado?", en: "Is the traffic heavy?" },
        { pt: "Esta estrada está aberta?", en: "Is this road open?" },
        { pt: "Esta estrada está fechada?", en: "Is this road closed?" },
        { pt: "Onde fica o pedágio?", en: "Where is the toll?" },
        { pt: "Quanto custa o pedágio?", en: "How much is the toll?" }
    ],

    lugares: [
        { pt: "Onde fica o centro?", en: "Where is downtown?" },
        { pt: "Onde fica o supermercado?", en: "Where is the supermarket?" },
        { pt: "Onde fica a farmácia?", en: "Where is the pharmacy?" },
        { pt: "Onde fica o hospital?", en: "Where is the hospital?" },
        { pt: "Onde fica o banco?", en: "Where is the bank?" },
        { pt: "Onde fica o restaurante?", en: "Where is the restaurant?" },
        { pt: "Onde fica o hotel?", en: "Where is the hotel?" },
        { pt: "Onde fica a estação de trem?", en: "Where is the train station?" },
        { pt: "Onde fica a estação de ônibus?", en: "Where is the bus station?" },
        { pt: "Onde fica a praia?", en: "Where is the beach?" },
        { pt: "Onde fica o shopping?", en: "Where is the mall?" },
        { pt: "Onde fica o banheiro?", en: "Where is the bathroom?" },
        { pt: "Onde fica a delegacia?", en: "Where is the police station?" },
        { pt: "Onde fica o aeroporto?", en: "Where is the airport?" }
    ],

    dias: [
        { pt: "Segunda-feira", en: "Monday" },
        { pt: "Terça-feira", en: "Tuesday" },
        { pt: "Quarta-feira", en: "Wednesday" },
        { pt: "Quinta-feira", en: "Thursday" },
        { pt: "Sexta-feira", en: "Friday" },
        { pt: "Sábado", en: "Saturday" },
        { pt: "Domingo", en: "Sunday" },
        { pt: "Hoje", en: "Today" },
        { pt: "Amanhã", en: "Tomorrow" },
        { pt: "Ontem", en: "Yesterday" },
        { pt: "Fim de semana", en: "Weekend" },
        { pt: "Durante a semana", en: "During the week" }
    ],

    cores: [
        { pt: "Vermelho", en: "Red" },
        { pt: "Azul", en: "Blue" },
        { pt: "Verde", en: "Green" },
        { pt: "Amarelo", en: "Yellow" },
        { pt: "Laranja", en: "Orange" },
        { pt: "Roxo", en: "Purple" },
        { pt: "Rosa", en: "Pink" },
        { pt: "Preto", en: "Black" },
        { pt: "Branco", en: "White" },
        { pt: "Cinza", en: "Gray" },
        { pt: "Marrom", en: "Brown" },
        { pt: "Dourado", en: "Gold" },
        { pt: "Prateado", en: "Silver" }
    ],

    alimentos: [
        { pt: "Água", en: "Water" },
        { pt: "Café", en: "Coffee" },
        { pt: "Leite", en: "Milk" },
        { pt: "Suco", en: "Juice" },
        { pt: "Pão", en: "Bread" },
        { pt: "Arroz", en: "Rice" },
        { pt: "Feijão", en: "Beans" },
        { pt: "Carne", en: "Meat" },
        { pt: "Frango", en: "Chicken" },
        { pt: "Peixe", en: "Fish" },
        { pt: "Ovo", en: "Egg" },
        { pt: "Queijo", en: "Cheese" },
        { pt: "Batata", en: "Potato" },
        { pt: "Salada", en: "Salad" },
        { pt: "Fruta", en: "Fruit" },
        { pt: "Maçã", en: "Apple" },
        { pt: "Banana", en: "Banana" },
        { pt: "Laranja", en: "Orange" },
        { pt: "Carne bovina", en: "Beef" },
        { pt: "Carne de porco", en: "Pork" },
        { pt: "Frango frito", en: "Fried chicken" },
        { pt: "Batata frita", en: "French fries" },
        { pt: "Hambúrguer", en: "Hamburger" },
        { pt: "Sanduíche", en: "Sandwich" },
        { pt: "Sobremesa", en: "Dessert" }
    ]

};


const nomesCategorias = {

    basico: "Frases Básicas",
    aeroporto: "Aeroporto",
    hotel: "Hotel",
    restaurante: "Restaurante",
    compras: "Compras",
    carro: "Aluguel de Carro",
    direcoes: "Direções",
    dinheiro: "Dinheiro",
    emergencia: "Emergências",
    palavras: "Palavras Úteis",
    numeros: "Números",
    horarios: "Horários",
    tempo: "Tempo",
    transito: "Trânsito",
    lugares: "Lugares",
    dias: "Dias da Semana",
    cores: "Cores",
    alimentos: "Alimentos"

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

    titulo.textContent = nomesCategorias[categoria];

    main.appendChild(titulo);


    // FRASES

    if (!frases[categoria]) {

        return;

    }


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