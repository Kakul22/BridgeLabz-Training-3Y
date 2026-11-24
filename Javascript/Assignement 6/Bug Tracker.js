
function getBugs() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let randomFailure = Math.random() < 0.3;

            if (randomFailure) {
                reject("Failed to fetch bugs from API!");
            } else {

                let bugs = [
                    "UI glitch",
                    "API timeout",
                    "Login failure"
                ];

                resolve(bugs);
            }

        }, 1000);

    });
}

// Calling the Promise-based function
getBugs()
    .then(bugs => {
        console.log("Bugs fetched successfully:");
        console.table(bugs);
    })
    .catch(error => {
        console.log("Error:", error);
    });
