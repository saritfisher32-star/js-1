
// ג - שלב 1: משחק ניחושים אחד

// let secretNumber = Math.floor(Math.random() * 20) + 1;
// let guess;
// let attempts = 0;

// console.log("המספר הסודי הוא: " + secretNumber);

// while (guess !== secretNumber) {
//     let input = prompt("נחשי מספר בין 1 ל-20");

//     if (input === null) {
//         break;
//     }

//     guess = Number(input);
//     attempts++;

//     if (guess > secretNumber) {
//         alert("גבוה מדי");
//     } else if (guess < secretNumber) {
//         alert("נמוך מדי");
//     }
// }

// if (guess === secretNumber) {
//     let message;

//     if (attempts <= 3) {
//         message = "מדהים!";
//     } else if (attempts <= 6) {
//         message = "יפה מאוד";
//     } else {
//         message = "אפשר לשפר";
//     }

//     let result = message + " ניחשת אחרי " + attempts + " ניסיונות";

//     alert(result);
//     console.log(result);
// }

// ג - שלב 2: משחק ניחושים עם אפשרות לשחק שוב

let playAgain = true;

while (playAgain) {

    let secretNumber = Math.floor(Math.random() * 20) + 1;
    let guess;
    let attempts = 0;

    console.log("המספר הסודי הוא: " + secretNumber);

    while (guess !== secretNumber) {

        let input = prompt("נחשי מספר בין 1 ל-20");

        if (input === null) {
            playAgain = false;
            break;
        }

        guess = Number(input);
        attempts++;

        if (guess > secretNumber) {
            alert("גבוה מדי");
        } else if (guess < secretNumber) {
            alert("נמוך מדי");
        }
    }

    if (guess === secretNumber) {

        let message;

        if (attempts <= 3) {
            message = "מדהים!";
        } else if (attempts <= 6) {
            message = "יפה מאוד";
        } else {
            message = "אפשר לשפר";
        }

        let result = message + " ניחשת אחרי " + attempts + " ניסיונות";

        alert(result);
        console.log(result);

        playAgain = confirm("לשחק שוב?");
    }
}

