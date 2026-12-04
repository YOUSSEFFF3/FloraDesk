import { les_plants } from "./plants.js";
let plantsArray = les_plants.plants

const nameRegex = /^[A-Za-zÀ-ÿ' -]{2,50}$/

const quantityRegex = /^\d{1,4}$/

const priceRegex = /^\d{1,5}(\.\d{1,2})?$/

const imageRegex = /^https?:\/\/\S+$/

const Category = document.querySelector("select[name=category]")

console.log(category);

const Exposition = document.querySelector("select[name=exposition]")

const Name = document.querySelector("input[name=name]")

console.log(Name);

const dialog = document.querySelector("#slideUpDialog")

const ScientificName = document.querySelector("input[name=scientificName]")

const Quantity = document.querySelector("input[name=quantity]")

const Price = document.querySelector("input[name=price]")

const Image = document.querySelector("input[name=image]")

const id = document.querySelector("input[name=id]")

let ajout_btn = document.querySelector(".ajout")

let expositionArray = []

function affichageDesCarts(params) {
    let display_box = document.querySelector(".cart-coutener")
    display_box.innerHTML = ""
    params.forEach(element => {
        expositionArray.forEach(i => {
            if (i != element.exposition) {
                return expositionArray.push(element.exposition)
            }
        });
        if (element.quantity < 5) {
            display_box.innerHTML += `
    <div class="card" style="width: 25rem;">
                    <div class="card-body">
                        <img src="${element.image}"
                            class="card-img" alt="...">
                        <div class="titre-prix">
                            <div>
                                <h3 class="mt-2 mb-0">${element.name}</h3>
                                <small class="scientificName">${element.scientificName}</small>
                            </div>
                            <div class="price">
                                <h4><span>${element.price}</span> DH</h4>
                            </div>
                        </div>
                        <div class="category-box">
                            <div>
                            <span class="chip category">
                                <span class="chip-icon">
                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAACXBIWXMAAAsTAAALEwEAmpwYAAACN0lEQVR4nO2Uu2tUQRTGxzcqorhZ7v2+OdnVZUVIpS6k8VkJPoLYWKRXUOwE8wcoFppK1D6IFoJgq4KIj0YxiNpZiQ8ERYVAokRdGZ0rJ4fJeiVhm2TgNveb8/3OOXNmnJtfc3oBeAjgKYBtXQWTfEKyTXKS5NGugbMsWwfgS4T/JHmsa3AAxyM4fN8BbO+w9yDJ5yTvzxjc19e3lOSrAg7gtYisNcAVJK+oBB+52VgkTyjTAB8uNBFZDuCO0t/XajXMCrhareZxwArwuIj4oAE4q5MiOfDfV4d/pnhTSid5ywDOx//71b+7ibjN0Td97gBGYzVfSR5K6CcN+EOr1VrinFsM4G2MnXLfAQwC+Ba10SRYRPpJ/iim13u/15i0DLid5/meqF0MD42pdCD4FH4i0j9Ns38bXFLn+CncYyUvJDlmhmwkxh0AMFRszLJsPYDPat8F12nleV5XVYfvuqnisW23c25BpVJZRXKj2ndD332SvR3BMeiBqWqr6siIbbcGxuR3GP3eP6HRfNgEXlbakAWHATKJXzX6ubLgIyZwvNForI7aYAJ8qoit1+trAEwY/XApsPd+lzX33u+L4N0J8DUzyXbyd5YFb0iYn47gLYkz/vswkDxjdRFplgVLwvxmNO5NJPVSHdPtRLekFBhAT8L8WdDitbHaR1Xxi4TeUwo8jfmboDWbzWWJboyppN9ZPcuylaXA4e1NgCfU62XBkwo8ZaLD55xbVBbsEubtmWrza+6tX8+XTahvijWQAAAAAElFTkSuQmCC"
                                        alt="grass" width="16" height="16">
                                </span>
                                ${element.category}
                            </span>
                            </div>
                            <div>
                                <span class="chip contite-palnt theme-primary">${element.quantity}<span>en stock</span></span>
                            </div>
                        </div>
                        <div class="card card-body message-card">
                            <span class="stoke-message">Stock critique — réapprovisionnement conseillé</span>
                        </div>
                        <div class="crud-buttons">
                            <button class="icon-btn modifier-boton" title="Modifier" aria-label="Modifier" data-id="${element.id}">
                                <span class="bi bi-pencil">
                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAE+klEQVR4nO2bW2gdRRjH57SpV/ASSHb+/9nkQIio8e7BGwqKvqi1VvBVBMUXkZoHW6gPSkUfRG1tvaCCikYlVfBe22rVB+8oPvVJq/VF0VattV7SQknlS76J62bP2T1twpk97h/2oWdmJ/P7z87M981ujalUqVIZBaABYBTASpKXGWNq5n+ihQAeI3kgeQF4b2ho6FjT5VpIckyBJ0iuA3APyR3622fdbMICAM/qiP/pnLvEF5AcAPCNln0Zx3Gv6UL4Z7Lgu9YEa+11ADaQvDMx8nsAXNTsHgCDJL8t/XQguTy9yDUb+a57EjC9rUnn9wO4C8CvOqLvNhqNRQXbKOeTgH/h5Vqhv53tTSD5cteagP/CS6eXJcq62wTMht8Sx/GRqTpzYcL7sqOYkARgWWLOvwjgqST8yMjIYcPDw4fPgQk/6X1Xm4C0gOQfJCedc9dndRzANlnVfax/CCas0qfgPhOSAPygHVuT/L2vr8+S3K6gH6TuadsEkmv179xtQhKA8cTcnzEBwNJWi1c7JkjwpLmD1L3AhCIA9yvkPgB7UybUrLUXAzjK17fW9klsYK2tFzVB4HWaSduPm0DhlzrnFmeYMKMoivpJbtXyVYl2mpqg8Hu0bEyySROCADyQhPe/tzKB5NsKslWehFR7s0woHXyeCZIUkdwsT4LJUNIECZuDh2eL/ThvOohkYST5oQQ5TeKE4OBXF4EvYkIURUfL7qBl21LzPmnCHaaM8HkmSFqsgNslWDIpyU6h92wwgcEvaff+JibUxMj+/v7I15PwGcCtepawX+rLoYrppACsaQUfx/G5JN9xzp3fqp28NUHht6QSqttNyPDOufMA7NY6o3nttTIBwNNBwZN8MAF/VQ78emNMT5F2m5kgWWQo8LUE/N4seM3w2oZvZoJkkX7OBw8viuN4WIOU59qFF0VRdArJnzPeDHUcfm0r+N7e3mPkcEP/eVCnMlEUnerfApH8CMD3elQ+c3zWcXjn3OImc/43PZIycwC/0Ud/nT7iqhWEn5rzJJ/IaKNHTmn8KXAePIC3EvCm0/DrisI3WfAEfr2P6soKvy8rvNX397u0zksZ8PKm93kt3y1mZbRxEskf1aBN9Xr9CBMg/JL5gLfWnlzBs4LfFBL8QxU85g/eOXd6IsLbWMEHoFoFz3mHPyNEeEPyXu34hLX28pwIb7xVhFcEHsAbiUSps4qn09VJHZVJAF/r+7vlzrlL5epaeJEcJGrHJHv7O513J/Lv8Ywz93LDi0jepp1bLUC6SN0A4BGSn6sBOw4GnuSZAH7ROq8HB5+a/yvNbMnC9pdMjdTnZ20veKFkdbNE8kkFuWl26dTq/6lC3Fyv14/rmpH3IvmadvQakyGfD/hFkuTOovDSdtDwIgAfK9CFJkMDAwOUUyAAnyQXSdkd0nVJnlUqeBGAr7TDJ5p89ZD8IsuAUsKLZPuTTg8ODh5vCgjAowq5osmcD+YYK1eNRmORD4Jk+ytyD8kbE2d+fuT96+lXSzPyIufcCYkFbmccx6eZHOn2NvWePjXyG0oz8l7W2itSEV+uCfo9zoSGzbv8yBf9gDEoYfr9+oEsE2RNkDxBtjoxSv9Dw6h+0u4XO7leKSW8yKfAh3CNlRZeJMlJC7jfSX6n+cBmki+IYfoN7i3W2nNM2WWtvRbAmyQflungnLtSFsZSj2qlSpVMC/0DDPtPDQaVBT8AAAAASUVORK5CYII=" 
                                    alt="edit"></span>
                            </button>
                            <button class="icon-btn danger" title="Supprimer" aria-label="Supprimer" data-id="${element.id}">
                                <span class="bi bi-trash"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAmElEQVR4nO2WUQ6DIBBE+eql9BDsJB7JeFHpGWR/MBjbpI0xddG2mplkPoDszgM+wDmKMmgAfATuCqQ3h7zmjpYCYSH8CfENgJT96XxxkO7k8wHscazF16IEwGuD0jEBNksJAAKAAIkA+k9vwS8Awtyk2lzrfT3VivRmgCjSPXZhdQRaM0BqmtsMsfYTXrZIn8NzDzMAdXmN+wNW3DRkY8AAAAAASUVORK5CYII=" alt="trash"> </span>
                            </button>
                        </div>
                    </div>
                </div>`

        } else display_box.innerHTML += `
    <div class="card" style="width: 25rem;">
                    <div class="card-body">
                        <img src="${element.image}"
                            class="card-img" alt="...">
                        <div class="titre-prix">
                            <div>
                                <h3 class="mt-2 mb-0">${element.name}</h3>
                                <small class="scientificName">${element.scientificName}</small>
                            </div>
                            <div class="price">
                                <h4><span>${element.price}</span> DH</h4>
                            </div>
                        </div>
                        <div class="category-box">
                            <div>
                            <span class="chip category">
                                <span class="chip-icon">
                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAACXBIWXMAAAsTAAALEwEAmpwYAAACN0lEQVR4nO2Uu2tUQRTGxzcqorhZ7v2+OdnVZUVIpS6k8VkJPoLYWKRXUOwE8wcoFppK1D6IFoJgq4KIj0YxiNpZiQ8ERYVAokRdGZ0rJ4fJeiVhm2TgNveb8/3OOXNmnJtfc3oBeAjgKYBtXQWTfEKyTXKS5NGugbMsWwfgS4T/JHmsa3AAxyM4fN8BbO+w9yDJ5yTvzxjc19e3lOSrAg7gtYisNcAVJK+oBB+52VgkTyjTAB8uNBFZDuCO0t/XajXMCrhareZxwArwuIj4oAE4q5MiOfDfV4d/pnhTSid5ywDOx//71b+7ibjN0Td97gBGYzVfSR5K6CcN+EOr1VrinFsM4G2MnXLfAQwC+Ba10SRYRPpJ/iim13u/15i0DLid5/meqF0MD42pdCD4FH4i0j9Ns38bXFLn+CncYyUvJDlmhmwkxh0AMFRszLJsPYDPat8F12nleV5XVYfvuqnisW23c25BpVJZRXKj2ndD332SvR3BMeiBqWqr6siIbbcGxuR3GP3eP6HRfNgEXlbakAWHATKJXzX6ubLgIyZwvNForI7aYAJ8qoit1+trAEwY/XApsPd+lzX33u+L4N0J8DUzyXbyd5YFb0iYn47gLYkz/vswkDxjdRFplgVLwvxmNO5NJPVSHdPtRLekFBhAT8L8WdDitbHaR1Xxi4TeUwo8jfmboDWbzWWJboyppN9ZPcuylaXA4e1NgCfU62XBkwo8ZaLD55xbVBbsEubtmWrza+6tX8+XTahvijWQAAAAAElFTkSuQmCC"
                                        alt="grass" width="16" height="16">
                                </span>
                                ${element.category}
                            </span>
                            </div>
                            <div>
                                <span class="chip contite-palnt theme-primary">${element.quantity}<span>en stock</span></span>
                            </div>
                        </div>
                        <div class="crud-buttons">
                            <button class="icon-btn modifier-boton" title="Modifier" aria-label="Modifier" data-id="${element.id}">
                                <span class="bi bi-pencil">
                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAE+klEQVR4nO2bW2gdRRjH57SpV/ASSHb+/9nkQIio8e7BGwqKvqi1VvBVBMUXkZoHW6gPSkUfRG1tvaCCikYlVfBe22rVB+8oPvVJq/VF0VattV7SQknlS76J62bP2T1twpk97h/2oWdmJ/P7z87M981ujalUqVIZBaABYBTASpKXGWNq5n+ihQAeI3kgeQF4b2ho6FjT5VpIckyBJ0iuA3APyR3622fdbMICAM/qiP/pnLvEF5AcAPCNln0Zx3Gv6UL4Z7Lgu9YEa+11ADaQvDMx8nsAXNTsHgCDJL8t/XQguTy9yDUb+a57EjC9rUnn9wO4C8CvOqLvNhqNRQXbKOeTgH/h5Vqhv53tTSD5cteagP/CS6eXJcq62wTMht8Sx/GRqTpzYcL7sqOYkARgWWLOvwjgqST8yMjIYcPDw4fPgQk/6X1Xm4C0gOQfJCedc9dndRzANlnVfax/CCas0qfgPhOSAPygHVuT/L2vr8+S3K6gH6TuadsEkmv179xtQhKA8cTcnzEBwNJWi1c7JkjwpLmD1L3AhCIA9yvkPgB7UybUrLUXAzjK17fW9klsYK2tFzVB4HWaSduPm0DhlzrnFmeYMKMoivpJbtXyVYl2mpqg8Hu0bEyySROCADyQhPe/tzKB5NsKslWehFR7s0woHXyeCZIUkdwsT4LJUNIECZuDh2eL/ThvOohkYST5oQQ5TeKE4OBXF4EvYkIURUfL7qBl21LzPmnCHaaM8HkmSFqsgNslWDIpyU6h92wwgcEvaff+JibUxMj+/v7I15PwGcCtepawX+rLoYrppACsaQUfx/G5JN9xzp3fqp28NUHht6QSqttNyPDOufMA7NY6o3nttTIBwNNBwZN8MAF/VQ78emNMT5F2m5kgWWQo8LUE/N4seM3w2oZvZoJkkX7OBw8viuN4WIOU59qFF0VRdArJnzPeDHUcfm0r+N7e3mPkcEP/eVCnMlEUnerfApH8CMD3elQ+c3zWcXjn3OImc/43PZIycwC/0Ud/nT7iqhWEn5rzJJ/IaKNHTmn8KXAePIC3EvCm0/DrisI3WfAEfr2P6soKvy8rvNX397u0zksZ8PKm93kt3y1mZbRxEskf1aBN9Xr9CBMg/JL5gLfWnlzBs4LfFBL8QxU85g/eOXd6IsLbWMEHoFoFz3mHPyNEeEPyXu34hLX28pwIb7xVhFcEHsAbiUSps4qn09VJHZVJAF/r+7vlzrlL5epaeJEcJGrHJHv7O513J/Lv8Ywz93LDi0jepp1bLUC6SN0A4BGSn6sBOw4GnuSZAH7ROq8HB5+a/yvNbMnC9pdMjdTnZ20veKFkdbNE8kkFuWl26dTq/6lC3Fyv14/rmpH3IvmadvQakyGfD/hFkuTOovDSdtDwIgAfK9CFJkMDAwOUUyAAnyQXSdkd0nVJnlUqeBGAr7TDJ5p89ZD8IsuAUsKLZPuTTg8ODh5vCgjAowq5osmcD+YYK1eNRmORD4Jk+ytyD8kbE2d+fuT96+lXSzPyIufcCYkFbmccx6eZHOn2NvWePjXyG0oz8l7W2itSEV+uCfo9zoSGzbv8yBf9gDEoYfr9+oEsE2RNkDxBtjoxSv9Dw6h+0u4XO7leKSW8yKfAh3CNlRZeJMlJC7jfSX6n+cBmki+IYfoN7i3W2nNM2WWtvRbAmyQflungnLtSFsZSj2qlSpVMC/0DDPtPDQaVBT8AAAAASUVORK5CYII=" 
                                    alt="edit"></span>
                            </button>
                            <button class="icon-btn danger" title="Supprimer" aria-label="Supprimer" data-id="${element.id}">
                                <span class="bi bi-trash"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAmElEQVR4nO2WUQ6DIBBE+eql9BDsJB7JeFHpGWR/MBjbpI0xddG2mplkPoDszgM+wDmKMmgAfATuCqQ3h7zmjpYCYSH8CfENgJT96XxxkO7k8wHscazF16IEwGuD0jEBNksJAAKAAIkA+k9vwS8Awtyk2lzrfT3VivRmgCjSPXZhdQRaM0BqmtsMsfYTXrZIn8NzDzMAdXmN+wNW3DRkY8AAAAAASUVORK5CYII=" alt="trash"> </span>
                            </button>
                        </div>
                    </div>
                </div>`
    });
    let plantNamber=plantsArray.length
    document.querySelector(".Nombre-tota-plant").innerHTML=plantNamber
    plantInStorage()
     prixTotaleDesPlants() 
}
affichageDesCarts(plantsArray)
function validationRegex(element, regex) {
    console.log(element, element.value, regex.test(element.value))
    let valid=regex.test(element.value)
    element.classList.toggle("input-invalid", !valid)
    return valid

}
function plantInStorage() {
    let result=0
    plantsArray.forEach(element => {
        result+=Number(element.quantity)
    });
    document.querySelector(".Quantité-globale-plant").innerHTML=result
}
function prixTotaleDesPlants() {
    let prixTotal=0
    plantsArray.forEach(element => {
        prixTotal+=Number(element.price*element.quantity)
    });
    document.querySelector(".Valeur-financière-plant").innerHTML=prixTotal+" DH"
    
}

function validationGenerale() {
    let validationTotale = [
        validationRegex(Name, nameRegex),
        validationRegex(Quantity, quantityRegex),
        validationRegex(Price, priceRegex),
        validationRegex(Image, imageRegex),
        validationRegex(ScientificName, nameRegex),
    ]
    console.log(validationTotale);

    return validationTotale.every(validation => validation === true)

}
ajout_btn.addEventListener("click", (e) => {
    document.querySelector(".submit-modif").classList.add("hide")
    document.querySelector(".submit-btn").classList.remove("hide")
disableInput(false)
})

let form = document.querySelector(".plant-form")


function ajouterUnePlant(e) {

    e.preventDefault()
    if (validationGenerale()) {

        let objectForm = Object.fromEntries(new FormData(form))

        objectForm.id = `plt-${ Date.now()}`

        plantsArray.push(objectForm)

        console.log(objectForm.id );

        dialog.close()

        form.reset()

        affichageDesCarts(plantsArray)

    } else {
        dialog.close()
        Swal.fire({
            title: "Oops.. something is wrong",
            text: "Check the fields and try again",
            icon: "error"
        }).then(() => dialog.showModal())

    }

}
function disableInput(boleen){
     Image.readOnly=boleen
                ScientificName.readOnly=boleen
                Name.readOnly=boleen
                Exposition.readOnly=boleen
}
console.log(form);

form.addEventListener("submit", ajouterUnePlant)

let parentCard = document.querySelector(".cart-coutener")

parentCard.addEventListener("click",async (e) => {
    if (e.target.closest(".modifier-boton")) {
        let tragetId = e.target.closest(".modifier-boton").dataset.id
        console.log(tragetId);
        plantsArray.forEach(element => {
            if (element.id == tragetId) {
                document.querySelector(".submit-btn").classList.add("hide")
                document.querySelector(".submit-modif").classList.remove("hide")
                dialog.showModal()
                id.value = element.id
                Name.value = element.name
                Quantity.value = element.quantity
                Image.value = element.image
                Price.value = element.price
                ScientificName.value = element.scientificName
                Exposition.value = element.exposition
                Category.value = element.category
                
                disableInput(true)
            }
        });
    }if (e.target.closest(".danger")) {
        let tragetId = e.target.closest(".danger").dataset.id
        console.log(tragetId);
        
        let index = plantsArray.findIndex(p => p.id == tragetId)

        const swalWithBootstrapButtons = Swal.mixin({
            buttonsStyling: false,
            customClass: {
                confirmButton: "btn-solid theme-success",
                cancelButton: "btn-solid theme-danger"
            },
        });
       const result = await swalWithBootstrapButtons.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel!",
            reverseButtons: true
        })
         if (result.isConfirmed) {
                plantsArray.splice(index, 1),
                    affichageDesCarts(plantsArray),
                    swalWithBootstrapButtons.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
            })
            }
            else if (result.dismiss === Swal.DismissReason.cancel)
               
                swalWithBootstrapButtons.fire({
                    title: "Cancelled",
                    text: "Your imaginary file is safe :)",
                    icon: "error"
                });
        };

})
let closeBtn=document.querySelector(".button-close")
closeBtn.addEventListener("click",(e)=>{
    console.log(e.target);
    form.reset()
    disableInput(false)
})
let sub_modif = document.querySelector(".submit-modif")
sub_modif.addEventListener("click", async (e) => {
    if (!validationGenerale()) {
        dialog.close()
        await Swal.fire({
            title: "Oops.. something is wrong",
            text: "Check the fields and try again",
            icon: "error"
        })
         dialog.showModal()
        return
    }
    let modifiedObject = Object.fromEntries(new FormData(form))
    let index = plantsArray.findIndex(p => p.id == modifiedObject.id)
    plantsArray[index] = modifiedObject
    console.log(plantsArray[index]);
    
    dialog.close()

    form.reset()
    Swal.fire({
        title: "Good job!",
        text: "You modifide the card!",
        icon: "success"
    });
    affichageDesCarts(plantsArray)

})
let search=document.querySelector("input[name=search]")

search.addEventListener("input",filter)

let filterCategory = document.querySelector("#filtre-categorie")

filterCategory.addEventListener("change",filter)

function filter(e) {
    const text = search.value.toLowerCase().trim()
    const category = filterCategory.value
    

    const result = plantsArray.filter(plant =>
        plant.name.toLowerCase().includes(text) &&
        (category === "" || plant.category === category)
    )

    document.querySelector(".h1").classList.toggle("hide", result.length > 0)
    document.querySelector(".h1").classList.toggle("hide", result.length > 0)
    affichageDesCarts(result)
    
}
const sortSelect = document.querySelector("#tri")
sortSelect.addEventListener("change",trier)
 
function trier(e) {
    let choix = sortSelect.value
    let liste = [...plantsArray]  //chaloe copie 
    console.log([...plantsArray]);
     

    if (choix === "name-a-to-z") {
        liste.sort((a, b) => a.name.localeCompare(b.name))
    } else if (choix === "name-z-to-a") {
        liste.sort((a, b) => b.name.localeCompare(a.name))
    } else if (choix === "price-croissant") {
        liste.sort((a, b) => a.price - b.price)
    } else if (choix === "price-décroissant") {
        liste.sort((a, b) => b.price - a.price)
    } else if (choix === "quantity-croissant") {
        liste.sort((a, b) => a.quantity - b.quantity)
    } else if (choix === "quantity-décroissant") {
        liste.sort((a, b) => b.quantity - a.quantity)
    }

    affichageDesCarts(liste)
}
console.log(navigator.geolocation.getCurrentPosition.coords)
