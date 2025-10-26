let currentProgress = 0;

function changeProgress(amount) {
    // Update progress
    currentProgress = currentProgress + amount;
    
    // Make sure progress is between 0 and 100
    if (currentProgress < 0) {
        currentProgress = 0;
    }
    if (currentProgress > 100) {
        currentProgress = 100;
    }
    
    // Update the progress bar
    updateProgressBar();
    
    // Show special message when complete
    if (currentProgress === 100) {
        showCompletionMessage();
    }
}

function updateProgressBar() {
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const messageElement = document.getElementById('progressMessage');
    
    // Update width and text
    progressBar.style.width = currentProgress + '%';
    progressText.textContent = `Progress: ${currentProgress}%`;
    
    // Change color based on progress
    if (currentProgress < 30) {
        progressBar.style.background = 'linear-gradient(45deg, #ff6b81, #ff4757)';
        messageElement.textContent = 'Just getting started! 🚀';
    } else if (currentProgress < 70) {
        progressBar.style.background = 'linear-gradient(45deg, #eccc68, #ffa502)';
        messageElement.textContent = 'Halfway there! Keep going! 💪';
    } else {
        progressBar.style.background = 'linear-gradient(45deg, #7bed9f, #2ed573)';
        messageElement.textContent = 'Almost done! You can do it! 🌟';
    }
}

function showCompletionMessage() {
    const messageElement = document.getElementById('progressMessage');
    messageElement.innerHTML = '🎉 CONGRATULATIONS! <br>You reached 100%! 🏆';
    messageElement.style.backgroundColor = '#2ed573';
    messageElement.style.color = 'white';
    messageElement.style.fontWeight = 'bold';
}

function resetProgress() {
    currentProgress = 0;
    const messageElement = document.getElementById('progressMessage');
    messageElement.style.backgroundColor = '#f7f7f7';
    messageElement.style.color = '#57606f';
    messageElement.textContent = 'Progress reset! Start again! 🔄';
    updateProgressBar();
}

// Initialize the progress bar when page loads
window.onload = function() {
    updateProgressBar();
};