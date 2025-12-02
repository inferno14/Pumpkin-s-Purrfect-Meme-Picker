import {catsData} from './data.js';

const emotionRadiosEl = document.getElementById("emotion-radios");
const getImageBtn = document.querySelector('#get-image-btn');
const gifOnlyEl = document.getElementById("gif-only");
const innerModalEl = document.getElementById("inner-modal");
const modalEl = document.getElementById("modal");
const closeModalBtn = document.getElementById("close-modal-btn");

emotionRadiosEl.addEventListener("change", highlightCheckedOption);

getImageBtn.addEventListener('click', renderCat);

closeModalBtn.addEventListener("click", closeModal);

function renderEmotionsRadios(cats){
    const emotions = getAllEmotionsArray(cats);
    let radioButtons = ``;

    for(let emotion of emotions){
        radioButtons += `<div class="radio">
                            <label for="${emotion}">${emotion}</label>
                            <input type="radio" id="${emotion}" class="radio" name="radioEmotions" value="${emotion}">
                         </div>`;
    }

    emotionRadiosEl.innerHTML = radioButtons;
}

function getAllEmotionsArray(cats){
    const allEmotionsArray = [];

    for(let cat of cats){
        for(let emotion of cat.emotionTags){
            if(!allEmotionsArray.includes(emotion)){
                 allEmotionsArray.push(emotion);
            }
        }
    }

    return allEmotionsArray;
}

function highlightCheckedOption(e){
    const allItems = document.getElementsByClassName("radio");

    for(let item of allItems){
        item.classList.remove("highlight");
    }

    document.getElementById(e.target.id).parentElement.classList.add("highlight");
}

function renderCat(){
    const matchedCat = getSingleObject();
    const stringHtml = `
                    <img
                    alt="${matchedCat.alt}"
                    src="./images/${matchedCat.image}"
                    >
    `;

    innerModalEl.innerHTML = stringHtml;
    modalEl.style.display = "flex";
}

function getSingleObject(){
    const cats = getMatchingCatsArray();

    if(cats.length === 1){
        return cats[0];
    }
    else{
        const randomNuber = Math.floor(Math.random() * cats.length);

        return cats[randomNuber];
    }
}

function getMatchingCatsArray(){
   if(document.querySelector('input[type="radio"]:checked')){
    const selectedEmotion = document.querySelector('input[type="radio"]:checked').value;
    const isGif = gifOnlyEl.checked;

    const matchingCatsArray = catsData.filter(function(cat){
        if(isGif){
            return cat.emotionTags.includes(selectedEmotion) && cat.isGif;
        }else{
            return cat.emotionTags.includes(selectedEmotion);
        }
    });

    return matchingCatsArray;
   }
}

function closeModal(){
    modalEl.style.display = "none";
}

renderEmotionsRadios(catsData);
