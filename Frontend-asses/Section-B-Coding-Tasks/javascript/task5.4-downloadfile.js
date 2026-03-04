function downloadFile(filename, onSuccess, onError) {
    console.log("Downloading:", filename);

    setTimeout(() => {
        const success = Math.random() > 0.5;

        if (success) {
            onSuccess(`File "${filename}" downloaded successfully.`);
        } else {
            onError(`Error downloading "${filename}".`);
        }
    }, 1500);
}

// Usage
downloadFile(
    "report.pdf",
    function(message) {
        console.log("Success:", message);
    },
    function(error) {
        console.log("Failure:", error);
    }
);