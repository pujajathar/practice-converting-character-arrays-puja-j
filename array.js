//Task 1: Decode the Following Reversed Messages
let message1 =  " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decodemes1 = message1.split('').reverse().join('');
//console.log("Decoded Message 1: ", decodemes1);
let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decodemes2 = message2.split('').reverse().join('');
//console.log("Decoded Message 2: ", decodemes2);
let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decodemes3 = message3.split('').reverse().join('');
//console.log("Decoded Message 3: ", decodemes3);
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decodemes4 = message4.split('').reverse().join('');
console.log("Decoded Messages: ", '\n 1.', decodemes1, '\n 2.', decodemes2, '\n 3.', decodemes3, '\n 4.', decodemes4);

//Task 2: Write your own reverse messages
let myMessage1 = "The first time I heard about LaunchCode, it gave me hope that I could achieve my dream of becoming a software developer.";
let rvsMyMessage1 = myMessage1.split('').reverse().join('');
//console.log("My reversed Message 1: ", rvsMyMessage1);
let myMessage2 = "If you want to achieve your dreams, you need to put in hard work.";
let rvsMyMessage2 = myMessage2.split('').reverse().join('');
//console.log("My reversed Message 2: ", rvsMyMessage2);
let myMessage3 = "Every expert was once a beginner who refused to give up.";
let rvsMyMessage3 = myMessage3.split('').reverse().join('');
//console.log("My reversed Message 3: ", rvsMyMessage3);
console.log("My reversed messages: ", '\n 1.', rvsMyMessage1, '\n 2.',  rvsMyMessage2, '\n 3.', rvsMyMessage3);