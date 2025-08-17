
function solution(D) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let result = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

    for (let date in D) {
        let d = new Date(date);
        let day = days[(d.getDay() + 6) % 7]; 
        result[day] += D[date];
    }
    let dayKeys = Object.keys(result);

    for (let i = 0; i < dayKeys.length; i++) {
        if (result[dayKeys[i]] === 0) {
            let prevIdx = (i - 1 + 7) % 7;
            while (result[dayKeys[prevIdx]] === 0) {
                prevIdx = (prevIdx - 1 + 7) % 7;
            }

            let nextIdx = (i + 1) % 7;
            while (result[dayKeys[nextIdx]] === 0) {
                nextIdx = (nextIdx + 1) % 7;
            }

            let prevVal = result[dayKeys[prevIdx]];
            let nextVal = result[dayKeys[nextIdx]];

            let gap = (nextIdx - prevIdx + 7) % 7;

            let step = (i - prevIdx + 7) % 7;

            result[dayKeys[i]] = Math.round(
                prevVal + ((nextVal - prevVal) * step) / gap
            );
        }
    }

    return result;
}

module.exports = solution;
