
const proContainer =document.querySelector('.slide')
const BTNS = document.querySelectorAll('.BTN');

const Imglist =["Html-pro","HTML,CSS","html,css-2","Color","weather","Shopping","Todo","IMS","CodeQuest"]
let index = 0;

BTNS.forEach((Button) =>{
    Button.addEventListener('click',()=>{
        // console.log('clicked')
       if(Button.classList.contains('BTN-left')){
         index--;
         if(index<0){
            index = Imglist.length-1;
         }
         proContainer.style.background = `url("./Projects/${Imglist[index]}.png") center/cover`
       }else{
          index++;
         if(index === Imglist.length){
            index = 0;
         }
         proContainer.style.background = `url("./Projects/${Imglist[index]}.png") center/cover`
       }
    })
});