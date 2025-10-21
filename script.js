const getJokeBtn=document.querySelector(".btn");
const parent=document.querySelector('.parent');
let url="https://official-joke-api.appspot.com/random_joke";


let joke={};
getJokeBtn.addEventListener('click',()=>{
    fetch(url)
    .then((res)=>{
        
        res.json().then((data)=>{
            joke=data;

            const oldJoke = document.querySelector('.joke-container');
            const oldEmoji=document.querySelector('.laugh');
            if(oldEmoji) oldEmoji.remove();
            if (oldJoke) oldJoke.remove();

            const jokeContainer=document.createElement('div');
            jokeContainer.classList.add('joke-container');
            jokeContainer.innerHTML=`<p class="para">
                        ${joke.setup} <br> <strong> Here is your Punchline:</strong> ${joke.punchline}
                    </p>`;
            parent.appendChild(jokeContainer);

            const laugh=document.createElement('div');
            laugh.classList.add('laugh')
            laugh.innerHTML=`<i class="fa-solid fa-face-grin-squint-tears fa-bounce emoji"></i>
            <i class="fa-duotone fa-solid fa-face-grin-tears fa-bounce emoji"></i>`;
            parent.appendChild(laugh);


        })
    })
});