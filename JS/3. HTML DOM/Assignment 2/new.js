const imgDiv = document.getElementById("img-div");
const btn = document.getElementById("btn");

let leftCounter = 50;
let downCounter = 0;
let driving = false;
let driveTimer = null;

function start() {
    if (driving) return;          // prevent double-clicks
    driving = true;
    btn.disabled = true;

    // Ask once, up front
    const hasLicense = confirm("Do you have a license?");

    // Animate the car moving right
    driveTimer = setInterval(() => {
        leftCounter += 10;
        imgDiv.style.marginLeft = leftCounter + "px";

        // When the car has traveled far enough, stop & decide outcome
        if (leftCounter >= 1000) {
            clearInterval(driveTimer);

            if (!hasLicense) {
                // No license -> crash: rotate and fall
                imgDiv.style.transform = "rotate(45deg)";
                const fallTimer = setInterval(() => {
                    downCounter += 15;
                    imgDiv.style.marginTop = downCounter + "px";
                    if (downCounter > window.innerHeight) {
                        clearInterval(fallTimer);
                    }
                }, 50);
            }
            // (If they DO have a license, car just stops safely.)
        }
    }, 30);
}