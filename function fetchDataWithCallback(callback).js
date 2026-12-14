function fetchDataWithCallback(callback) {
    setTimeout(function () {
        try {
            let error = false;

            if (error) {
                throw new Error("Fetch failed");
            }

            callback("Data fetched");

        } catch (err) {
            console.log("Error: " + err.message);
        }

    }, 2000);
}

// Calling the function
fetchDataWithCallback(function (message) {
    console.log(message);
});
