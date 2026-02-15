$(document).ready(function() {
    $(".mistake").hide()
    $("#pswd").change(function () {
        let pswd = $(this).val();
        $(".mistake").hide();
        if(pswd.lenght < 8 ) {
            $("#lenght").show();
        }
        if (!pswd.match(/[A-z]/)){
            $("#letter").show();
        }
            if (!pswd.match(/[A-z]/)){
            $("#Uletter").show();
        }
            if (!pswd.match(/[0-9]/)){
            $("#digit").show();
        }
    } )
} )