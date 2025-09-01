function checkAnswer(choice) {
  let resultText = "";
  if (choice === "Africa") {
    resultText = "Correct! Nigeria is in Africa";
  } else {
    resultText = "Wrong, Try Again";
    }
    
    document.getElementById("result").textContent = resultText;
}

