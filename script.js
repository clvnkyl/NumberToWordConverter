const convertBtn = document.getElementById('Convert');
const numInput = document.getElementById('numInput');

convertBtn.addEventListener('click', function(){
    showResult();
    document.getElementById('results').classList.remove('hide');
});

numInput.addEventListener('input', function() {
    if (this.value.length > 9) {
        this.value = this.value.slice(0, 9);
    }
});

document.getElementById('copyBtn').addEventListener('click', function() {
    let text = document.getElementById('result').textContent;
    navigator.clipboard.writeText(text).then(() => {}).catch(err => {
        console.error("Failed to copy: ", err);
    });
});

document.getElementById('clearBtn').addEventListener('click', function(){
    document.getElementById('results').classList.add('hide');
    numInput.value = "";
    let words = document.getElementById('result').textContent = "";
});

function showResult(){
    let number = document.getElementById("numInput").value;
    number = Number(number);
    document.getElementById("result").textContent = ConvertToWord(number); 
}

function ConvertToWord(number){
    if (number === 0){
        return "Zero";
    }
    if (number < 0){
        return "negative " + ConvertToWord(Math.abs(number));
    }

    let words = "";

    if (Math.floor(number / 1000000) > 0) {
        words += ConvertToWord(Math.floor(number / 1000000)) + " million ";
        number %= 1000000;
    }

    if (Math.floor(number / 1000) > 0) {
        words += ConvertToWord(Math.floor(number / 1000)) + " thousand ";
        number %= 1000;
    }

    if (Math.floor(number / 100) > 0) {
        words += ConvertToWord(Math.floor(number / 100)) + " hundred ";
        number %= 100;
    }

    if (number > 0){
        if (words !== "") {
            words += "and ";
        }
        let unitsMap = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];

        let tensMap = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];

        if (number < 20) {
				words += unitsMap[number];
		}
        else
        {
            words += tensMap[Math.floor(number / 10)];
            if ((number % 10) > 0) {
                words += "-" + unitsMap[number % 10];
            }
        }
    }
    return words.trim();
    
}
 