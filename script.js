let lastScrollTop = 0;
const header=document.querySelector(".header");
const topUp=document.querySelector(".top-up");
const heroSection=document.querySelector(".hero");

window.addEventListener("scroll",()=>{
    const scrollTop=window.pageYOffset || document.documentElement.scrollTop;
    const heroSectionOffSetTop=heroSection.offsetTop;

    if(scrollTop > heroSectionOffSetTop){
        topUp.classList.add("active")
    }else{
        topUp.classList.remove("active")
    }

    if(scrollTop < lastScrollTop){
        header.classList.add("hidden");
    }else{
        header.classList.remove("hidden")
    }

    lastScrollTop=scrollTop;
})