let display = document.getElementById('display');
let videoPopup = document.getElementById('videoPopup');
let videoPlayer = document.getElementById('videoPlayer');

function appendNumber(num) {
    display.value += num;
}

function appendOperator(op) {
    display.value += op;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        display.value = eval(display.value);

        // Show video popup and play with sound
        videoPopup.style.display = 'flex';
        videoPlayer.muted = false;
        videoPlayer.play();

    } catch (err) {
        display.value = 'Error';
    }
}

// Close video when clicking outside of the video element
videoPopup.addEventListener('click', function(event) {
    if (event.target === videoPopup) {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
        videoPopup.style.display = 'none';
    }
});
