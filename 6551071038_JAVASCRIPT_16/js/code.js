
$(function() {
  // datepicker (dd/mm/yy)
  $("#datepicker").datepicker({
    dateFormat: "dd/mm/yy",
    changeMonth: true,
    changeYear: true,
    yearRange: "1900:2100"
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function parseDateDMY(str) {
    if (!str) return null;
    var parts = str.split('/');
    if (parts.length !== 3) return null;
    var d = parseInt(parts[0], 10), m = parseInt(parts[1], 10) - 1, y = parseInt(parts[2], 10);
    if (isNaN(d) || isNaN(m) || isNaN(y)) return null;
    if (parts[2].length === 2) y += (y >= 50 ? 1900 : 2000);
    var dt = new Date(y, m, d);
    return dt && dt.getFullYear() === y && dt.getMonth() === m && dt.getDate() === d ? dt : null;
  }

  $(".add-row").on("click", function(e) {
    e.preventDefault();
    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var birth = $("#datepicker").val().trim();

    if (!name) {
      alert("Vui lòng nhập Name.");
      $("#name").focus();
      return;
    }
    if (!isValidEmail(email)) {
      alert("Vui lòng nhập Email hợp lệ.");
      $("#email").focus();
      return;
    }
    if (!parseDateDMY(birth)) {
      alert("Vui lòng nhập Birthdate hợp lệ (dd/mm/yyyy).");
      $("#datepicker").focus();
      return;
    }

    var $tr = $("<tr>")
      .append('<td><input type="checkbox" class="row-select"></td>')
      .append($("<td>").text(name))
      .append($("<td>").text(email))
      .append($("<td>").text(birth));

    $("table tbody").append($tr);
    $("#name, #email, #datepicker").val("");
  });

  $(".delete-row").on("click", function() {
    $("table tbody input.row-select:checked").closest("tr").remove();
  });
});