const navToggle = document.querySelector(".navbar_toggle");
const navLinks = document.querySelector(".navbar_links");
const openMenu = document.querySelector(".open");
const closeMenu = document.querySelector(".close");
const mainContainer = document.querySelector(".crowdfunding-container");

function toggleNavbar (){
  navLinks.classList.toggle("open_navlinks");
  openMenu.classList.toggle("hide-open");
  closeMenu.classList.toggle("show-close");
  mainContainer.classList.toggle("add-overlay");
}

navToggle.addEventListener("click",toggleNavbar);

window.addEventListener("resize", () => {
  if(window.innerWidth > 768){
    mainContainer.classList.remove("add-overlay");
  } else{
    if(navLinks.classList.contains("open_navlinks")){
      mainContainer.classList.add("add-overlay");
    }
  }
})


const bookMark = document.querySelector(".bookmark");
const bookmarkText = document.querySelector(".bookmark-text");

bookMark.addEventListener("click", () => {
    bookMark.classList.toggle("bookmarked");

    if (bookMark.classList.contains("bookmarked")) {
      bookmarkText.textContent = "Bookmarked";    
    } else {
      bookmarkText.textContent = "Bookmark";         
    }
})


const completedWrapper = document.querySelector(".completed-wrapper");
const modalPledgeWrapper = document.querySelector(".modal_pledge-wrapper");
const introBtn = document.getElementById("intro-btn");
const modalCloseBtn = document.querySelector(".modal-close");

function openModal(){
  modalPledgeWrapper.classList.add("show_modal-pledge");
  mainContainer.classList.add("add-overlay");  
}

function closeModal(){
  modalPledgeWrapper.classList.remove("show_modal-pledge");
  mainContainer.classList.remove("add-overlay");
}

function openComplete(){
  completedWrapper.classList.add("show-complete");
  mainContainer.classList.add("add-overlay");  
}

function closeComplete (){
  completedWrapper.classList.remove("show-complete");
  mainContainer.classList.remove("add-overlay");  
}

introBtn.addEventListener("click", openModal);
modalCloseBtn.addEventListener("click", closeModal)


const radioAll = document.querySelectorAll("input[type='radio']");
const radios = document.querySelectorAll(".radio");
const hiddenAriaAll = document.querySelectorAll(".modal_hidden-aria");
const hiddenArias = document.querySelectorAll(".hidden_aria");
const pledgeButtons = document.querySelectorAll(".pledge-btn");

function resetAll(exceptIndex = -1) {
  radioAll.forEach((r, i) => {
    if (i !== exceptIndex) r.checked = false;
  });
  hiddenAriaAll.forEach(h => h.classList.remove("show-aria"));
}

radioAll.forEach((radio, index) => {
  radio.addEventListener('change', () => {
    resetAll(index);
    hiddenAriaAll[index].classList.add("show-aria");
  });
});

pledgeButtons.forEach((btn, ind) => {
  btn.addEventListener("click", () => {
    resetAll(ind);
    radios[ind].checked = true;
    hiddenArias[ind].classList.add("show-aria");
    openModal();
  });
});

const progressBar = document.querySelector(".bar"); 
const backed = document.querySelector(".backed-num");
const backers = document.querySelector(".backers-num");
const maxValue = 100000;

let backedNum = parseInt( backed.textContent.replace(/[$,]/g,""));
let backersNum = parseInt(backers.textContent.replace(/,/g,""));

progressBar.style.width = `${(backedNum / maxValue) * 100}%`;

const noRewardPrice = document.querySelector(".no_reward-price");

function rewardValid (){
  let rewardNum = parseInt(noRewardPrice.value.trim());

  if(rewardNum > 0 ){
    noRewardPrice.classList.remove("error");

    backedNum += rewardNum;
    backersNum ++; 

    const progressWidthRd = (backedNum / maxValue) * 100;
    progressBar.style.width = Math.min(progressWidthRd , 100) + "%";

    backed.textContent = backedNum.toLocaleString();
    backers.textContent = backersNum.toLocaleString();

    closeModal();
    openComplete();

  } else{
    noRewardPrice.classList.add("error");
    return;
  }
}

const noRewardBtn = document.getElementById("no_reward-btn");
noRewardBtn.addEventListener("click", rewardValid);


const pledgeLeft = document.querySelectorAll(".pledge-left");
const modalPledgeLeft = document.querySelectorAll(".modal_pledge-left");
const leftInput = document.querySelectorAll(".left-input");
const leftItemBtn = document.querySelectorAll(".left_item-btn");
const pledge = document.querySelectorAll(".pledge");
const modalPledge = document.querySelectorAll(".modal_left-wrap");


leftItemBtn.forEach((itemBtn, itemIndex) => {

  itemBtn.addEventListener("click", () => {
    
    let leftInputNum = parseInt(leftInput[itemIndex].value.trim());
    let modalLeftNum = parseInt(modalPledgeLeft[itemIndex].textContent);

    const minValues = [25, 75, 200];
    const minValue = minValues[itemIndex];

    if(leftInputNum >= minValue){
      leftInput[itemIndex].classList.remove("error");
      
      backedNum += leftInputNum;
      backersNum ++; 
      modalLeftNum --;

      const progressWidth = (backedNum / maxValue) * 100;
      progressBar.style.width = Math.min(progressWidth , 100) + "%";
      
      backed.textContent = backedNum.toLocaleString();
      backers.textContent = backersNum.toLocaleString();

      modalPledgeLeft[itemIndex].textContent = modalLeftNum;
      pledgeLeft[itemIndex].textContent = modalLeftNum;

      if(modalLeftNum <= 0){
        pledge[itemIndex].classList.add("out_of-stock");
        modalPledge[itemIndex].classList.add("out_of-stock");
        pledgeButtons[itemIndex].textContent = "Out of stock";
      }

      closeModal();
      openComplete();

    } else{
      leftInput[itemIndex].classList.add("error");
      return;
    }

  })
})

document.getElementById("com-btn").addEventListener("click", closeComplete);