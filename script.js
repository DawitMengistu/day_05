const fs = require('fs');

let input = fs.readFileSync('input.txt', 'utf-8')
    .trim()
    .split('\n')
    .map(line => line.trim());

// Separate lists
let ranges = [];
let numbers = [];

for (let line of input) {
    if (line.includes('-')) {
        ranges.push(line);
    } else if (line !== '') {
        numbers.push(line);
    }
}

let manuplated = [];
let password = 0;
let min = 0;
for (let i = 0; i < ranges.length; i++) {

    let rng = ranges[i].split("-");

    for (let m = 0; m < i; m++) {
        // console.log("RNG: ", rng)
        // console.log(m, ranges[m].split("-")[0], ranges[m].split("-")[1])
        if (parseInt(rng[0]) >= parseInt(ranges[m].split("-")[0]) &&
            parseInt(rng[0]) <= parseInt(ranges[m].split("-")[1])
            &&
            parseInt(rng[1]) >= parseInt(ranges[m].split("-")[0]) &&
            parseInt(rng[1]) <= parseInt(ranges[m].split("-")[1])
        ) {
            console.log(rng)
            console.log("Updating *: ", rng[0], "To: ", 0)
            console.log("Updating *: ", rng[1], "To: ", 0)
            console.log("Because they fit", ranges[m].split("-"), i)
            rng[0] = 0;
            rng[1] = 0;
            manuplated.push(m);
        }
        else {
            if (
                parseInt(rng[0]) >= parseInt(ranges[m].split("-")[0]) &&
                parseInt(rng[0]) <= parseInt(ranges[m].split("-")[1])
            ) {
                console.log("Updating: ", rng[0], "To: ", parseInt(ranges[m].split("-")[1]) + 1)
                rng[0] = parseInt(ranges[m].split("-")[1]) + 1
                manuplated.push(m);
            }
            if (
                parseInt(rng[1]) >= parseInt(ranges[m].split("-")[0]) &&
                parseInt(rng[1]) <= parseInt(ranges[m].split("-")[1])
            ) {
                console.log("Comparing this two", rng, ranges[m].split("-"))
                console.log("Updating *: ", rng[1], "To: ", parseInt(ranges[m].split("-")[0]) - 1)
                rng[1] = parseInt(parseInt(ranges[m].split("-")[0])) - 1
                manuplated.push(m);
            }


        }
        if (!manuplated.includes(m)) {
            if (parseInt(ranges[m].split("-")[0]) >= parseInt(rng[0]) &&
                parseInt(ranges[m].split("-")[0]) <= parseInt(rng[1])
                &&
                parseInt(ranges[m].split("-")[1]) >= parseInt(rng[0]) &&
                parseInt(ranges[m].split("-")[1]) <= parseInt(rng[1])
            ) {
                console.log("MINUSSSSS FOR: ", ranges[m].split("-"), rng)
                let rn = ranges[m].split("-");


                min += parseInt(rn[1]) - parseInt(rn[0]) + 1;
                console.log(min, rn)
            }
        }



    }

    if (parseInt(rng[0]) !== 0 && parseInt(rng[1]) !== 0) {
        password += parseInt(rng[1]) - parseInt(rng[0]) + 1;

    }





}


console.log(password - min)