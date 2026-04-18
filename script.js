$(document).ready(function(){

// Slider
let i=0;let slides=$('.slide');
function slider(){slides.hide();slides.eq(i).fadeIn();i=(i+1)%slides.length}
setInterval(slider,3000);slider();

// COUNTER FIX FINAL
let counted = false;

$(window).scroll(function(){
  if($('#counterSection').length){
    let oTop = $('#counterSection').offset().top - window.innerHeight;

    if(!counted && $(window).scrollTop() > oTop){
      $('.counter').each(function(){
        let $this = $(this);
        let countTo = $this.attr('data-count');

        $({countNum: 0}).animate({countNum: countTo},{
          duration: 2000,
          easing: 'swing',
          step: function(){
            $this.text(Math.floor(this.countNum));
          },
          complete: function(){
            $this.text(this.countNum);
          }
        });
      });
      counted = true;
    }
  }
});



// Dark Mode Toggle
$('#toggle').click(function(){
 $('body').toggleClass('light');
});

});


$(document).ready(function(){
let i=0;let slides=$('.slide');
function slider(){slides.hide();slides.eq(i).fadeIn();i=(i+1)%slides.length}
setInterval(slider,3000);slider();

// Form validation
$('#contactForm').submit(function(e){
let valid=true;$('.error').text('');
if($('#name').val()==''){ $('#nameErr').text('Required'); valid=false }
if(!$('#email').val().includes('@')){ $('#emailErr').text('Invalid'); valid=false }
if($('#phone').val().length!=10){ $('#phoneErr').text('10 digit required'); valid=false }
if(!valid)e.preventDefault();
});
});


// ===== LIGHTBOX =====
$('.img-box img').click(function(){
  let src = $(this).attr('src');
  $('#lightbox-img').attr('src', src);
  $('#lightbox').fadeIn();
});

$('#close').click(function(){
  $('#lightbox').fadeOut();
});

// Click outside image close
$('#lightbox').click(function(e){
  if(e.target.id == 'lightbox'){
    $('#lightbox').fadeOut();
  }
});