$(function(){
  //banner part slider
  $('.banner-slide').slick({
    dots: true,
    infinite: true,
    speed: 1000,
    fade: false,
    cssEase: 'linear',
    autoplay: true,
    arrows:false,
    pauseOnHover:false,
    pauseOnFocus:false,
    
  });
  $('.about-slide').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:true,
    prevArrow:".two",
    nextArrow:".one", 
    centerMode:true,
    dots: true,
    centerPadding: "0px", 
  });
  $('.service-slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:true,
    prevArrow:".left",
    nextArrow:".right", 
    centerMode:true,
    dots: true,
    centerPadding: "0px", 
  });
  $('.counter').counterUp(
    {
        delay: 10,
        time: 3000
    }
  ); 
})
 