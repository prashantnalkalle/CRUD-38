const cl = console.log;
const name = document.getElementById('name')
const inputform = document.getElementById('inputform')
const email = document.getElementById('email')
const body = document.getElementById('body')
const postId = document.getElementById('postId')
const addComment = document.getElementById('addComment')
const updateComment = document.getElementById('updateComment')
const spinner = document.getElementById('spinner')

let commentArr =[]

let Base_url =`https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app`



function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}

function getconfirmation(msg){
    return Swal.fire({
    title:msg,
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    })
}



async function fetchComments (){
    try{
         spinner.classList.remove('d-none')
        let postUrl =`${Base_url}/comments.json`

        let config_obj ={
            method : 'GET',
            body  :null,
            headers:{
                "Content-Type" : "Application/json",
                Auth  :"Token"
            }
        }

        let res = await fetch(postUrl,config_obj)
        if(res.ok){
            let data = await res.json()
            for (const key in data) {
                commentArr.unshift({...data[key],id:key})
            }
            createcards(commentArr)
        }
    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add('d-none')
    }
}

fetchComments()

function createcards(arr){
    let result = ''
    arr.forEach(ele =>{
        result +=`<div class="col-md-3 my-4" id =${ele.id}>
					<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.name}">
							<h2>${ele.name}</h2>
						</div>
						<div class="card-body">
                            <strong>Email : ${ele.email}</strong>
							<p class='font-italic'>${ele.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-success btn-sm " onclick="onedit('${ele.id}')">Edit</button>
							<button class="btn btn-danger btn-sm " onclick="onremove('${ele.id}')" >Remove</button>

						</div>
					</div>
				</div>`
    })

    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.innerHTML =result
    tooltip()
}

async function onsubmit(ele){
   try{
     spinner.classList.remove('d-none')
    
        ele.preventDefault()

        let newobj = {
            name : name.value,
            email : email.value,
            body : body.value,
            postId : postId.value,
        }
        let postUrl = `${Base_url}/comments.json`

        let config_obj = {
            method :"POST",
            body  : JSON.stringify(newobj),
            headers :{
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res =  await fetch(postUrl,config_obj)

        if(res.ok){
            let data = await res.json()

            newobj.id = data.name
            commentArr.unshift(newobj)

            createNewCard(newobj)
        }
        
   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }
    



}


function createNewCard(newobj){
    let div = document.createElement('div')
    div.className = 'col-md-3 my-4'
    div.id = newobj.id


    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${newobj.name}">
							<h2>${newobj.name}</h2>
						</div>
						<div class="card-body">
                            <strong>Email : ${newobj.email}</strong>
							<p class='font-italic'>${newobj.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-success btn-sm " onclick="onedit('${newobj.id}')">Edit</button>
							<button class="btn btn-danger btn-sm " onclick="onremove('${newobj.id}')" >Remove</button>

						</div>
					</div>`


    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.prepend(div)
    inputform.reset()
    tooltip()
    snackbar(`The New Post id ${newobj.id} is added successfull!!`,'success')
}


async function onedit(id){
   try{
        spinner.classList.remove('d-none')
        let editId = id
        localStorage.setItem('EditId',editId)
        let Post_url = `${Base_url}/comments/${editId}.json`

        let config_obj ={
            method  :"GET",
            body : null,
            headers :{
                "Content-Type" : "Application/json",
                Auth  : "Token"
            }
        }

        let res = await fetch(Post_url,config_obj)

        if(res.ok){
            let data = await res.json()

            name.value = data.name
            email.value = data.email
            body.value = data.body
            postId.value = data.postId

            addComment.classList.add('d-none')
            updateComment.classList.remove('d-none')

            inputform.scrollIntoView({
                behavior : "smooth",
                block  :"start"
            })

        }
   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }
}


async function onupdate(){
   try{
     let updateId = localStorage.getItem('EditId')
        spinner.classList.remove('d-none')

        let updateObj ={
            name : name.value,
            email : email.value,
            body : body.value,
            postId : postId.value,
            id : updateId
        }

        let updateURL = `${Base_url}/comments/${updateId}.json`

        let config_obj = {
            method : "PUT",
            body : JSON.stringify(updateObj),
            headers : {
                "Content-Type" : "Application/json",
                Auth : "Tokenjs"
            }
        }

        let res = await fetch(updateURL,config_obj)

        if(res.ok){
            let data = await res.json()

            udpateOnUI(data)

        }
    }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }  
}

function udpateOnUI(res){
    let div = document.getElementById(res.id)
    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.name}">
							<h2>${res.name}</h2>
						</div>
						<div class="card-body">
                            <strong>Email : ${res.email}</strong>
							<p class='font-italic'>${res.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-success btn-sm " onclick="onedit('${res.id}')">Edit</button>
							<button class="btn btn-danger btn-sm " onclick="onremove('${res.id}')" >Remove</button>

						</div>
					</div>`
    
    tooltip()

    inputform.reset()

    addComment.classList.remove('d-none')
    updateComment.classList.add('d-none')

    snackbar(`The Comment With Id ${res.id} Is Updated Successfully`,'success')

    div.scrollIntoView({
        behavior : "smooth",
        block : 'center'
    })

    div.classList.add('highlight')

    setTimeout(() => {
        div.classList.remove('d-none')
    }, 4000);


}


async function onremove(id){
   try{
        let removeId = id
       let confirm = await getconfirmation(`Are You Sure You Want To Remove Comment With Id ${removeId} ?`)        
        if(confirm.isConfirmed){
            spinner.classList.remove('d-none')
            let removeURL = `${Base_url}/comments/${removeId}.json`

            let config_obj = {
                method : 'DELETE',
                body  :null,
                headers :{
                    "Content-Type"  :"Application/json",
                    Auth  : "Token js"
                }
            }

            let res = await fetch(removeURL,config_obj)

            if(res.ok){
                let data = await res.json

                document.getElementById(removeId).remove()

                snackbar(`The Comment With Id ${removeId} Is Removed`,'success')
            }

        }
   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }


}







inputform.addEventListener('submit',onsubmit)
updateComment.addEventListener('click',onupdate)