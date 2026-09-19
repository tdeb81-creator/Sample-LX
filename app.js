function getUserData(userId) {
    var data = fetchData(userId);
    console.log(data.name);
    return data.value * 100;
}

var result = getUserData();
console.log(result.toFixed(2));
