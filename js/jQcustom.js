$(function () {
  //헤더 바
  $(".ham").on("click", function () {
    $(".ham div").toggleClass("off");
    $("header ul").toggleClass("off");
  });

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();

    //page2 아래서 글 들어오기
    $(".page02").toggleClass("on", sc >= $(".page02").offset().top - 500);

    //섹션4 글자움직임
    if (sc >= $(".page04").offset().top - 200) {
      $(".page04 h3, .page04 p").addClass("on");
    }
  });
});