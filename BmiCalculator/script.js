const form=document.querySelector('form');

form.addEventListener('submit',function(e){
    e.preventDefault()

    const height=parseInt(document.querySelector('#height').value);
    const weight=parseInt(document.querySelector('#weight').value); 
    const results=document.querySelector('#results');
    
    if(height=== ''||height < 0 || isNaN(height) || weight === ''||weight < 0 || isNaN(weight)){
        results.innerHTML='<h3>Please enter valid inputs</h3>';

    }
    else{
        const bmi=(weight/(height*height))*10000;
        results.innerHTML=`<h3>Your BMI is ${bmi.toFixed(2)}</h3>`;
    }
})