// ד - משחק ניחושים גרסה 2

// בחירת מספר סודי
let secret = Math.floor(Math.random() * 20) + 1;

// להדפיס את המספר הסודי לצורך בדיקה בלבד
console.log(secret);

// מחרוזת שתכיל את כל הכפתורים
let html = "";

// יצירת 20 כפתורים
for (let i = 1; i <= 20; i++) {

    let action;

    if (i < secret) {
        action = `alert('${i} קטן מהמספר הסודי. נסי מספר גדול יותר')`;

    } else if (i > secret) {
        action = `alert('${i} גדול מהמספר הסודי. נסי מספר קטן יותר')`;

    } else {
        action = `document.body.style.color = 'green'; document.body.innerHTML = '<h1>כל הכבוד! ניחשת נכון, המספר הסודי הוא ${secret}.</h1>'`;
    }

    // הוספת הכפתור למחרוזת
    html += `<button onclick="${action}">${i}</button>`;
}

// הצגת כל הכפתורים בדף
document.body.innerHTML = html;