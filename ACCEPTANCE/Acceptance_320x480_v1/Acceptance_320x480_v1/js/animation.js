var creative = {}; //ad object

function init() {
    console.log("Ad Ready");
    creative.viewport = document.getElementById('viewport');

    gsap.set(['#viewport', '#border'], { autoAlpha: 1 });

    anim();
}

function anim() {
    // Main animation
    var tl_master = gsap.timeline({ onComplete: addEventListeners });

    var adWidth = 320;
    var baseWidth = 300;
    var s = adWidth / baseWidth;

    tl_master
        .set("#BG_1, .f1txt, #logo", {opacity: 1})  
        .to("#BG_1", {scale: 1.07, duration: 3})  
        .to("#BG_2, .f2txt", {opacity: 1, duration: .3})  
 
        .to("#BG_2", {scale: 1.1, duration: 3})  
       
        .to("#BG_3", {opacity: 1, duration: .2}) 
        .set("#BG_3mask, #mask1", {opacity: 1}) 
        .set("#every", {x: -adWidth/2, opacity: 1}) 
        .set("#V", {x: adWidth/2 - 45*s, opacity: 1}) 
        .set("#I, #S, #A", {x: adWidth/2 - 56*s, opacity: 0})

        .to("#mask1", {clipPath: "polygon(0% 0%, 80% 0%, 80% 100%, 0% 100%)", webkitClipPath: "polygon(0% 0%, 80% 0%, 80% 100%, 0% 100%)", duration: .7, ease: "steps(10)"})

        .to("#V", {x: adWidth/2 - 55*s, duration: .12, ease: "steps(1)"})
        .set("#I", {x: adWidth/2 - 56*s, opacity: 1})

        .to("#V, #I", {x: adWidth/2 - 65*s, duration: .12, ease: "steps(1)"})
        .set("#S", {x: adWidth/2 - 66*s, opacity: 1})

        .to("#V, #I, #S", {x: adWidth/2 - 75*s, duration: .12, ease: "steps(1)"})
        .set("#A", {x: adWidth/2 - 76*s, opacity: 1})

        .to("#V, #I, #S, #A", {x: 0, duration: .5, ease: "power2.out"}, "+=0.2")
        .to("#every", {x: 0, duration: .5, ease: "power2.out"}, "-=0.3")
}

function addEventListeners() {
    creative.viewport.addEventListener("mouseover", bannerOver)
}

function bannerOver(e) {
    creative.viewport.removeEventListener("mouseover", bannerOver)
    /* Animate CTA */
    var tl_event = gsap.timeline({ onComplete: addEventListeners });
    tl_event
        // .effects.arrowAnim());
}

function bannerOut(e) {
    creative.viewport.addEventListener("mouseover", bannerOver)
    /* CTA onComplete */
}