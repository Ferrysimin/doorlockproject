
$(document).ready(function () {


  $("#alert-error").click(function () {
    swal("Failed!", "This user is blocked ! Please click UNBLOCK USER button for enable it.", "error");
  });

});

function deleteController(parameter) {
  swal({
    title: "Are you sure?",
    text: "Once deleted, you won't be able to recover this controller",
    icon: "warning",
    buttons: true,
    dangerMode: true,
  })
    .then((willDelete) => {
      if (willDelete) {
        $.ajax({
          type: "POST",
          url: "./konfig/delete_controller.php",
          data: {
            controller: parameter
          },
          cache: false,
          success: function (response) {
            if (response == '0') {

              swal("Controller is deleted", {
                icon: "success",
              }).then(function () {
                location.reload();
              });
            }
            if (response == '1') {
              swal("Fail to delete the Controller", {
                icon: "error",
              });
            }

          }
        });
      }
    });

}

function logout() {
  swal({
    title: "Are you sure?",
    text: "",
    icon: "warning",
    buttons: true,
    dangerMode: true,
  }).then((logout) => {
    if (logout) {
      window.location.href = './konfig/logout.php';
    }
  });
}