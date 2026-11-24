
function deployServer(serverName, delay) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (Math.random() < 0.2) {
                reject(serverName + " deployment failed!");
            } else {
                resolve(serverName + " deployment completed");
            }

        }, delay);

    });
}

// Create both server Promises
let serverA = deployServer("Server A", 2000);
let serverB = deployServer("Server B", 3000);

// Promise.all() waits for all Promises to succeed
Promise.all([serverA, serverB])
    .then(results => {
        console.log("Deployment completed for all servers");
        console.log(results);
    })
    .catch(error => {
        console.log("Deployment Error:", error);
    });

// Promise.race() returns the first settled Promise
Promise.race([
    deployServer("Server A", 2000),
    deployServer("Server B", 3000)
])
    .then(result => {
        console.log("Fastest response:", result);
    })
    .catch(error => {
        console.log("Race Error:", error);
    });
