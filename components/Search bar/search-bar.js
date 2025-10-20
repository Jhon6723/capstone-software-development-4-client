function searchNow() {
    const searchInput = document.getElementById('searchInput');
    const resultsDiv = document.getElementById('searchResults');
    const searchText = searchInput.value;

    if (searchText === '') {
        resultsDiv.innerHTML = 'Please type something to search!';
        return;
    }

    resultsDiv.innerHTML = `
        <strong>Search results for: "${searchText}"</strong>
        <br><br>
        <div>Result 1: Found "${searchText}" in documents</div>
        <div>Result 2: "${searchText}" appears 5 times</div>
        <div>Result 3: Related to "${searchText}"</div>
    `;
}

// Also search when pressing Enter key
document.getElementById('searchInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        searchNow();
    }
});