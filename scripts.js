$(document).ready(function () {

  function loadPage(page) {
    $("#content").fadeOut(200, function () {
      $("#content").load(page, function () {
        $("#content").fadeIn(200);
      });
    });
  }

  loadPage("pages/homey.html");

  $(".menu-btn").click(function () {
    let page = $(this).attr("data-page");
    loadPage(page);
  });
  $("#searchBtn").click(function () {
    let keyword = $("#searchInput").val().toLowerCase();
    let contentText = $("#content").text().toLowerCase();

    if (keyword === "") {
      alert("Kirjoita hakusana.");
      return;
    }
$("#searchBtn").click(function () {
  let keyword = $("#searchInput").val();

  if (keyword === "") {
    alert("Kirjoita hakusana.");
    return;
  }

  let content = $("#content").html();

  // poistaa vanhat highlightit
  content = content.replace(/<span class="highlight">(.*?)<\/span>/g, "$1");

  let regex = new RegExp("(" + keyword + ")", "gi");

  let newContent = content.replace(regex, '<span class="highlight">$1</span>');

  $("#content").html(newContent);
});
  });

});
