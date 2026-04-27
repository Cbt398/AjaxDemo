$(() => {
    const modal = new bootstrap.Modal($("#modal")[0]);
    refreshPeople();

    $("#add").on('click', function () {
        $("#firstName").val('');
        $("#lastName").val('');
        $("#age").val('');
        $(".modal-title").text("Add Person");
        $("#edit").hide();
        $("#save").show();
        modal.show();
    })

    $("#save").on('click', function () {
        const firstName = $("#firstName").val();
        const lastName = $("#lastName").val();
        const age = $("#age").val();
        $.post('/home/addperson', { firstName, lastName, age }, function () {
            refreshPeople();
            modal.hide();
        })
    })
   

    $(document).on('click', '.edit-button', function () {
        
        const id = $(this).data('id');
        const firstName = $(this).data('first-name');
        const lastName = $(this).data('last-name');
        const age = $(this).data('age');
        $("#firstName").val(firstName);
        $("#lastName").val(lastName);
        $("#age").val(age);
        $("#edit").data('id', id); 
        $(".modal-title").text(`Edit ${firstName} ${lastName}`);
        $("#edit").show();
        $("#save").hide();
        modal.show();
    })

    $("#edit").on('click', function () {
        const id = $(this).data('id');
        const firstName = $("#firstName").val();
        const lastName = $("#lastName").val();
        const age = $("#age").val();
        $.post('/home/editPerson', { firstName, lastName, age, id }, function () {
            refreshPeople();
            modal.hide();
        })
    })

    $(document).on('click', '.delete-button', function () {
        const id = $(this).data('id');
        $.post('/home/deleteperson', { id }, function () {
            refreshPeople();
        })
    })                          

    function refreshPeople(cb) {
        $("tbody tr:gt(0)").remove();
        $("#spinner-row").show();
        $.get('/home/getpeople', function (people) {
            people.forEach(person => {
                $("tbody").append(`<tr>
                    <td>${person.firstName}</td>
                    <td>${person.lastName}</td>
                    <td>${person.age}</td>
                    <td>
                        <button type="button" class="btn btn-primary edit-button" 
                            data-first-name="${person.firstName}"
                            data-last-name="${person.lastName}"
                            data-age="${person.age}"
                            data-id="${person.id}">Edit</button>
                        <button type="button" class="btn btn-danger delete-button" 
                            data-id="${person.id}">Delete</button>
                    </td>
                </tr>`)
            })
            if (cb) cb();
            $("#spinner-row").hide();
        })
    }
})