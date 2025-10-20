let clickCount = 0;

function buttonClicked() {
    clickCount++;
    
    // Update the display
    document.getElementById('clickCount').textContent = `Times clicked: ${clickCount}`;
    
    // Change button status
    const statusElement = document.getElementById('buttonStatus');
    const button = document.getElementById('myButton');
    
    // Different messages based on click count
    const messages = [
        "First click! 🎉",
        "You clicked again! ✨",
        "Keep going! 🌟",
        "You're a clicking pro! 💫",
        "Amazing! 🚀"
    ];
    
    const messageIndex = Math.min(clickCount - 1, messages.length - 1);
    statusElement.textContent = `Status: ${messages[messageIndex] || "Incredible clicking!"}`;
    
    // Change button color for fun
    const colors = ['#ff9ff3', '#7bed9f', '#70a1ff', '#ff7f50', '#eccc68'];
    button.style.background = `linear-gradient(45deg, ${colors[clickCount % colors.length]}, #f368e0)`;
    
    // Show alert on first click
    if (clickCount === 1) {
        alert("Yay! You clicked the button! 🎉");
    }
}