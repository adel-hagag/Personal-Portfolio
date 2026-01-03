// ^ Write your JavaScript code here

const allLinks = document.querySelectorAll('.nav-links a')
const allSections = document.querySelectorAll('section')
const themetogglebutton = document.getElementById('theme-toggle-button')
const settingstoggle = document.getElementById('settings-toggle')
const fontsButtons = document.querySelectorAll('.font-option')
const colorsButtons = document.querySelectorAll('#theme-colors-grid button')

window.addEventListener('scroll', function(){

addActiveClass()
})

addActiveClass()
function addActiveClass(){
        let currentSection;

    for( let i = 0 ; i < allSections.length ; i++){
        if( scrollY >= allSections[i].offsetTop - 90){
            currentSection = allSections[i].getAttribute('id')
        }
    }
    for( let k = 0 ; k < allLinks.length ; k++){
        if( allLinks[k].getAttribute('href') == `#${currentSection}`){
            allLinks[k].classList.add('active')
        }
        else{
            allLinks[k].classList.remove('active')
        }
    }
}

if( localStorage.getItem('theme')){
    if( localStorage.getItem('theme') == 'dark'){
        document.documentElement.classList.add('dark')
    }
    else{
        document.documentElement.classList.remove('dark')
    }
}

themetogglebutton.addEventListener('click' , function(){
    document.documentElement.classList.toggle('dark')
    if( document.documentElement.classList.contains('dark')){
        localStorage.setItem('theme' , 'dark')
    }
    else{
        localStorage.setItem('theme', 'light')
    }
})

settingstoggle.addEventListener('click' , function(){
    document.getElementById('settings-sidebar').classList.toggle('translate-x-full')
    settingstoggle.classList.toggle('rightShift')
})

fontsButtons.forEach(function(btn){
    btn.addEventListener('click' , function(){
        let font = btn.dataset.font
        document.body.classList.remove('font-tajawal' , 'font-cairo' , 'font-alexandria')
        document.body.classList.add(`font-${font}`)
        localStorage.setItem('savedfont' , font)
        fontsButtons.forEach(function(b){
            b.classList.remove('active')
        })
        btn.classList.add('active')
    })
})

let savedfont = localStorage.getItem('savedfont')

if( savedfont){
    document.body.classList.remove('font-tajawal' , 'font-cairo' , 'font-alexandria')
         document.body.classList.add(`font-${savedfont}`)
        
        fontsButtons.forEach(function(b){
            b.classList.remove('active')
            if( b.dataset.font == savedfont){
                b.classList.add('active')
            }
        })
        
    }

    colorsButtons.forEach(function(btn){
        btn.addEventListener('click' , function(){
            let primary = btn.dataset.primary
            let secondary = btn.dataset.secondary
            let accent = btn.dataset.accent
            document.documentElement.style.setProperty('--color-primary' , primary)
            document.documentElement.style.setProperty('--color-secondary' , secondary)
            document.documentElement.style.setProperty('--color-accent' , accent)
            localStorage.setItem('primary' , primary)
            localStorage.setItem('secondary' , secondary)
            localStorage.setItem('accent' , accent)
            colorsButtons.forEach(function(b){
                b.classList.remove('active-color')
            })
            btn.classList.add('active-color')
        })
    })

const primarySaved = localStorage.getItem('primary')
const secondarySaved = localStorage.getItem('secondary')
const accentSaved = localStorage.getItem('accent')

if( primarySaved && secondarySaved && accentSaved){
     document.documentElement.style.setProperty('--color-primary' , primarySaved)
     document.documentElement.style.setProperty('--color-secondary' , secondarySaved)
     document.documentElement.style.setProperty('--color-accent' , accentSaved)

     colorsButtons.forEach(function(b){
            
     if( b.dataset.primary == primarySaved &&  b.dataset.secondary == secondarySaved  && b.dataset.accent == accentSaved){
                b.classList.add('active-color')
     }
     else{
                b.classList.remove('active-color')
     }
     })
}

document.getElementById('scroll-to-top').addEventListener('click' ,function(){
    window.scrollTo({
        top: 0 ,
        behavior : "smooth"
    })
})

window.addEventListener('scroll' , function(){
    scrollBtn()
})

scrollBtn()
function scrollBtn(){
        if( window.scrollY >  200){
        document.getElementById('scroll-to-top').style.display = 'block'
    }
    else{
         document.getElementById('scroll-to-top').style.display = 'none'
    }
}

const filtersButtons = document.querySelectorAll('.portfolio-filter')
const items = document.querySelectorAll('.portfolio-item')

filtersButtons.forEach(function(btn){
    btn.addEventListener('click' , function(){
        let filter = btn.dataset.filter
        items.forEach(function(item){
            let category = item.dataset.category
            item.style.display = 'none'
            if( filter == 'all' || filter == category){
                item.style.display = 'block'
            }
        })
        filtersButtons.forEach(function(b){
            b.classList.remove('active')
        })
        btn.classList.add('active')
    })
})

const cards = document.querySelectorAll('.testimonial-card')
const nextBtn = document.getElementById('next-testimonial')
const prevBtn = document.getElementById('prev-testimonial')
const indicators = document.querySelectorAll('.carousel-indicator')

function getVisibleCards(){
    if( window.innerWidth >= 1024) return 3 ;
    if( window.innerWidth >= 640) return 2 ;
    return 1 ;
}

let currentIndex = 0
let visibleCards = getVisibleCards()
let maxIndex = cards.length - visibleCards

function slideCards(){
    cards[currentIndex].scrollIntoView({
        inline: 'start',
        behavior: 'smooth'
    })
}

nextBtn.addEventListener('click' , function(){
    if( currentIndex < maxIndex){
        currentIndex++
    }
    else{
        currentIndex = 0
    }
    slideCards()
})

prevBtn.addEventListener('click' , function(){
    if( currentIndex > 0){
        currentIndex--
    }
    else{
        currentIndex = maxIndex
    }
    slideCards()
})

indicators.forEach(function(btn){
    btn.addEventListener('click' , function(){
        currentIndex = btn.dataset.index
        slideCards()
        indicators.forEach(function(b){
            b.classList.remove('active')
        })
        btn.classList.add('active')
    })
})