const days = Math.floor((new Date().getTime() - new Date(2018, 9 - 1, 12).getTime()) / 3600 / 24 / 1000);

document.querySelector('#days').innerHTML = days;
document.title = `GK 已经 ${days} 天！`;

