function pickFood() {
  const foods = [
    '拉麵 🍜',
    '牛排🥩',
    '漢堡 🍔',
    '壽司 🍣',
    '火鍋 🍲',
    '義大利麵 🍝',
    '麥當勞 🍟',
    '披薩🍕',
    '鹹湯圓'
  ];

  const randomIndex = Math.floor(Math.random() * foods.length);

  document.getElementById('result').innerText =
    foods[randomIndex];
}

document.getElementById('pickButton')
  .addEventListener('click', pickFood);