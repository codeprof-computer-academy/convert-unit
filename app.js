// logic to display current year
document.querySelector(".year").innerHTML = new Date().getFullYear()


// logic to show nav
const menu_btn = document.querySelector(".menu-btn")
const nav_bar = document.querySelector("nav")

menu_btn.addEventListener("click", show_navbar)

function show_navbar(){
         nav_bar.classList.toggle("show-nav")
         menu_btn.classList.toggle("change-menu-bg")
}

// logic to convert

const convert_form = document.querySelector(".convert-form")

convert_form.addEventListener("submit", convert_unit)

document.querySelector(".measured-value").addEventListener('input', convert_unit)

function convert_unit(event){
                // target from select
            const from_select = document.querySelector(".from").value

            // target to select
            const to_select = document.querySelector(".to").value

            //target the input that receives value to be converted
            const measured_value = Number(document.querySelector(".measured-value").value)

            // select the from unit
            const from_unit = document.querySelector(".from-unit")

            // select the to unit
            const to_unit = document.querySelector(".to-unit")


            // target the result display
            const display_result = document.querySelector(".result")
                event.preventDefault()
                let result = 0
            //   CM
                // cm - cm
                if(from_select === "cm" && to_select === "cm"){
                    result = measured_value * 1  
                }

                // cm - m
                 if(from_select === "cm" && to_select === "m"){
                    result = measured_value / 100  
                }

                // cm - km
                if(from_select === "cm" && to_select === "km"){
                    result = measured_value / 10000  
                }

                 // cm - miles
                if(from_select === "cm" && to_select === "mi"){
                    result = measured_value / 160934.4
                }


                  //    M   
                // m - cm
                if(from_select === "m" && to_select === "cm"){
                    result = measured_value * 100  
                }

                // m - m
                 if(from_select === "m" && to_select === "m"){
                    result = measured_value * 1 
                }

                // m - km
                if(from_select === "m" && to_select === "km"){
                    result = measured_value / 1000
                }

                 // m - miles
                if(from_select === "m" && to_select === "mi"){
                    result = measured_value * 0.00062137
                }


                 //    KM   
                // km - cm
                if(from_select === "km" && to_select === "cm"){
                    result = measured_value * 10000  
                }

                // km - m
                 if(from_select === "km" && to_select === "m"){
                    result = measured_value * 1000 
                }

                // km - km
                if(from_select === "km" && to_select === "km"){
                    result = measured_value * 1
                }

                 //km - miles
                if(from_select === "km" && to_select === "mi"){
                    result = measured_value * 0.621371
                }


                 //   miles   
                // mi - cm
                if(from_select === "mi" && to_select === "cm"){
                    result = measured_value * 160934.4 
                }

                // mi - m
                 if(from_select === "mi" && to_select === "m"){
                    result = measured_value *  1609.344
                }

                // mi - km
                if(from_select === "mi" && to_select === "km"){
                    result = measured_value * 1.60934
                }

                 //mi - mi
                if(from_select === "mi" && to_select === "mi"){
                    result = measured_value * 1
                }


                //  set the form unit to to unit
                from_unit.innerHTML = from_select
                to_unit.innerHTML = to_select
                // display result
                display_result.innerHTML = result.toFixed(3)

}