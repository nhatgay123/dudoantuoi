function tinhTuoi() {
  const input = document.getElementById('birthYear');
  const result = document.getElementById('result');
  const year = parseInt(input.value);
  const currentYear = new Date().getFullYear();

  result.style.color = 'black';
  result.textContent = 'Đang suy nghĩ... 🤔';

  // Kiểm tra đầu vào
  if (isNaN(year) || year < 1900 || year > currentYear) {
    setTimeout(() => {
      result.style.color = 'red';
      result.textContent = 'Vui lòng nhập một năm sinh hợp lệ!';
    }, 2000);
    return;
  }

  const age = currentYear - year;

  // Giả lập suy nghĩ trong 2 giây
  setTimeout(() => {
    result.style.color = 'green';
    result.textContent = `Số tuổi của bạn là ${age} tuổi. 🎉`;
  }, 2000);
}
