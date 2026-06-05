document.querySelectorAll('.img-container img').forEach(img => {
    img.onclick = () => {
        document.querySelector('.pop-up').style.display = 'block';
        document.querySelector('.pop-up img').src = img.getAttribute('src')
    }
})
document.querySelector('.pop-up span').onclick = () => {
    document.querySelector('.pop-up').style.display = 'none';
}
document.querySelector('.pop-up div').onclick = () => {
    document.querySelector('.pop-up').style.display = 'none';
}

function playPauseGallery() {
    if (ctrIcon.classList.contains('fa-volume-high')) {
        song.pause()
        ctrIcon.classList.remove('fa-volume-high')
        ctrIcon.classList.add('fa-volume-xmark')
    } else {
        song.play()
        ctrIcon.classList.add('fa-volume-high')
        ctrIcon.classList.remove('fa-volume-xmark')
    }
}

const lazyImages = document.querySelectorAll('img[data-src], source[data-srcset]')
const windowHeight = document.documentElement.clientHeight

let lazyImagesPositions = []
if (lazyImages.length > 0) {
    lazyImages.forEach(img  => {
        if (img.dataset.src || img.dataset.srcset) {
            lazyImagesPositions.push(img.getBoundingClientRect().top + pageYOffset)
            lazyScrollCheck()
        }
    })
}

window.addEventListener("scroll", lazyScroll)

function lazyScroll() {
    if (document.querySelectorAll('img[data-src], source[data-srcset]').length > 0) {
        lazyScrollCheck()
    }
}


function lazyScrollCheck() {
    let imgIndex  = lazyImagesPositions.findIndex(
        item => pageYOffset > item - windowHeight
    )
    if (imgIndex => 0) {
        if (lazyImages[imgIndex].dataset.src) {
            lazyImages[imgIndex].src = lazyImages[imgIndex].dataset.src
            lazyImages[imgIndex].removeAttribute('data-src')
        } else if (lazyImages[imgIndex].dataset.srcset) {
            lazyImages[imgIndex].srcset = lazyImages[imgIndex].dataset.srcset
            lazyImages[imgIndex].removeAttribute('data-srcset')
        }
        delete lazyImagesPositions[imgIndex]
    }
}

















