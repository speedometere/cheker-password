$(document).ready(function() {
   let opacity = 1
  $('.box1').click(function() {
   opacity  -= 0.1;
    $(this).fadeTo("slow", opacity )
  });
});

