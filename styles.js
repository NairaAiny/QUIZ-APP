   const questions = [ 
       { 
         question: "What is 2 + 2?", 
         options: ["3", "4", "5", "6"], 
         answer: "4" 
       }, 
       { 
         question: "What is the capital of France?", 
         options: ["Paris", "London", "Berlin", "Madrid"], 
         answer: "Paris" 
       }, 
       { 
         question: "Which planet is known as the Red Planet?", 
         options: ["Venus", "Mars", "Jupiter", "Saturn"], 
         answer: "Mars" 
       } 
     ]; 
 
     let currentQuestion = 0; 
     let score = 0; 
 
     const questionEl = document.getElementById('question'); 
     const optionsEl = document.getElementById('options'); 
     const feedbackEl = document.getElementById('feedback'); 
     const nextBtn = document.getElementById('next-btn'); 
     const scoreEl = document.getElementById('score'); 
 
     function renderQuestion() { 
       const q = questions[currentQuestion]; 
       questionEl.textContent = q.question; 
       optionsEl.innerHTML = ''; 
       q.options.forEach((option, index) => { 
         const div = document.createElement('div'); 
         div.className = 'option'; 
         div.textContent = option; 
         div.addEventListener('click', () => checkAnswer(option)); 
         optionsEl.appendChild(div); 
       }); 
       feedbackEl.classList.add('hidden'); 
       nextBtn.classList.add('hidden'); 
     } 
 
     renderQuestion(); 
       function checkAnswer(selected) { 
       const q = questions[currentQuestion]; 
       const options = optionsEl.querySelectorAll('.option'); 
       options.forEach(opt => opt.style.pointerEvents = 'none'); 
       if (selected === q.answer) { 
         score++; 
         scoreEl.textContent = `Score: ${score}`; 
         feedbackEl.textContent = 'Correct!'; 
         feedbackEl.classList.remove('hidden'); 
         
optionsEl.querySelectorAll('.option')[q.options.indexOf(selected)].classList.add('correct'); 
       } else { 
         feedbackEl.textContent = `Incorrect! The answer is ${q.answer}.`; 
         feedbackEl.classList.remove('hidden'); 
         
optionsEl.querySelectorAll('.option')[q.options.indexOf(selected)].classList.add('incorrect'); 
       } 
       if (currentQuestion < questions.length - 1) { 
         nextBtn.classList.remove('hidden'); 
       } else { 
         feedbackEl.textContent += ` Quiz finished! Final Score: ${score}/${questions.length}`; 
         nextBtn.classList.add('hidden'); 
       } 
     } 
         nextBtn.addEventListener('click', () => { 
       currentQuestion++; 
       renderQuestion(); 
     });
          function resetQuiz() { 
       currentQuestion = 0; 
       score = 0; 
       scoreEl.textContent = 'Score: 0'; 
       renderQuestion(); 
     } 
 
          function resetQuiz() { 
       currentQuestion = 0; 
       score = 0; 
       scoreEl.textContent = 'Score: 0'; 
       renderQuestion(); 
     }
      