$(function () {
  let w = $(window).width();
  //스크롤 이동
  $("header li").on("click", function () {
    let i = $(this).index();
    let target = $("section").eq(i).offset().top;
    $("html, body").stop().animate({ scrollTop: target });
    if (w < 1199) {
      $("header ul").removeClass("off");
      $(".ham div").removeClass("off");
    }
  });

  //헤더 바
  $(".ham").on("click", function () {
    $(".ham div").toggleClass("off");
    $("header ul").toggleClass("off");
  });

  //섹션4 글자움직임
  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    // console.log(sc)
    let pg04 = $(".page04").offset().top;
    if (sc >= pg04 - 200) {
      $(".page04 h3").addClass("on");
      $(".page04 p").addClass("on");
    }
  });
  //네비
  let base = -200;

  $("section").eq(0).addClass("ok");

  $("header li").on("click", function () {
    let i = $(this).index();
    let target = $("section").eq(i).offset().top;
    move(i);

    function move() {
      $("html, body").stop().animate({ scrollTop: target });
      $("#navi li").removeClass("ok");
      $("#navi li").eq(i).addClass("ok");
    }
  });

  $("#navi li").on("click", function () {
    let i = $(this).index();
    let target = $("section").eq(i).offset().top;
    move(i);

    function move() {
      $("html, body").stop().animate({ scrollTop: target });
      $("#navi li").removeClass("ok");
      $("#navi li").eq(i).addClass("ok");
    }
  });

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();

    let total = $("section").length;

    for (let i = 0; i < total; i++) {
      let top = $("section").eq(i).offset().top;
      let bottom = top + $("section").eq(i).height();
      if (sc >= top + base && sc < bottom) {
        $("#navi li").removeClass("ok");
        $("#navi li").eq(i).addClass("ok");
        $("section").removeClass("ok");
        $("section").eq(i).addClass("ok");
      }
    }
  });

  //page2 아래서 글 들어오기

  $(window).on("scroll", function () {
    let sc = $(window).scrollTop();
    let pos01 = $(".page02").offset().top;

    if (sc >= pos01 - 500) {
      // 화면에 들어오기 300px 전에 실행
      $(".page02").addClass("on");
    } else {
      $(".page02").removeClass("on");
    }
  });
});
